"use client";
import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("Task by Sudaiv");
  const [found, setFound] = useState<client.Todo | null>(null);

  const findAll = async () => setTodos(await client.findAllTodos());
  const findCompleted = async () => setTodos(await client.findCompletedTodos());
  const findById = async (id: string) => setFound(await client.findTodoById(id));
  const create = async () => {
    const todo = await client.createTodo({ title, completed: false });
    setTodos([...todos, todo]);
  };
  const toggle = async (todo: client.Todo) => {
    const updated = { ...todo, completed: !todo.completed };
    await client.updateTodo(updated);
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };
  const remove = async (id: string) => {
    await client.deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
  };

  useEffect(() => {
    findAll();
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3 className="text-xl font-semibold">Lab 6 todos (Mongoose CRUD)</h3>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-find-all-todos"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={findAll}
        >
          Find all
        </button>
        <button
          type="button"
          id="wd-find-completed-todos"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={findCompleted}
        >
          Find completed
        </button>
        <input
          id="wd-new-todo-title"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="button"
          id="wd-create-todo"
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
          onClick={create}
        >
          Create
        </button>
      </div>
      <ul id="wd-lab6-todo-list" className="max-w-md divide-y divide-neutral-200 rounded border border-neutral-300">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 px-3 py-2">
            <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
            <span
              className={`flex-1 cursor-pointer ${todo.completed ? "line-through" : ""}`}
              onClick={() => findById(todo._id)}
            >
              {todo.title}
            </span>
            <FaTrash
              className="cursor-pointer text-red-600"
              onClick={() => remove(todo._id)}
              title="Delete todo"
            />
          </li>
        ))}
      </ul>
      {found && (
        <pre id="wd-found-todo" className="mt-2 rounded bg-neutral-100 p-2 text-sm">
          {JSON.stringify(found, null, 2)}
        </pre>
      )}
    </div>
  );
}
