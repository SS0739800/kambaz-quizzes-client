export default function TrueFalseEditor({
  name,
  correctAnswer,
  setCorrectAnswer,
}: {
  name: string;
  correctAnswer: boolean;
  setCorrectAnswer: (value: boolean) => void;
}) {
  const option = (value: boolean, label: string) => (
    <label className="flex items-center gap-2">
      <input
        type="radio"
        name={name}
        checked={correctAnswer === value}
        onChange={() => setCorrectAnswer(value)}
      />
      <span className={correctAnswer === value ? "font-semibold text-green-700" : ""}>
        {label}
      </span>
    </label>
  );
  return (
    <div id="wd-true-false-editor" className="space-y-2">
      {option(true, "True")}
      {option(false, "False")}
    </div>
  );
}
