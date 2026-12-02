"use client";
import { useState } from "react";
import { FaPencilAlt, FaPlus, FaTrash } from "react-icons/fa";
import { Question, Quiz, totalPoints } from "../../types";
import * as client from "../../client";
import QuestionEditor from "./QuestionEditor";

const typeLabels: Record<string, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

const newQuestion = (): Question => ({
  _id: crypto.randomUUID(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { text: "", correct: true },
    { text: "", correct: false },
  ],
});

export default function Questions({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  const [editing, setEditing] = useState<Question | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState("");

  const saveQuiz = async (questions: Question[]) => {
    try {
      const saved = await client.updateQuiz({ ...quiz, questions });
      setQuiz(saved);
      setError("");
      return true;
    } catch {
      setError("Could not save. Only faculty can edit quiz questions.");
      return false;
    }
  };

  const startNew = () => {
    setEditing(newQuestion());
    setIsNew(true);
  };

  const startEdit = (question: Question) => {
    setEditing(question);
    setIsNew(false);
  };

  const cancel = () => {
    setEditing(null);
    setIsNew(false);
  };

  const saveQuestion = async (question: Question) => {
    const questions = isNew
      ? [...quiz.questions, question]
      : quiz.questions.map((q) => (q._id === question._id ? question : q));
    if (await saveQuiz(questions)) cancel();
  };

  const deleteQuestion = async (questionId?: string) => {
    await saveQuiz(quiz.questions.filter((q) => q._id !== questionId));
  };

  return (
    <div id="wd-quiz-questions" className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-gray-700">
          {quiz.questions.length} {quiz.questions.length === 1 ? "Question" : "Questions"}
        </span>
        <span id="wd-questions-total-points" className="font-semibold">
          Total Points: {totalPoints(quiz)}
        </span>
      </div>

      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}

      <ul id="wd-question-list" className="space-y-3">
        {quiz.questions.map((question, index) =>
          editing && !isNew && editing._id === question._id ? (
            <li key={question._id}>
              <QuestionEditor question={editing} onSave={saveQuestion} onCancel={cancel} />
            </li>
          ) : (
            <li
              key={question._id ?? index}
              className="wd-question flex items-center justify-between rounded border px-4 py-3"
            >
              <div>
                <div className="font-semibold">{question.title || `Question ${index + 1}`}</div>
                <div className="text-sm text-gray-600">
                  {typeLabels[question.type ?? "MULTIPLE_CHOICE"]} · {question.points ?? 0} pts
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="text-blue-600"
                  title="Edit question"
                  onClick={() => startEdit(question)}
                >
                  <FaPencilAlt />
                </button>
                <button
                  type="button"
                  className="text-red-600"
                  title="Delete question"
                  onClick={() => deleteQuestion(question._id)}
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ),
        )}
      </ul>

      {editing && isNew && (
        <QuestionEditor question={editing} onSave={saveQuestion} onCancel={cancel} />
      )}

      {quiz.questions.length === 0 && !editing && (
        <p className="text-gray-600">No questions yet. Click New Question to add one.</p>
      )}

      <div className="flex justify-center">
        <button
          type="button"
          id="wd-new-question"
          className="flex items-center gap-2 rounded border bg-gray-100 px-4 py-2"
          onClick={startNew}
          disabled={!!editing}
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
