"use client";
import { PriorityDemo } from "./priority-demo";
import { useState } from "react";
import {
  ArrowRight,
  ArrowLeftRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Printer,
  RotateCcw,
  Handshake,
} from "lucide-react";
import type { Project } from "@/lib/portfolio";

const examples = {
  tax: {
    title: "Invoice review",
    icon: FileSearch,
    labels: ["₹12,040", "₹12,400"],
  },
  trace: {
    title: "Print preview",
    icon: Printer,
    labels: ["Portrait", "Landscape"],
  },
  trade: {
    title: "P2P order",
    icon: ArrowLeftRight,
    labels: ["Accept as seller", "Mark paid as buyer", "Confirm as seller"],
  },
  learning: {
    title: "React assessment",
    icon: BookOpen,
    labels: ["useState", "useEffect"],
  },
  erp: { title: "Supplier negotiation", icon: Handshake, labels: [] },
};
const phases = ["Requested", "Accepted", "Paid", "Released"];
const prompts = [
  "A buyer requests a trade. Accept the order to continue.",
  "The seller accepted. The buyer can now send payment.",
  "The buyer marked it paid. Confirm receipt as the seller.",
  "The seller confirmed receipt. The assets are released.",
];
export function Demo({ kind }: { kind: Project["visual"] }) {
  return kind === "office" ? <PriorityDemo /> : <Example kind={kind} />;
}
function Example({ kind }: { kind: Exclude<Project["visual"], "office"> }) {
  const [step, set] = useState(0),
    [bid, offer] = useState(950);
  const { title, icon: Icon, labels } = examples[kind];
  const success = {
    tax: step === 2,
    trace: step > 0,
    trade: step === 3,
    learning: step === 1,
    erp: step === 1 && bid >= 960,
  }[kind];
  const promptsByKind = {
    tax: "Which figure belongs in the working paper?",
    trace: "Arrange 18 supply chain records for printing.",
    trade: prompts[step],
    learning:
      "Which React hook keeps a value between renders and triggers an update when it changes?",
    erp: "The supplier wants ₹1,000 each for 10 units. Make an offer.",
  };
  const result = {
    tax: success
      ? "Invoice matched. Ready for review."
      : "Check the invoice again. The digits were swapped.",
    trace: step === 2 ? "3 pages · 6 rows each" : "2 pages · 9 rows each",
    trade: success ? "Trade complete." : "Step " + (step + 1) + " of 4",
    learning: success
      ? "1 / 1 · Correct. The setter schedules a re-render."
      : "0 / 1 · useEffect synchronizes with external systems.",
    erp: success
      ? "Accepted · ₹" + (bid * 10).toLocaleString("en-IN") + " order total."
      : "The supplier counters at ₹960 per unit.",
  }[kind];
  return (
    <div className="tryout" data-active={success}>
      <div className="sample">
        <span>
          <Icon size={16} />
          {title}
        </span>
        <small>Demo</small>
        <button
          aria-label={"Reset " + title}
          title="Reset example"
          onClick={() => {
            set(0);
            offer(950);
          }}
        >
          <RotateCcw size={15} />
        </button>
      </div>
      {kind === "tax" && (
        <div className="compare">
          <span>
            Invoice <strong>₹12,400</strong>
          </span>
          <span>
            AI extraction <strong>₹12,040</strong>
          </span>
        </div>
      )}
      {kind === "trade" && (
        <div className="stages">
          {phases.map((v, i) => (
            <span key={v} data-lit={step >= i}>
              {v}
            </span>
          ))}
        </div>
      )}
      <div aria-live="polite">{promptsByKind[kind]}</div>
      <div className="options">
        {kind === "trade" ? (
          step < 3 && (
            <button onClick={() => set(step + 1)}>
              {labels[step]}
              <ArrowRight size={15} />
            </button>
          )
        ) : kind === "erp" ? (
          <>
            <input
              aria-label="Bid per unit"
              type="range"
              min="900"
              max="1000"
              step="10"
              value={bid}
              onChange={(e) => {
                offer(+e.target.value);
                set(0);
              }}
            />
            <button onClick={() => set(1)}>Bid ₹{bid}</button>
            {step === 1 && !success && (
              <button onClick={() => offer(960)}>Accept ₹960</button>
            )}
          </>
        ) : (
          labels.map((label, i) => (
            <button
              key={label}
              aria-pressed={step === i + 1}
              onClick={() => set(i + 1)}
            >
              {label}
            </button>
          ))
        )}
      </div>
      <div className="result" role="status">
        {success && <CheckCircle2 size={16} />}
        {kind === "trace" &&
          Array.from({ length: step === 2 ? 3 : 2 }, (_, i) => (
            <i key={i} className={step === 2 ? "wide" : ""} />
          ))}
        {(step > 0 || kind === "trace" || kind === "trade") && result}
      </div>
    </div>
  );
}
