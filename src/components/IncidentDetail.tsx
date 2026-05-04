import type { Incident } from "../types";
import clsx from "clsx";

export default function IncidentDetail({
  incident,
  onRunAI,
  running,
}: {
  incident: Incident | null;
  onRunAI: () => void;
  running: boolean;
}) {
  if (!incident) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400">
        <div className="text-lg mb-2">No Incident Selected</div>
        <div className="text-sm">
          Choose an incident from the left to begin analysis
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">{incident.id} Detail</h2>
      
      <div className="flex flex-col gap-4 flex-1">
        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Source</h3>
          <p className="font-medium text-gray-900">{incident.source}</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Timestamp</h3>
          <p className="font-medium text-gray-900">{new Date(incident.timestamp).toLocaleString()}</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Message</h3>
          <p className="text-gray-800 bg-gray-50 p-3 rounded-lg border border-gray-100 mt-2 font-mono text-sm shadow-inner">{incident.message}</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Status</h3>
          <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            {incident.status}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <button 
          onClick={onRunAI}
          disabled={running}
          className={clsx(
            "mt-4 w-full px-4 py-2 rounded-lg transition shadow-sm",
            running
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md"
          )}
        >
          {running ? "Analyzing..." : "Analyze with AI"}
        </button>
      </div>
    </div>
  );
}
