"use client";
// Answers part of the Multiple Choice question editor.
// The teacher can add and remove choices and pick exactly one correct choice.
import { Question, Choice } from "../../../types";

export default function MultipleChoiceEditor({
  question,
  onChange,
}: {
  question: Question;
  onChange: (q: Question) => void;
}) {
  const choices = question.choices ?? [];

  const setChoices = (newChoices: Choice[]) => onChange({ ...question, choices: newChoices });

  const changeText = (id: string, text: string) =>
    setChoices(choices.map((c) => (c._id === id ? { ...c, text } : c)));

  // only one choice can be correct
  const markCorrect = (id: string) =>
    setChoices(choices.map((c) => ({ ...c, isCorrect: c._id === id })));

  const addChoice = () =>
    setChoices([...choices, { _id: crypto.randomUUID(), text: "", isCorrect: false }]);

  const removeChoice = (id: string) => {
    const left = choices.filter((c) => c._id !== id);
    // if the correct one was removed, make the first one correct
    if (left.length > 0 && !left.some((c) => c.isCorrect)) {
      left[0] = { ...left[0], isCorrect: true };
    }
    setChoices(left);
  };

  return (
    <div>
      <p className="font-semibold mb-1">Answers</p>
      <p className="text-sm text-gray-600 mb-2">Select the radio button next to the correct answer.</p>
      <div className="space-y-2">
        {choices.map((choice, i) => (
          <div key={choice._id} className="flex items-center gap-2">
            <input
              type="radio"
              name={`correct-${question._id}`}
              checked={choice.isCorrect}
              onChange={() => markCorrect(choice._id)}
              aria-label={`Mark choice ${i + 1} as correct`}
            />
            <input
              className="border rounded px-2 py-1 flex-1"
              value={choice.text}
              onChange={(e) => changeText(choice._id, e.target.value)}
              placeholder={`Choice ${i + 1}`}
            />
            {choice.isCorrect && <span className="text-green-700 text-sm">Correct Answer</span>}
            <button
              type="button"
              onClick={() => removeChoice(choice._id)}
              disabled={choices.length <= 2}
              className="text-red-600 disabled:text-gray-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={addChoice} className="text-red-600 mt-2">
        + Add Another Answer
      </button>
    </div>
  );
}
