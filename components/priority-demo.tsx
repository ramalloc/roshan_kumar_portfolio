"use client";
import { useState, useEffect } from "react";
import {
  ArrowUp,
  ArrowDown,
  GripVertical,
  ListOrdered,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
const tasks = [
  "Review leave requests",
  "Send the team update",
  "Plan onboarding",
];
const key = "roshan-ozii-demo-v1";
export function PriorityDemo() {
  const [order, change] = useState(tasks);
  const [status, notify] = useState("");
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (
        Array.isArray(saved) &&
        saved.length === tasks.length &&
        tasks.every((t) => saved.includes(t))
      ) {
        change(saved);
        notify("Restored your saved order.");
      }
    } catch {}
  }, []);
  function update(next: string[], reset = false) {
    change(next);
    try {
      if (reset) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(next));
      notify(reset ? "" : "Saved on this device. Refresh to restore.");
    } catch {
      notify(reset ? "" : "Updated for this visit. Storage is unavailable.");
    }
  }
  function move(from: number, to: number) {
    if (
      from === to ||
      !Number.isInteger(from) ||
      from < 0 ||
      from >= order.length ||
      to < 0 ||
      to >= order.length
    )
      return;
    const next = [...order];
    next.splice(to, 0, next.splice(from, 1)[0]);
    update(next);
  }
  return (
    <div className="tryout priorities" data-active={!!status}>
      <div className="sample">
        <span>
          <ListOrdered size={16} />
          Task priorities
        </span>
        <small>Demo</small>
        <button
          aria-label="Reset priorities"
          onClick={() => update(tasks, true)}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <p>Drag a task or use the arrows to set your priorities.</p>
      <ol>
        {order.map((task, i) => (
          <li
            key={task}
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("application/x-ozii", String(i))
            }
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const value = e.dataTransfer.getData("application/x-ozii");
              if (value) move(Number(value), i);
            }}
          >
            <GripVertical size={15} />
            <span>{task}</span>
            <button
              aria-label={"Move " + task + " up"}
              disabled={i === 0}
              onClick={() => move(i, i - 1)}
            >
              <ArrowUp size={16} />
            </button>
            <button
              aria-label={"Move " + task + " down"}
              disabled={i === order.length - 1}
              onClick={() => move(i, i + 1)}
            >
              <ArrowDown size={16} />
            </button>
          </li>
        ))}
      </ol>
      <div className="result" role="status">
        {status && (
          <>
            <CheckCircle2 size={15} />
            {status}
          </>
        )}
      </div>
    </div>
  );
}
