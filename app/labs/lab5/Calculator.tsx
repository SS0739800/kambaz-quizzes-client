"use client";
import { useState } from "react";

const symbols: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const calculate = async (op = operation) => {
    const response = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`,
    );
    const data = await response.json();
    if (!response.ok) {
      setResult("");
      setError(data.error);
      return;
    }
    setError("");
    setResult(`${data.a} ${symbols[data.operation]} ${data.b} = ${data.result}`);
  };
  const input = "rounded border border-neutral-300 px-3 py-1.5";
  return (
    <div id="wd-calculator-next-web-api">
      <h3 className="text-xl font-semibold">Calculator (Next.js Web API)</h3>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <label htmlFor="wd-calculator-a">A:</label>
        <input
          id="wd-calculator-a"
          className={input}
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <label htmlFor="wd-calculator-b">B:</label>
        <input
          id="wd-calculator-b"
          className={input}
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
        <label htmlFor="wd-calculator-operation">Operation:</label>
        <select
          id="wd-calculator-operation"
          className={input}
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
        <button
          type="button"
          id="wd-calculator-calculate"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={() => calculate()}
        >
          Calculate
        </button>
      </div>
      <input
        id="wd-calculator-result"
        className={`${input} w-full max-w-md`}
        readOnly
        value={error || result}
      />
    </div>
  );
}
