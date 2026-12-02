"use client";
// Answers part of the Fill In the Blank question editor.
// The teacher gives one or more possible answers; any of them counts as correct.
import { Question } from "../../../types";

export default function FillBlankEditor({
  question,
  onChange,
}: {
  question: Question;
  onChange: (q: Question) => void;
}) {
  const answers = question.possibleAnswers ?? [];

  const setAnswers = (newAnswers: string[]) => onChange({ ...question, possibleAnswers: newAnswers });

  const changeAnswer = (index: number, text: string) =>
    setAnswers(answers.map((a, i) => (i === index ? text : a)));

  const addAnswer = () => setAnswers([...answers, ""]);

  const removeAnswer = (index: number) => setAnswers(answers.filter((_, i) => i !== index));

  return (
    <div>
      <p className="font-semibold mb-1">Possible Answers</p>
      <p className="text-sm text-gray-600 mb-2">Any of these answers counts as correct.</p>
      <div className="space-y-2">
        {answers.map((answer, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              className="border rounded px-2 py-1 flex-1"
              value={answer}
              onChange={(e) => changeAnswer(i, e.target.value)}
              placeholder={`Possible answer ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => removeAnswer(i)}
              disabled={answers.length <= 1}
              className="text-red-600 disabled:text-gray-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={addAnswer} className="text-red-600 mt-2">
        + Add Another Answer
      </button>
    </div>
  );
}
