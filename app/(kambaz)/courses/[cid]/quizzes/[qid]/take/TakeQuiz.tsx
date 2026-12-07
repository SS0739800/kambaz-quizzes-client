"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useParams, useSearchParams } from "next/navigation";
import { Quiz, totalPoints } from "../../types";
import * as client from "../../client";
import * as attemptsClient from "../../attemptsClient";
import { useAccountContext } from "../../../../../account/AccountContext";
import QuestionInput from "./QuestionInput";
import Results from "./Results";

type Phase = "start" | "taking" | "results";

const errorMessage = (error: unknown, fallback: string) =>
  axios.isAxiosError(error) ? error.response?.data?.message ?? fallback : fallback;

export default function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const searchParams = useSearchParams();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const preview = isFaculty && searchParams.get("preview") === "true";

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempts, setAttempts] = useState<attemptsClient.Attempt[]>([]);
  const [phase, setPhase] = useState<Phase>("start");
  const [answers, setAnswers] = useState<attemptsClient.Answers>({});
  const [current, setCurrent] = useState(0);
  const [accessCode, setAccessCode] = useState("");
  const [graded, setGraded] = useState<attemptsClient.GradedQuiz | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setQuiz(await client.findQuiz(qid));
        if (preview) {
          setPhase("taking");
        } else if (currentUser) {
          setAttempts(await attemptsClient.findMyAttempts(qid));
        }
      } catch {
        setError("Could not load this quiz.");
      }
    };
    load();
  }, [qid, preview, currentUser]);

  if (error && !quiz) return <p className="p-4 text-red-600">{error}</p>;
  if (!quiz) return <p className="p-4">Loading…</p>;

  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts ?? 1 : 1;
  const attemptsLeft = allowed - attempts.length;
  const lastAttempt = attempts[attempts.length - 1];
  const showCorrect = preview || quiz.showCorrectAnswers !== "Never";
  const questions = quiz.questions;
  const oneAtATime = !!quiz.oneQuestionAtATime;
  const editUrl = `/courses/${cid}/quizzes/${qid}/edit?tab=questions`;
  const listUrl = `/courses/${cid}/quizzes`;

  const start = () => {
    if (quiz.accessCode && accessCode !== quiz.accessCode) {
      setError("That access code is not correct.");
      return;
    }
    setError("");
    setAnswers({});
    setCurrent(0);
    setPhase("taking");
  };

  const submit = async () => {
    try {
      if (preview) {
        setGraded(await attemptsClient.previewAttempt(qid, answers));
      } else {
        const attempt = await attemptsClient.submitAttempt(qid, answers, accessCode);
        setAttempts([...attempts, attempt]);
        setGraded(attempt);
      }
      setError("");
      setPhase("results");
    } catch (e) {
      setError(errorMessage(e, "Could not submit the quiz."));
    }
  };

  const answer = (questionId: string | undefined, value: string | boolean) =>
    setAnswers({ ...answers, [questionId ?? ""]: value });

  return (
    <div id="wd-take-quiz" className="max-w-3xl p-4">
      {preview && (
        <div className="mb-4 flex items-center justify-between rounded bg-red-50 px-3 py-2 text-red-700">
          <span>This is a preview of the published version of the quiz</span>
          <Link href={editUrl} id="wd-edit-quiz" className="rounded border bg-white px-3 py-1 text-gray-800">
            Edit Quiz
          </Link>
        </div>
      )}
      <h1 className="mb-2 text-2xl font-semibold">{quiz.title}</h1>
      {error && <p className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}

      {phase === "start" && (
        <div id="wd-quiz-start" className="space-y-3">
          <p>
            {questions.length} questions · {totalPoints(quiz)} pts · {quiz.timeLimit ?? 20} minutes
          </p>
          <p>
            Attempts: {attempts.length} of {allowed}
            {lastAttempt && ` · Last score: ${lastAttempt.score} / ${lastAttempt.total}`}
          </p>
          {lastAttempt?.submittedAt && (
            <p className="text-gray-600">
              Last submitted {new Date(lastAttempt.submittedAt).toLocaleString()}
            </p>
          )}
          {!currentUser && <p className="text-gray-600">Sign in to take this quiz.</p>}
          {currentUser && attemptsLeft > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {quiz.accessCode && (
                <input
                  id="wd-access-code"
                  className="rounded border px-2 py-1"
                  placeholder="Access code"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                />
              )}
              <button
                type="button"
                id="wd-start-quiz"
                className="rounded bg-red-600 px-4 py-2 text-white"
                onClick={start}
              >
                {attempts.length > 0 ? "Retake Quiz" : "Start Quiz"}
              </button>
            </div>
          )}
          {currentUser && attemptsLeft <= 0 && (
            <p id="wd-no-attempts" className="text-gray-700">
              You have used all your attempts for this quiz.
            </p>
          )}
          {lastAttempt && (
            <button
              type="button"
              id="wd-view-last-attempt"
              className="rounded border bg-gray-100 px-4 py-2"
              onClick={() => {
                setGraded(lastAttempt);
                setPhase("results");
              }}
            >
              View Last Attempt
            </button>
          )}
        </div>
      )}

      {phase === "taking" && (
        <div id="wd-quiz-questions" className="space-y-4">
          {questions.length === 0 && <p className="text-gray-600">This quiz has no questions yet.</p>}
          {questions.map((question, index) =>
            oneAtATime && index !== current ? null : (
              <div key={question._id ?? index} className="wd-take-question rounded border p-4">
                <div className="mb-2 flex justify-between border-b pb-2 font-semibold">
                  <span>{question.title || `Question ${index + 1}`}</span>
                  <span>{question.points ?? 0} pts</span>
                </div>
                <div className="mb-3" dangerouslySetInnerHTML={{ __html: question.question ?? "" }} />
                <QuestionInput
                  question={question}
                  answer={answers[question._id ?? ""]}
                  onAnswer={(value) => answer(question._id, value)}
                />
              </div>
            ),
          )}
          {oneAtATime && questions.length > 1 && (
            <div className="flex justify-between">
              <button
                type="button"
                id="wd-previous-question"
                className="rounded border bg-gray-100 px-4 py-2 disabled:opacity-50"
                disabled={current === 0}
                onClick={() => setCurrent(current - 1)}
              >
                Previous
              </button>
              <span className="self-center text-sm text-gray-600">
                Question {current + 1} of {questions.length}
              </span>
              <button
                type="button"
                id="wd-next-question"
                className="rounded border bg-gray-100 px-4 py-2 disabled:opacity-50"
                disabled={current === questions.length - 1}
                onClick={() => setCurrent(current + 1)}
              >
                Next
              </button>
            </div>
          )}
          <div className="flex justify-end border-t pt-4">
            <button
              type="button"
              id="wd-submit-quiz"
              className="rounded bg-red-600 px-4 py-2 text-white"
              onClick={submit}
            >
              Submit Quiz
            </button>
          </div>
        </div>
      )}

      {phase === "results" && graded && (
        <div className="space-y-4">
          <Results quiz={quiz} graded={graded} showCorrect={showCorrect} />
          <div className="flex gap-2">
            {preview ? (
              <>
                <button
                  type="button"
                  className="rounded border bg-gray-100 px-4 py-2"
                  onClick={() => {
                    setAnswers({});
                    setCurrent(0);
                    setPhase("taking");
                  }}
                >
                  Preview Again
                </button>
                <Link href={editUrl} className="rounded bg-red-600 px-4 py-2 text-white">
                  Edit Quiz
                </Link>
              </>
            ) : (
              <>
                {attemptsLeft > 0 && (
                  <button
                    type="button"
                    id="wd-retake-quiz"
                    className="rounded bg-red-600 px-4 py-2 text-white"
                    onClick={() => setPhase("start")}
                  >
                    Retake Quiz
                  </button>
                )}
                <Link href={listUrl} className="rounded border bg-gray-100 px-4 py-2">
                  Back to Quizzes
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
