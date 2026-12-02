"use client";
// Questions tab of the Quiz Editor (Person 2).
// Shows the list of questions, lets the teacher add, edit and delete them, and shows the total points.
// The questions live inside quiz.questions, so the quiz's Save button saves them with the rest of the quiz.
import { useState } from "react";
import { Quiz, Question, totalPoints } from "../../types";
import QuestionEditor, { blankQuestion, typeLabel } from "./components/QuestionEditor";

// shows the question text without the HTML tags (and with the common HTML codes turned back into characters)
const plainText = (html?: string) =>
  (html ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

export default function Questions({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  // the question being edited (null = none) and its position in the list (-1 = a new question not in the list yet)
  const [editing, setEditing] = useState<Question | null>(null);
  const [editIndex, setEditIndex] = useState(-1);

  const addQuestion = () => {
    setEditing(blankQuestion("MULTIPLE_CHOICE"));
    setEditIndex(-1);
  };

  // fills in any missing type or answer fields (for example questions that only have points)
  const editQuestion = (q: Question, index: number) => {
    const type = q.type ?? "MULTIPLE_CHOICE";
    setEditing({ ...blankQuestion(type), ...q, type });
    setEditIndex(index);
  };

  const cancel = () => setEditing(null);

  const updateQuestion = (q: Question) => {
    const questions =
      editIndex === -1
        ? [...quiz.questions, q]
        : quiz.questions.map((old, i) => (i === editIndex ? q : old));
    setQuiz({ ...quiz, questions });
    setEditing(null);
  };

  const deleteQuestion = (index: number) => {
    if (!window.confirm("Delete this question?")) return;
    setQuiz({ ...quiz, questions: quiz.questions.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="font-semibold">Total points: {totalPoints(quiz)}</span>
        <button
          type="button"
          onClick={addQuestion}
          disabled={editing !== null}
          className="border rounded px-3 py-1 bg-gray-100 disabled:opacity-50"
        >
          + New Question
        </button>
      </div>

      {quiz.questions.length === 0 && !editing && (
        <p className="text-gray-600">No questions yet. Click &quot;+ New Question&quot; to add one.</p>
      )}

      {quiz.questions.map((q, i) =>
        editing && editIndex === i ? (
          <QuestionEditor key={q._id ?? i} question={editing} onUpdate={updateQuestion} onCancel={cancel} />
        ) : (
          <div key={q._id ?? i} className="border rounded p-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold">
                {i + 1}. {q.title || "Untitled question"}
              </p>
              <p className="text-sm text-gray-600">
                {q.type ? typeLabel[q.type] : "No type"} · {q.points ?? 0} pts
              </p>
              {plainText(q.question) && (
                <p className="text-sm text-gray-700 truncate">{plainText(q.question)}</p>
              )}
            </div>
            <div className="flex gap-3 shrink-0">
              <button
                type="button"
                onClick={() => editQuestion(q, i)}
                disabled={editing !== null}
                className="text-red-600 disabled:text-gray-400"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => deleteQuestion(i)}
                disabled={editing !== null}
                className="text-red-600 disabled:text-gray-400"
              >
                Delete
              </button>
            </div>
          </div>
        )
      )}

      {editing && editIndex === -1 && (
        <QuestionEditor key={editing._id} question={editing} onUpdate={updateQuestion} onCancel={cancel} />
      )}
    </div>
  );
}
