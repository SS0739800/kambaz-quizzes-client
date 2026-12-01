"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

type RemoteAssignment = {
  id?: number;
  title?: string;
  description?: string;
  due?: string;
  completed?: boolean;
  score?: number;
};

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState<RemoteAssignment>({});
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title ?? ""));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div id="wd-asynchronous-objects">
      <h3 className="text-xl font-semibold">Working with Objects Asynchronously</h3>
      <h4 className="mt-3 text-lg font-semibold">Assignment</h4>
      <div className="my-2 flex flex-col gap-2 sm:max-w-md">
        <input
          id="wd-async-assignment-title"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={assignment.title ?? ""}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
        />
        <div className="flex items-center gap-2">
          <input
            id="wd-async-assignment-completed"
            type="checkbox"
            checked={assignment.completed ?? false}
            onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })}
          />
          <label htmlFor="wd-async-assignment-completed">Completed</label>
        </div>
        <button
          type="button"
          id="wd-async-update-title"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={updateTitle}
        >
          Update Title
        </button>
      </div>
      <pre className="rounded bg-neutral-100 p-2 text-sm">
        {JSON.stringify(assignment, null, 2)}
      </pre>
    </div>
  );
}
