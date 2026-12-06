// Shared quiz types. Place at: app/(kambaz)/courses/[cid]/quizzes/types.ts
// Field names match the server schema in section 4 of the planning doc.

export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";

// One answer choice of a multiple choice question
export type Choice = {
  _id: string;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  _id?: string;
  type?: QuestionType;
  title?: string;
  points?: number;
  question?: string; // question text (HTML from the rich text editor)
  choices?: Choice[]; // MULTIPLE_CHOICE: exactly one choice has isCorrect = true
  correctAnswer?: boolean; // TRUE_FALSE
  possibleAnswers?: string[]; // FILL_IN_BLANK: any of these counts as correct
};

export type Quiz = {
  _id: string;
  course?: string;
  title: string;
  description?: string;
  published: boolean;
  quizType?: "GRADED_QUIZ" | "PRACTICE_QUIZ" | "GRADED_SURVEY" | "UNGRADED_SURVEY";
  assignmentGroup?: "QUIZZES" | "EXAMS" | "ASSIGNMENTS" | "PROJECT";
  shuffleAnswers?: boolean;
  timeLimit?: number;
  multipleAttempts?: boolean;
  howManyAttempts?: number;
  showCorrectAnswers?: string;
  accessCode?: string;
  oneQuestionAtATime?: boolean;
  webcamRequired?: boolean;
  lockQuestionsAfterAnswering?: boolean;
  dueDate?: string;
  availableDate?: string;
  untilDate?: string;
  questions: Question[];
};

export type SortKey = "title" | "dueDate" | "availableDate";

export const totalPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (q.points ?? 0), 0);

// Dates are saved as "YYYY-MM-DD" (MongoDB may add "T00:00:00.000Z").
// Read them as local calendar days so they don't show one day early.
export const toLocalDay = (d?: string) => {
  if (!d) return null;
  const [y, m, day] = d.slice(0, 10).split("-").map(Number);
  if (!y || !m || !day) return null;
  return new Date(y, m - 1, day);
};

export const formatDate = (d?: string) => toLocalDay(d)?.toLocaleDateString() ?? "—";