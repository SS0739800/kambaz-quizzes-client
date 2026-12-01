// API calls for quizzes. Place at: app/(kambaz)/courses/[cid]/quizzes/client.ts
// Match NEXT_PUBLIC_HTTP_SERVER to the variable name your other client.ts files use.
import axios from "axios";
import { Quiz } from "./types";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export const findQuizzesForCourse = async (cid: string): Promise<Quiz[]> => {
  const { data } = await axiosWithCredentials.get(`${COURSES_API}/${cid}/quizzes`);
  return data;
};

export const createQuiz = async (cid: string): Promise<Quiz> => {
  const { data } = await axiosWithCredentials.post(`${COURSES_API}/${cid}/quizzes`);
  return data;
};

export const findQuiz = async (qid: string): Promise<Quiz> => {
  const { data } = await axiosWithCredentials.get(`${QUIZZES_API}/${qid}`);
  return data;
};

export const updateQuiz = async (quiz: Quiz): Promise<Quiz> => {
  const { data } = await axiosWithCredentials.put(`${QUIZZES_API}/${quiz._id}`, quiz);
  return data;
};

export const deleteQuiz = async (qid: string) => {
  const { data } = await axiosWithCredentials.delete(`${QUIZZES_API}/${qid}`);
  return data;
};