"use client";
// Quiz list screen (Person 1). Uses fake data until the server is ready.
// Place this file at: app/.../Courses/[cid]/Quizzes/page.tsx (next to your Assignments folder)

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

// What a quiz looks like (matches the server schema fields we use on this page)
type Question = { points?: number };
type Quiz = {
  _id: string;
  title: string;
  published: boolean;
  availableDate?: string;
  untilDate?: string;
  dueDate?: string;
  questions: Question[];
};
type SortKey = "title" | "dueDate" | "availableDate";

// TODO: replace with real API data later (findQuizzesForCourse from client.ts)
const fakeQuizzes: Quiz[] = [
  { _id: "q1", title: "Q1 - HTML", published: true, availableDate: "2026-11-01",
    untilDate: "2026-11-30", dueDate: "2026-11-20", questions: [{ points: 5 }, { points: 5 }] },
  { _id: "q2", title: "Q2 - CSS", published: false, availableDate: "2026-12-01",
    untilDate: "2026-12-15", dueDate: "2026-12-10", questions: [] },
  { _id: "q3", title: "Q3 - JavaScript", published: true, availableDate: "2026-10-01",
    untilDate: "2026-10-15", dueDate: "2026-10-10", questions: [{ points: 10 }] },
];

// TODO: replace with the real role from your account store, e.g. currentUser.role === "FACULTY"
const isFaculty = true;

const formatDate = (d?: string) => (d ? new Date(d).toLocaleDateString() : "—");

const availability = (quiz: Quiz) => {
  const now = new Date();
  if (quiz.availableDate && now < new Date(quiz.availableDate))
    return `Not available until ${formatDate(quiz.availableDate)}`;
  if (quiz.untilDate && now > new Date(quiz.untilDate)) return "Closed";
  return "Available";
};

const totalPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (q.points ?? 0), 0);

export default function QuizzesPage() {
  const { cid } = useParams();
  const [quizzes, setQuizzes] = useState<Quiz[]>(fakeQuizzes);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortKey>("title");

  // Students only see published quizzes
  const visible = quizzes
    .filter((q) => isFaculty || q.published)
    .sort((a, b) => String(a[sortBy] ?? "").localeCompare(String(b[sortBy] ?? "")));

  const addQuiz = () => {
    // Later: const newQuiz = await client.createQuiz(cid); then router.push to the editor
    const newQuiz: Quiz = { _id: `q${Date.now()}`, title: "Unnamed Quiz", published: false, questions: [] };
    setQuizzes([...quizzes, newQuiz]);
  };

  const togglePublish = (qid: string) =>
    setQuizzes(quizzes.map((q) => (q._id === qid ? { ...q, published: !q.published } : q)));

  const deleteQuiz = (qid: string) => {
    setQuizzes(quizzes.filter((q) => q._id !== qid));
    setOpenMenu(null);
  };

  return (
    <div className="p-4">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <select
          className="border rounded px-2 py-1"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKey)}
        >
          <option value="title">Sort by name</option>
          <option value="dueDate">Sort by due date</option>
          <option value="availableDate">Sort by available date</option>
        </select>
        {isFaculty && (
          <button onClick={addQuiz} className="bg-red-600 text-white px-4 py-2 rounded">
            + Quiz
          </button>
        )}
      </div>

      {/* Empty state */}
      {visible.length === 0 && (
        <p className="text-gray-600">No quizzes yet. Click + Quiz to add one.</p>
      )}

      {/* Quiz list */}
      <ul className="border rounded divide-y">
        {visible.map((quiz) => (
          <li key={quiz._id} className="flex items-center justify-between p-3">
            <div>
              <Link href={`/Kambaz/Courses/${cid}/Quizzes/${quiz._id}`} className="font-semibold">
                {quiz.title}
              </Link>
              <div className="text-sm text-gray-600">
                {availability(quiz)} | Due {formatDate(quiz.dueDate)} | {totalPoints(quiz)} pts |{" "}
                {quiz.questions.length} questions
              </div>
            </div>

            {isFaculty && (
              <div className="flex items-center gap-3 relative">
                <button onClick={() => togglePublish(quiz._id)} title="Publish or unpublish">
                  {quiz.published ? "✅" : "🚫"}
                </button>
                <button onClick={() => setOpenMenu(openMenu === quiz._id ? null : quiz._id)}>⋮</button>
                {openMenu === quiz._id && (
                  <div className="absolute right-0 top-8 bg-white border rounded shadow z-10 w-36">
                    <Link
                      href={`/Kambaz/Courses/${cid}/Quizzes/${quiz._id}`}
                      className="block px-3 py-2 hover:bg-gray-100"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteQuiz(quiz._id)}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => { togglePublish(quiz._id); setOpenMenu(null); }}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      {quiz.published ? "Unpublish" : "Publish"}
                    </button>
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