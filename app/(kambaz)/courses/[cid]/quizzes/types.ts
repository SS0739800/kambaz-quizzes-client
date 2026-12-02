// Shared quiz types. Place at: app/(kambaz)/courses/[cid]/quizzes/types.ts
// Field names match the server schema in section 4 of the planning doc.

export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";

export type Choice = {
  text: string;
  correct: boolean;
};

export type Question = {
  _id?: string;
  type?: QuestionType;
  title?: string;
  points?: number;
  question?: string;
  choices?: Choice[];
  correctAnswer?: boolean;
  answers?: string[];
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