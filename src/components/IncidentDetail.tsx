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
      <h2 className="text-xl font-semibold tracking-tight mb-4">{incident.id} Detail</h2>
      
      <div className="flex flex-col gap-4 flex-1">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
          <h3 className="text-xs uppercase text-gray-400 tracking-wide mb-1">Source</h3>
          <p className="text-sm text-gray-800 font-medium">{incident.source}</p>
        </div>
        
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
          <h3 className="text-xs uppercase text-gray-400 tracking-wide mb-1">Timestamp</h3>
          <p className="text-sm text-gray-800 font-medium">{new Date(incident.timestamp).toLocaleString()}</p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
          <h3 className="text-xs uppercase text-gray-400 tracking-wide mb-1">Message</h3>
          <p className="text-sm text-gray-800 font-medium">{incident.message}</p>
        </div>
        
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <h3 className="text-xs uppercase text-gray-400 tracking-wide">Status</h3>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
            {incident.status}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <button 
          onClick={onRunAI}
          disabled={running}
          className={clsx(
            "mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm hover:shadow-md w-full",
            running
              ? "opacity-70 cursor-not-allowed"
              : ""
          )}
        >
          {running ? "Analyzing..." : "Analyze with AI"}
        </button>
      </div>
    </div>
  );
}
