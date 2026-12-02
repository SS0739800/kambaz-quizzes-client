"use client";
// Editor for ONE question: title, type, points, question text and the answers for that type.
// It works on a draft copy, so Cancel throws the changes away and Update Question keeps them.
import { useState } from "react";
import { Question, QuestionType } from "../../../types";
import RichTextEditor from "../../../RichTextEditor";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillBlankEditor from "./FillBlankEditor";

export const typeLabel: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill In the Blank",
};

// a new question with empty answers for the given type
export const blankQuestion = (type: QuestionType): Question => {
  const base: Question = {
    _id: crypto.randomUUID(),
    type,
    title: "New Question",
    points: 1,
    question: "",
  };
  if (type === "MULTIPLE_CHOICE") {
    return {
      ...base,
      choices: [
        { _id: crypto.randomUUID(), text: "", isCorrect: true },
        { _id: crypto.randomUUID(), text: "", isCorrect: false },
      ],
    };
  }
  if (type === "TRUE_FALSE") return { ...base, correctAnswer: true };
  return { ...base, possibleAnswers: [""] };
};

// returns a message if the question is not ready to be saved, otherwise ""
const validate = (q: Question): string => {
  if (!q.title?.trim()) return "Please enter a title.";
  if ((q.points ?? 0) < 0) return "Points cannot be negative.";
  if (q.type === "MULTIPLE_CHOICE") {
    const choices = q.choices ?? [];
    if (choices.length < 2 || choices.some((c) => !c.text.trim())) {
      return "Fill in at least two choices (remove the ones you do not need).";
    }
  }
  if (q.type === "FILL_IN_BLANK") {
    const answers = q.possibleAnswers ?? [];
    if (answers.length < 1 || answers.some((a) => !a.trim())) {
      return "Fill in every possible answer (remove the ones you do not need).";
    }
  }
  return "";
};

export default function QuestionEditor({
  question,
  onUpdate,
  onCancel,
}: {
  question: Question;
  onUpdate: (q: Question) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Question>(question);
  const error = validate(draft);

  // changing the type keeps title, points and text but starts new empty answers
  const changeType = (type: QuestionType) =>
    setDraft({
      ...blankQuestion(type),
      _id: draft._id,
      title: draft.title,
      points: draft.points,
      question: draft.question,
    });

  return (
    <div className="border rounded p-4 space-y-4 bg-gray-50">
      <div className="flex flex-wrap items-center gap-3">
        <input
          className="border rounded px-2 py-1 flex-1 min-w-48"
          value={draft.title ?? ""}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          placeholder="Question title"
          aria-label="Question title"
        />
        <select
          className="border rounded px-2 py-1"
          value={draft.type}
          onChange={(e) => changeType(e.target.value as QuestionType)}
          aria-label="Question type"
        >
          <option value="MULTIPLE_CHOICE">Multiple Choice</option>
          <option value="TRUE_FALSE">True/False</option>
          <option value="FILL_IN_BLANK">Fill In the Blank</option>
        </select>
        <label className="flex items-center gap-2">
          pts:
          <input
            type="number"
            min={0}
            className="border rounded px-2 py-1 w-20"
            value={draft.points ?? 0}
            onChange={(e) => setDraft({ ...draft, points: Number(e.target.value) })}
          />
        </label>
      </div>

      <div>
        <p className="font-semibold mb-1">Question</p>
        <RichTextEditor
          value={draft.question ?? ""}
          onChange={(html) => setDraft({ ...draft, question: html })}
        />
      </div>

      {draft.type === "MULTIPLE_CHOICE" && <MultipleChoiceEditor question={draft} onChange={setDraft} />}
      {draft.type === "TRUE_FALSE" && <TrueFalseEditor question={draft} onChange={setDraft} />}
      {draft.type === "FILL_IN_BLANK" && <FillBlankEditor question={draft} onChange={setDraft} />}

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="border rounded px-4 py-2 bg-gray-100">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onUpdate(draft)}
          disabled={error !== ""}
          className="rounded px-4 py-2 bg-red-600 text-white disabled:opacity-50"
        >
          Update Question
        </button>
      </div>
    </div>
  );
}
