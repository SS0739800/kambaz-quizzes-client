"use client";
// Quiz Details screen (Person 1), connected to the server.
// Place at: app/(kambaz)/courses/[cid]/quizzes/[qid]/page.tsx

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Quiz, totalPoints } from "../types";
import * as client from "../client";
import { useAccountContext } from "../../../../account/AccountContext";

const quizTypeLabels: Record<string, string> = {
  GRADED_QUIZ: "Graded Quiz",
  PRACTICE_QUIZ: "Practice Quiz",
  GRADED_SURVEY: "Graded Survey",
  UNGRADED_SURVEY: "Ungraded Survey",
};

const groupLabels: Record<string, string> = {
  QUIZZES: "Quizzes",
  EXAMS: "Exams",
  ASSIGNMENTS: "Assignments",
  PROJECT: "Project",
};

const yesNo = (value?: boolean) => (value ? "Yes" : "No");
const formatDate = (d?: string) => (d ? new Date(d).toLocaleDateString() : "—");

export default function QuizDetailsPage() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [error, setError] = useState("");
  const base = `/courses/${cid}/quizzes/${qid}`;

  useEffect(() => {
    client
      .findQuiz(qid)
      .then(setQuiz)
      .catch(() => setError("Could not load this quiz."));
  }, [qid]);

  if (error) return <p className="p-4 text-red-600">{error}</p>;
  if (!quiz) return <p className="p-4">Loading…</p>;

  const rows: [string, string][] = [
    ["Quiz Type", quizTypeLabels[quiz.quizType ?? "GRADED_QUIZ"]],
    ["Points", String(totalPoints(quiz))],
    ["Assignment Group", groupLabels[quiz.assignmentGroup ?? "QUIZZES"]],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit ?? 20} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", String(quiz.multipleAttempts ? quiz.howManyAttempts ?? 1 : 1)],
    ["Show Correct Answers", quiz.showCorrectAnswers || "—"],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];

  return (
    <div className="p-4 max-w-3xl">
      {/* Buttons */}
      <div className="flex justify-center gap-2 mb-4 border-b pb-4">
        {isFaculty ? (
          <>
            <Link href={`${base}/take?preview=true`} className="border rounded px-4 py-2 bg-gray-100">
              Preview
            </Link>
            <Link href={`${base}/edit`} className="border rounded px-4 py-2 bg-gray-100">
              Edit
            </Link>
          </>
        ) : (
          <Link href={`${base}/take`} className="rounded px-4 py-2 bg-red-600 text-white">
            Start Quiz
          </Link>
        )}
      </div>

      <h1 className="text-2xl font-semibold mb-4">{quiz.title}</h1>

      {/* Settings (faculty only) */}
      {isFaculty && (
        <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 mb-6">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-semibold text-right">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Dates */}
      <table className="w-full border-t text-left">
        <thead>
          <tr>
            <th className="py-2">Due</th>
            <th className="py-2">Available from</th>
            <th className="py-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="py-2">{formatDate(quiz.dueDate)}</td>
            <td className="py-2">{formatDate(quiz.availableDate)}</td>
            <td className="py-2">{formatDate(quiz.untilDate)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}