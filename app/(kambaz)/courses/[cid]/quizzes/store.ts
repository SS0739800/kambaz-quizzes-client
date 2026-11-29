// Zustand store for quizzes. Place at: app/(kambaz)/courses/[cid]/quizzes/store.ts
import { create } from "zustand";
import { Quiz } from "./types";

type QuizStore = {
  quizzes: Quiz[];
  setQuizzes: (quizzes: Quiz[]) => void;
  addQuiz: (quiz: Quiz) => void;
  updateQuiz: (quiz: Quiz) => void;
  removeQuiz: (qid: string) => void;
};

export const useQuizStore = create<QuizStore>((set) => ({
  quizzes: [],
  setQuizzes: (quizzes) => set({ quizzes }),
  addQuiz: (quiz) => set((s) => ({ quizzes: [...s.quizzes, quiz] })),
  updateQuiz: (quiz) =>
    set((s) => ({ quizzes: s.quizzes.map((q) => (q._id === quiz._id ? quiz : q)) })),
  removeQuiz: (qid) => set((s) => ({ quizzes: s.quizzes.filter((q) => q._id !== qid) })),
}));