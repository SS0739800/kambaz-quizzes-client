"use client";
import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");
  const readStatus = async () => {
    try {
      setStatus(JSON.stringify(await client.fetchLab6Status(), null, 2));
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Request failed");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3 className="text-xl font-semibold">MongoDB connection</h3>
      <p>
        The server reads <code>DATABASE_CONNECTION_STRING</code> and connects with Mongoose.
      </p>
      <button
        type="button"
        id="wd-lab6-status"
        className="my-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>
      <pre id="wd-lab6-status-output" className="rounded bg-neutral-100 p-2 text-sm">
        {status}
      </pre>
    </div>
  );
}
