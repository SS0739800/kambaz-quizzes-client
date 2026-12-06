import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export type Todo = { _id: string; title: string; completed: boolean };

export const fetchLab6Status = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return response.data;
};
export const findAllTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(TODOS_API);
  return response.data;
};
export const findCompletedTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(`${TODOS_API}?completed=true`);
  return response.data;
};
export const findTodoById = async (id: string): Promise<Todo> => {
  const response = await axios.get(`${TODOS_API}/${id}`);
  return response.data;
};
export const createTodo = async (todo: { title: string; completed: boolean }): Promise<Todo> => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};
export const updateTodo = async (todo: Todo) => {
  const response = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return response.data;
};
export const deleteTodo = async (id: string) => {
  const response = await axios.delete(`${TODOS_API}/${id}`);
  return response.data;
};
