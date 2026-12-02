"use client";
import { useState } from "react";
import { Question, QuestionType } from "../../types";
import RichTextEditor from "./RichTextEditor";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillInBlankEditor from "./FillInBlankEditor";

const instructions: Record<QuestionType, string> = {
  MULTIPLE_CHOICE:
    "Enter your question and multiple answers, then select the one correct answer.",
  TRUE_FALSE: "Enter your question text, then select if True or False is the correct answer.",
  FILL_IN_BLANK:
    "Enter your question text, then define all possible correct answers for the blank. Students will see the question followed by a small text box to type their answer.",
};

export default function QuestionEditor({
  question,
  onSave,
  onCancel,
}: {
  question: Question;
  onSave: (question: Question) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Question>(question);
  const type = draft.type ?? "MULTIPLE_CHOICE";
  const name = `wd-correct-${draft._id}`;

  const changeType = (next: QuestionType) => {
    const { choices, correctAnswer, answers, ...base } = draft;
    if (next === "MULTIPLE_CHOICE") {
      setDraft({
        ...base,
        type: next,
        choices: choices ?? [
          { text: "", correct: true },
          { text: "", correct: false },
        ],
      });
    } else if (next === "TRUE_FALSE") {
      setDraft({ ...base, type: next, correctAnswer: correctAnswer ?? true });
    } else {
      setDraft({ ...base, type: next, answers: answers ?? [""] });
    }
  };

  return (
    <div id="wd-question-editor" className="space-y-4 rounded border p-4">
      <div className="flex flex-wrap items-center gap-2 border-b pb-3">
        <input
          id="wd-question-title"
          className="rounded border px-2 py-1"
          value={draft.title ?? ""}
          placeholder="Question title"
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
        <select
          id="wd-question-type"
          className="rounded border px-2 py-1"
          value={type}
          onChange={(e) => changeType(e.target.value as QuestionType)}
        >
          <option value="MULTIPLE_CHOICE">Multiple Choice</option>
          <option value="TRUE_FALSE">True/False</option>
          <option value="FILL_IN_BLANK">Fill in the Blank</option>
        </select>
        <label className="ml-auto flex items-center gap-2">
          pts:
          <input
            id="wd-question-points"
            type="number"
            min={0}
            className="w-20 rounded border px-2 py-1"
            value={draft.points ?? 0}
            onChange={(e) => setDraft({ ...draft, points: Number(e.target.value) })}
          />
        </label>
      </div>

      <p className="text-sm text-gray-600">{instructions[type]}</p>

      <div>
        <h4 className="mb-1 font-semibold">Question:</h4>
        <RichTextEditor
          id="wd-question-text"
          value={draft.question ?? ""}
          onChange={(value) => setDraft((d) => ({ ...d, question: value }))}
        />
      </div>

      <div>
        <h4 className="mb-2 font-semibold">Answers:</h4>
        {type === "MULTIPLE_CHOICE" && (
          <MultipleChoiceEditor
            name={name}
            choices={draft.choices ?? []}
            setChoices={(choices) => setDraft({ ...draft, choices })}
          />
        )}
        {type === "TRUE_FALSE" && (
          <TrueFalseEditor
            name={name}
            correctAnswer={draft.correctAnswer ?? true}
            setCorrectAnswer={(correctAnswer) => setDraft({ ...draft, correctAnswer })}
          />
        )}
        {type === "FILL_IN_BLANK" && (
          <FillInBlankEditor
            answers={draft.answers ?? []}
            setAnswers={(answers) => setDraft({ ...draft, answers })}
          />
        )}
      </div>

      <div className="flex gap-2 border-t pt-3">
        <button
          type="button"
          id="wd-cancel-question"
          className="rounded border bg-gray-100 px-4 py-2"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          id="wd-save-question"
          className="rounded bg-red-600 px-4 py-2 text-white"
          onClick={() => onSave(draft)}
        >
          Update Question
        </button>
      </div>
    </div>
  );
}
