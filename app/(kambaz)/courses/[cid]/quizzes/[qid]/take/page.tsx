import { Suspense } from "react";
import TakeQuiz from "./TakeQuiz";

export default function TakeQuizPage() {
  return (
    <Suspense fallback={<p className="p-4">Loading…</p>}>
      <TakeQuiz />
    </Suspense>
  );
}
