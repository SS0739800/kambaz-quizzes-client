"use client";
// Quiz Editor screen with Details and Questions tabs (Person 1 owns this file), connected to the server.
// Place at: app/(kambaz)/courses/[cid]/quizzes/[qid]/edit/page.tsx
// Person 2 builds the Questions tab in a separate file (Questions.tsx) and it plugs in below.

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Quiz, totalPoints } from "../../types";
import Questions from "./Questions";
import * as client from "../../client";
import { useQuizStore } from "../../store";
import { useAccountContext } from "../../../../../account/AccountContext";

type Tab = "details" | "questions";

// Dates from MongoDB look like "2026-11-20T00:00:00.000Z"; date inputs need "2026-11-20"
const toDateInput = (d?: string) => (d ? d.slice(0, 10) : "");

const labelClass = "font-semibold text-right pt-1";
const inputClass = "border rounded px-2 py-1 w-full";

export default function QuizEditorPage() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const updateQuizInStore = useQuizStore((s) => s.updateQuiz);
  const [tab, setTab] = useState<Tab>("details");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [error, setError] = useState("");

  // Load the quiz from the server when the page opens
  useEffect(() => {
    client
      .findQuiz(qid)
      .then(setQuiz)
      .catch(() => setError("Could not load this quiz."));
  }, [qid]);

  // Change one field of the quiz, e.g. update("title", "New title")
  const update = <K extends keyof Quiz>(key: K, value: Quiz[K]) =>
    setQuiz((prev) => (prev ? { ...prev, [key]: value } : prev));

  const listUrl = `/courses/${cid}/quizzes`;
  const detailsUrl = `/courses/${cid}/quizzes/${qid}`;

  const save = async () => {
    if (!quiz) return;
    const saved = await client.updateQuiz(quiz);
    updateQuizInStore(saved);
    router.push(detailsUrl);
  };

  const saveAndPublish = async () => {
    if (!quiz) return;
    const saved = await client.updateQuiz({ ...quiz, published: true });
    updateQuizInStore(saved);
    router.push(listUrl);
  };

  const cancel = () => router.push(listUrl);

  if (!isFaculty) return <p className="p-4">Only faculty can edit quizzes.</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;
  if (!quiz) return <p className="p-4">Loading…</p>;

  return (
    <div className="p-4 max-w-3xl">
      {/* Top: points and published status */}
      <div className="flex justify-end gap-4 mb-2 text-gray-700">
        <span>Points {totalPoints(quiz)}</span>
        <span>{quiz.published ? "✅ Published" : "🚫 Not Published"}</span>
      </div>

      {/* Tabs */}
      <div className="flex border-b mb-4">
        <button
          onClick={() => setTab("details")}
          className={`px-4 py-2 ${tab === "details" ? "border border-b-0 rounded-t font-semibold" : "text-red-600"}`}
        >
          Details
        </button>
        <button
          onClick={() => setTab("questions")}
          className={`px-4 py-2 ${tab === "questions" ? "border border-b-0 rounded-t font-semibold" : "text-red-600"}`}
        >
          Questions
        </button>
      </div>

      {tab === "questions" && <Questions quiz={quiz} setQuiz={setQuiz} />}

      {tab === "details" && (
        <div className="space-y-4">
          <input
            className={inputClass}
            value={quiz.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="Quiz title"
          />

          {/* TODO: swap for the rich text (WYSIWYG) editor Person 2 picks */}
          <div>
            <label className="block font-semibold mb-1">Quiz Instructions</label>
            <textarea
              className={inputClass}
              rows={5}
              value={quiz.description ?? ""}
              onChange={(e) => update("description", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-[180px_1fr] gap-x-4 gap-y-3">
            <label className={labelClass} htmlFor="quizType">Quiz Type</label>
            <select
              id="quizType"
              className={inputClass}
              value={quiz.quizType}
              onChange={(e) => update("quizType", e.target.value as Quiz["quizType"])}
            >
              <option value="GRADED_QUIZ">Graded Quiz</option>
              <option value="PRACTICE_QUIZ">Practice Quiz</option>
              <option value="GRADED_SURVEY">Graded Survey</option>
              <option value="UNGRADED_SURVEY">Ungraded Survey</option>
            </select>

            <label className={labelClass} htmlFor="group">Assignment Group</label>
            <select
              id="group"
              className={inputClass}
              value={quiz.assignmentGroup}
              onChange={(e) => update("assignmentGroup", e.target.value as Quiz["assignmentGroup"])}
            >
              <option value="QUIZZES">Quizzes</option>
              <option value="EXAMS">Exams</option>
              <option value="ASSIGNMENTS">Assignments</option>
              <option value="PROJECT">Project</option>
            </select>

            <span className={labelClass}>Points</span>
            <span className="pt-1">{totalPoints(quiz)} (sum of question points)</span>

            <span className={labelClass}>Options</span>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!quiz.shuffleAnswers}
                  onChange={(e) => update("shuffleAnswers", e.target.checked)}
                />
                Shuffle Answers
              </label>

              <label className="flex items-center gap-2">
                Time Limit
                <input
                  type="number"
                  min={1}
                  className="border rounded px-2 py-1 w-20"
                  value={quiz.timeLimit ?? 20}
                  onChange={(e) => update("timeLimit", Number(e.target.value))}
                />
                Minutes
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!quiz.multipleAttempts}
                  onChange={(e) => update("multipleAttempts", e.target.checked)}
                />
                Allow Multiple Attempts
              </label>

              {quiz.multipleAttempts && (
                <label className="flex items-center gap-2 ml-6">
                  How Many Attempts
                  <input
                    type="number"
                    min={1}
                    className="border rounded px-2 py-1 w-20"
                    value={quiz.howManyAttempts ?? 1}
                    onChange={(e) => update("howManyAttempts", Number(e.target.value))}
                  />
                </label>
              )}

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!quiz.oneQuestionAtATime}
                  onChange={(e) => update("oneQuestionAtATime", e.target.checked)}
                />
                One Question at a Time
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!quiz.webcamRequired}
                  onChange={(e) => update("webcamRequired", e.target.checked)}
                />
                Webcam Required
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!quiz.lockQuestionsAfterAnswering}
                  onChange={(e) => update("lockQuestionsAfterAnswering", e.target.checked)}
                />
                Lock Questions After Answering
              </label>
            </div>

            <label className={labelClass} htmlFor="showAnswers">Show Correct Answers</label>
            <select
              id="showAnswers"
              className={inputClass}
              value={quiz.showCorrectAnswers}
              onChange={(e) => update("showCorrectAnswers", e.target.value)}
            >
              <option value="After submission">After submission</option>
              <option value="After due date">After due date</option>
              <option value="Never">Never</option>
            </select>

            <label className={labelClass} htmlFor="accessCode">Access Code</label>
            <input
              id="accessCode"
              className={inputClass}
              value={quiz.accessCode ?? ""}
              onChange={(e) => update("accessCode", e.target.value)}
              placeholder="Leave blank for no code"
            />

            <span className={labelClass}>Dates</span>
            <div className="border rounded p-3 space-y-3">
              <label className="block">
                <span className="font-semibold">Due</span>
                <input
                  type="date"
                  className={inputClass}
                  value={toDateInput(quiz.dueDate)}
                  onChange={(e) => update("dueDate", e.target.value)}
                />
              </label>
              <div className="flex gap-3">
                <label className="flex-1">
                  <span className="font-semibold">Available from</span>
                  <input
                    type="date"
                    className={inputClass}
                    value={toDateInput(quiz.availableDate)}
                    onChange={(e) => update("availableDate", e.target.value)}
                  />
                </label>
                <label className="flex-1">
                  <span className="font-semibold">Until</span>
                  <input
                    type="date"
                    className={inputClass}
                    value={toDateInput(quiz.untilDate)}
                    onChange={(e) => update("untilDate", e.target.value)}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom buttons */}
      <div className="flex justify-end gap-2 border-t mt-6 pt-4">
        <button onClick={cancel} className="border rounded px-4 py-2 bg-gray-100">
          Cancel
        </button>
        <button onClick={saveAndPublish} className="border rounded px-4 py-2 bg-gray-100">
          Save and Publish
        </button>
        <button onClick={save} className="rounded px-4 py-2 bg-red-600 text-white">
          Save
        </button>
      </div>
    </div>
  );
}