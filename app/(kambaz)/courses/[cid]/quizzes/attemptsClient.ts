import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export type Answers = Record<string, string | boolean>;

export type GradedQuiz = {
  answers: Answers;
  results: { question: string; correct: boolean; points: number }[];
  score: number;
  total: number;
};

export type Attempt = GradedQuiz & {
  _id: string;
  quiz: string;
  user: string;
  attempt: number;
  submittedAt: string;
};

export const findMyAttempts = async (qid: string): Promise<Attempt[]> => {
  const { data } = await axiosWithCredentials.get(`${QUIZZES_API}/${qid}/attempts`);
  return data;
};

export const submitAttempt = async (
  qid: string,
  answers: Answers,
  accessCode: string,
): Promise<Attempt> => {
  const { data } = await axiosWithCredentials.post(`${QUIZZES_API}/${qid}/attempts`, {
    answers,
    accessCode,
  });
  return data;
};

export const previewAttempt = async (qid: string, answers: Answers): Promise<GradedQuiz> => {
  const { data } = await axiosWithCredentials.post(`${QUIZZES_API}/${qid}/preview`, { answers });
  return data;
};
