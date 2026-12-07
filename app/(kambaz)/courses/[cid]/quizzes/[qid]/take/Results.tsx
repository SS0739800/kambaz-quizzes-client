import { Question, Quiz } from "../../types";
import { GradedQuiz } from "../../attemptsClient";

const answerText = (question: Question, answer: string | boolean | undefined) => {
  if (answer === undefined || answer === "") return "No answer";
  if (question.type === "TRUE_FALSE") return answer ? "True" : "False";
  if (question.type === "FILL_IN_BLANK") return String(answer);
  return question.choices?.find((c) => c._id === answer)?.text ?? "No answer";
};

const correctText = (question: Question) => {
  if (question.type === "TRUE_FALSE") return question.correctAnswer ? "True" : "False";
  if (question.type === "FILL_IN_BLANK") return (question.possibleAnswers ?? []).join(", ");
  return question.choices?.find((c) => c.isCorrect)?.text ?? "";
};

export default function Results({
  quiz,
  graded,
  showCorrect,
}: {
  quiz: Quiz;
  graded: GradedQuiz;
  showCorrect: boolean;
}) {
  // only saved attempts have a submit time; a faculty preview does not
  const submittedAt = (graded as { submittedAt?: string }).submittedAt;
  return (
    <div id="wd-quiz-results" className="space-y-4">
      <p id="wd-quiz-score" className="text-lg font-semibold">
        Score: {graded.score} / {graded.total}
      </p>
      {submittedAt && (
        <p id="wd-quiz-submitted" className="text-gray-600">
          Submitted {new Date(submittedAt).toLocaleString()}
        </p>
      )}
      {quiz.questions.map((question, index) => {
        const result = graded.results.find((r) => r.question === question._id);
        const correct = !!result?.correct;
        return (
          <div
            key={question._id ?? index}
            className={`rounded border-l-4 border p-4 ${correct ? "border-l-green-600 bg-green-50" : "border-l-red-600 bg-red-50"}`}
          >
            <div className="mb-2 flex justify-between font-semibold">
              <span>{question.title || `Question ${index + 1}`}</span>
              <span>
                {result?.points ?? 0} / {question.points ?? 0} pts
              </span>
            </div>
            <div className="mb-2" dangerouslySetInnerHTML={{ __html: question.question ?? "" }} />
            <p className={correct ? "text-green-700" : "text-red-700"}>
              Your answer: {answerText(question, graded.answers[question._id ?? ""])}{" "}
              {correct ? "✓" : "✗"}
            </p>
            {!correct && showCorrect && (
              <p className="text-green-700">Correct answer: {correctText(question)}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
