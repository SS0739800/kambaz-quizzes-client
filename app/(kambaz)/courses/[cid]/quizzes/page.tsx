"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Quiz, SortKey, totalPoints, formatDate, toLocalDay } from "./types";
import * as client from "./client";
import { useQuizStore } from "./store";
import * as attemptsClient from "./attemptsClient";
import { useAccountContext } from "../../../account/AccountContext";

// Dates are read as local calendar days (see toLocalDay in types.ts),
// so they don't show one day early in US time zones.
const availability = (quiz: Quiz) => {
  const now = new Date();
  const available = toLocalDay(quiz.availableDate);
  const until = toLocalDay(quiz.untilDate);
  if (available && now < available)
    return `Not available until ${formatDate(quiz.availableDate)}`;
  if (until) {
    const endOfUntil = new Date(until);
    endOfUntil.setHours(23, 59, 59, 999); // open through the whole "until" day
    if (now > endOfUntil) return "Closed";
  }
  return "Available";
};

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "title", label: "Sort by name" },
  { key: "dueDate", label: "Sort by due date" },
  { key: "availableDate", label: "Sort by available date" },
];

export default function QuizzesPage() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const { quizzes, setQuizzes, addQuiz, updateQuiz, removeQuiz } = useQuizStore();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortKey>("title");
  const [error, setError] = useState("");
  const [lastScores, setLastScores] = useState<Record<string, string>>({});

  // Load this course's quizzes from the server when the page opens
  useEffect(() => {
    client
      .findQuizzesForCourse(cid)
      .then(setQuizzes)
      .catch(() => setError("Could not load quizzes. Is the server running?"));
  }, [cid, setQuizzes]);

  // Students: load the score from their last attempt of each quiz
  useEffect(() => {
    if (!currentUser || isFaculty) return;
    const loadScores = async () => {
      const scores: Record<string, string> = {};
      for (const quiz of quizzes) {
        const attempts = await attemptsClient.findMyAttempts(quiz._id);
        const last = attempts[attempts.length - 1];
        if (last) scores[quiz._id] = `${last.score} / ${last.total}`;
      }
      setLastScores(scores);
    };
    loadScores();
  }, [quizzes, currentUser, isFaculty]);

  const visible = [...quizzes]
    .filter((q) => isFaculty || q.published)
    .sort((a, b) => String(a[sortBy] ?? "").localeCompare(String(b[sortBy] ?? "")));

  const handleAddQuiz = async () => {
    const newQuiz = await client.createQuiz(cid);
    addQuiz(newQuiz);
    router.push(`/courses/${cid}/quizzes/${newQuiz._id}/edit`);
  };

  const togglePublish = async (quiz: Quiz) => {
    const updated = await client.updateQuiz({ ...quiz, published: !quiz.published });
    updateQuiz(updated);
    setOpenMenu(null);
  };

  const handleDelete = async (qid: string) => {
    if (!confirm("Delete this quiz?")) return;
    await client.deleteQuiz(qid);
    removeQuiz(qid);
    setOpenMenu(null);
  };

  const handleSort = (key: SortKey) => {
    setSortBy(key);
    setOpenMenu(null);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <select
          className="border rounded px-2 py-1"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKey)}
        >
          {sortOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
        {isFaculty && (
          <button onClick={handleAddQuiz} className="bg-red-600 text-white px-4 py-2 rounded">
            + Quiz
          </button>
        )}
      </div>

      {error && <p className="text-red-600 mb-2">{error}</p>}

      {!error && visible.length === 0 && (
        <p className="text-gray-600">
          {isFaculty ? "No quizzes yet. Click + Quiz to add one." : "No quizzes available yet."}
        </p>
      )}

      <ul className="border rounded divide-y">
        {visible.map((quiz) => (
          <li key={quiz._id} className="flex items-center justify-between p-3">
            <div>
              <Link href={`/courses/${cid}/quizzes/${quiz._id}`} className="font-semibold">
                {quiz.title}
              </Link>
              <div className="text-sm text-gray-600">
                {availability(quiz)} | Due {formatDate(quiz.dueDate)} | {totalPoints(quiz)} pts |{" "}
                {quiz.questions.length} questions
                {lastScores[quiz._id] && ` | Last score: ${lastScores[quiz._id]}`}
              </div>
            </div>

            {isFaculty && (
              <div className="flex items-center gap-3 relative">
                <button onClick={() => togglePublish(quiz)} title="Publish or unpublish">
                  {quiz.published ? "✅" : "🚫"}
                </button>
                <button onClick={() => setOpenMenu(openMenu === quiz._id ? null : quiz._id)}>⋮</button>
                {openMenu === quiz._id && (
                  <div className="absolute right-0 top-8 bg-white border rounded shadow z-10 w-52">
                    <Link
                      href={`/courses/${cid}/quizzes/${quiz._id}`}
                      className="block px-3 py-2 hover:bg-gray-100"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(quiz._id)}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => togglePublish(quiz)}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      {quiz.published ? "Unpublish" : "Publish"}
                    </button>
                    {/* Sort options inside the context menu, as the rubric asks */}
                    <div className="border-t">
                      {sortOptions.map((option) => (
                        <button
                          key={option.key}
                          onClick={() => handleSort(option.key)}
                          className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                        >
                          {sortBy === option.key ? "✓ " : ""}
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}