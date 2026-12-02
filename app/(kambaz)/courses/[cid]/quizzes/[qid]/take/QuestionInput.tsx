import { Question } from "../../types";

export default function QuestionInput({
  question,
  answer,
  onAnswer,
}: {
  question: Question;
  answer: string | boolean | undefined;
  onAnswer: (value: string | boolean) => void;
}) {
  const name = `wd-answer-${question._id}`;

  if (question.type === "TRUE_FALSE") {
    return (
      <div className="space-y-2">
        {[true, false].map((value) => (
          <label key={String(value)} className="flex items-center gap-2">
            <input
              type="radio"
              name={name}
              checked={answer === value}
              onChange={() => onAnswer(value)}
            />
            {value ? "True" : "False"}
          </label>
        ))}
      </div>
    );
  }

  if (question.type === "FILL_IN_BLANK") {
    return (
      <input
        className="w-64 rounded border px-2 py-1"
        value={typeof answer === "string" ? answer : ""}
        onChange={(e) => onAnswer(e.target.value)}
        placeholder="Your answer"
      />
    );
  }

  return (
    <div className="space-y-2">
      {(question.choices ?? []).map((choice) => (
        <label key={choice._id} className="flex items-center gap-2">
          <input
            type="radio"
            name={name}
            checked={answer === choice._id}
            onChange={() => onAnswer(choice._id)}
          />
          {choice.text}
        </label>
      ))}
    </div>
  );
}
