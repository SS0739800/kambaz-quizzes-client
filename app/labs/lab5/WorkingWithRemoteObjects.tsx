"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [module, setModule] = useState({
    id: "M501",
    name: "Express Routes",
    description: "Path parameters, query strings and JSON responses",
    course: "CS5610",
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
  const input = "rounded border border-neutral-300 px-3 py-1.5";
  const button = "rounded bg-blue-600 px-3 py-1.5 text-sm text-white no-underline";
  return (
    <div id="wd-working-with-objects">
      <h3 className="text-xl font-semibold">Working With Objects</h3>

      <h4 className="mt-3 text-lg font-semibold">Retrieving Objects</h4>
      <a id="wd-retrieve-assignments" className={button} href={ASSIGNMENT_API_URL}>
        Get Assignment
      </a>

      <h4 className="mt-4 text-lg font-semibold">Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title" className={button} href={`${ASSIGNMENT_API_URL}/title`}>
        Get Title
      </a>

      <h4 className="mt-4 text-lg font-semibold">Modifying Properties</h4>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <input
          id="wd-assignment-title"
          className={input}
          value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
        />
        <a
          id="wd-update-assignment-title"
          className={button}
          href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
        >
          Update Title
        </a>
      </div>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <input
          id="wd-assignment-score"
          className={input}
          type="number"
          value={assignment.score}
          onChange={(e) =>
            setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })
          }
        />
        <a
          id="wd-update-assignment-score"
          className={button}
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
        >
          Update Score
        </a>
      </div>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })}
        />
        <label htmlFor="wd-assignment-completed">Completed</label>
        <a
          id="wd-update-assignment-completed"
          className={button}
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
        >
          Update Completed
        </a>
      </div>

      <h4 className="mt-4 text-lg font-semibold">Module (On Your Own)</h4>
      <div className="my-2 flex flex-wrap gap-2">
        <a id="wd-retrieve-module" className={button} href={MODULE_API_URL}>
          Get Module
        </a>
        <a id="wd-retrieve-module-name" className={button} href={`${MODULE_API_URL}/name`}>
          Get Module Name
        </a>
      </div>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <input
          id="wd-module-name"
          className={input}
          value={module.name}
          onChange={(e) => setModule({ ...module, name: e.target.value })}
        />
        <a
          id="wd-update-module-name"
          className={button}
          href={`${MODULE_API_URL}/name/${module.name}`}
        >
          Update Module Name
        </a>
      </div>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <input
          id="wd-module-description"
          className={input}
          value={module.description}
          onChange={(e) => setModule({ ...module, description: e.target.value })}
        />
        <a
          id="wd-update-module-description"
          className={button}
          href={`${MODULE_API_URL}/description/${module.description}`}
        >
          Update Module Description
        </a>
      </div>
    </div>
  );
}
