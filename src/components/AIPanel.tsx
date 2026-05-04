import { useEffect, useState, useRef } from "react";
import type { Incident } from "../types";

const buildSteps = (incident: Incident) => [
  `Analyzing incident ${incident.id}...`,
  `Inspecting source: ${incident.source}`,
  `Evaluating anomaly pattern...`,
  `Cross-referencing threat intelligence...`,
  `Generating recommendations...`,
  `Recommended action: ${incident.severity === "high"
    ? "Block IP and trigger alert escalation"
    : "Monitor and flag for review"
  }`,
  `Confidence: ${incident.severity === "high" ? "92%" : "78%"}`,
  "Analysis complete ✅",
];

export default function AIPanel({
  trigger,
  incident,
  onDone,
  onRunAgain,
}: {
  trigger: boolean;
  incident: Incident | null;
  onDone: () => void;
  onRunAgain: () => void;
}) {
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!trigger || !incident || hasRun.current) return;

    hasRun.current = true;
    setRunning(true);
    setLogs(["Initializing AI analysis..."]);

    let step = 0;
    const steps = buildSteps(incident);

    const interval = window.setInterval(() => {
      if (step < steps.length) {
        const nextLog = steps[step];
        setLogs((prev) => [...prev, nextLog]);
        step++;
      } else {
        window.clearInterval(interval);
        setRunning(false);
        onDone();
        hasRun.current = false;
      }
    }, 800);

    return () => {
      window.clearInterval(interval);
      hasRun.current = false;
    };
  }, [trigger, incident, onDone]);

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold tracking-tight text-white">AI Analysis</h3>
        <span className="text-xs bg-gray-700 text-white px-2 py-1 rounded">
          {running ? "Running" : "Idle"}
        </span>
      </div>

      <div className="flex-1 overflow-auto space-y-2">
        {logs.length === 0 ? (
          <div className="text-gray-500 text-sm">
            Waiting for trigger...
          </div>
        ) : (
          logs.map((log, i) => (
            <div
              key={i}
              className={`px-3 py-2 rounded-lg font-mono text-sm ${
                i === logs.length - 1 ? "animate-pulse" : ""
              } ${
                log.includes("Recommended")
                  ? "bg-green-900 text-green-300 border border-green-500 shadow-green-500/20 shadow"
                  : log.includes("Confidence")
                    ? "bg-blue-900 text-blue-300"
                    : "bg-gray-800 text-green-400 shadow-inner"
              }`}
            >
              {log}
            </div>
          ))
        )}
      </div>

      {!running && logs.length > 0 && (
        <div className="mt-4 p-3 bg-blue-900/40 border border-blue-500 rounded-lg shadow-lg shadow-green-500/20">
          <div className="text-xs uppercase text-gray-400 tracking-wide mb-1">
            Final Recommendation
          </div>
          <div className="text-sm text-white">
            {logs.find((l) => l.includes("Recommended"))}
          </div>
          <button
            type="button"
            onClick={onRunAgain}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm hover:shadow-md"
          >
            Re-run Analysis
          </button>
        </div>
      )}
    </div>
  );
}