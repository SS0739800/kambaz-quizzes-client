import { FaPlus, FaTrash } from "react-icons/fa";
import { Choice } from "../../types";

export default function MultipleChoiceEditor({
  name,
  choices,
  setChoices,
}: {
  name: string;
  choices: Choice[];
  setChoices: (choices: Choice[]) => void;
}) {
  const markCorrect = (index: number) =>
    setChoices(choices.map((c, i) => ({ ...c, correct: i === index })));
  const changeText = (index: number, text: string) =>
    setChoices(choices.map((c, i) => (i === index ? { ...c, text } : c)));
  const removeChoice = (index: number) => {
    const rest = choices.filter((_, i) => i !== index);
    if (choices[index].correct && rest.length > 0) rest[0] = { ...rest[0], correct: true };
    setChoices(rest);
  };
  const addChoice = () =>
    setChoices([...choices, { text: "", correct: choices.length === 0 }]);

  return (
    <div id="wd-multiple-choice-editor" className="space-y-2">
      {choices.map((choice, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="radio"
            name={name}
            checked={choice.correct}
            onChange={() => markCorrect(index)}
          />
          <span
            className={`w-36 shrink-0 text-sm ${choice.correct ? "font-semibold text-green-700" : "text-gray-600"}`}
          >
            {choice.correct ? "Correct Answer" : "Possible Answer"}
          </span>
          <input
            className="flex-1 rounded border px-2 py-1"
            value={choice.text}
            onChange={(e) => changeText(index, e.target.value)}
          />
          <button
            type="button"
            className="text-red-600"
            onClick={() => removeChoice(index)}
            title="Remove answer"
          >
            <FaTrash />
          </button>
        </div>
      ))}
      <button
        type="button"
        className="flex items-center gap-1 text-red-600"
        onClick={addChoice}
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
