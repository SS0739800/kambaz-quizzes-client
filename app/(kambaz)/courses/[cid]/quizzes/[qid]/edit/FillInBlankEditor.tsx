import { FaPlus, FaTrash } from "react-icons/fa";

export default function FillInBlankEditor({
  answers,
  setAnswers,
}: {
  answers: string[];
  setAnswers: (answers: string[]) => void;
}) {
  return (
    <div id="wd-fill-in-blank-editor" className="space-y-2">
      {answers.map((answer, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className="w-36 shrink-0 text-sm text-gray-600">Possible Answer</span>
          <input
            className="flex-1 rounded border px-2 py-1"
            value={answer}
            onChange={(e) =>
              setAnswers(answers.map((a, i) => (i === index ? e.target.value : a)))
            }
          />
          <button
            type="button"
            className="text-red-600"
            onClick={() => setAnswers(answers.filter((_, i) => i !== index))}
            title="Remove answer"
          >
            <FaTrash />
          </button>
        </div>
      ))}
      <button
        type="button"
        className="flex items-center gap-1 text-red-600"
        onClick={() => setAnswers([...answers, ""])}
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
