"use client";
// Answers part of the True/False question editor.
import { Question } from "../../../types";

export default function TrueFalseEditor({
  question,
  onChange,
}: {
  question: Question;
  onChange: (q: Question) => void;
}) {
  return (
    <div>
      <p className="font-semibold mb-1">Answer</p>
      <div className="space-y-1">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name={`tf-${question._id}`}
            checked={question.correctAnswer === true}
            onChange={() => onChange({ ...question, correctAnswer: true })}
          />
          True
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name={`tf-${question._id}`}
            checked={question.correctAnswer === false}
            onChange={() => onChange({ ...question, correctAnswer: false })}
          />
          False
        </label>
      </div>
    </div>
  );
}
