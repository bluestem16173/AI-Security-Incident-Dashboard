import { useState, useCallback } from "react";
import { incidents } from "./mock/incidents";
import type { Incident } from "./types";
import IncidentList from "./components/IncidentList";
import IncidentDetail from "./components/IncidentDetail";
import AIPanel from "./components/AIPanel";

export default function App() {
  const [selected, setSelected] = useState<Incident | null>(null);
  const [runAI, setRunAI] = useState(false);

  const handleDone = useCallback(() => {
    setRunAI(false);
  }, []);

  const handleRunAI = useCallback(() => {
    setRunAI(true);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        console.log("Uploaded incidents:", data);

        // You could set this to state if you want dynamic incidents
      } catch {
        alert("Invalid JSON file");
      }
    };

    reader.readAsText(file);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-200 text-gray-900">
      <div className="px-4 py-3 border-b bg-white flex justify-between items-center shadow-sm">
        <h1 className="text-lg font-semibold tracking-tight">AI Security Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">Live Monitoring</span>
          <div className="flex gap-2">
            <button 
              onClick={() => document.getElementById("fileUpload")?.click()}
              className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
            >
              Upload Logs
            </button>
            <input
              type="file"
              accept=".json"
              className="hidden"
              id="fileUpload"
              onChange={handleFileUpload}
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 h-full gap-3 p-3">
        <div className="col-span-3 bg-white rounded-2xl shadow-md border border-gray-100">
          <IncidentList
            incidents={incidents}
            selected={selected}
            onSelect={setSelected}
          />
        </div>

        <div className="col-span-5 bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <IncidentDetail
            incident={selected}
            onRunAI={handleRunAI}
            running={runAI}
          />
        </div>

        <div className="col-span-4 bg-gray-950 rounded-2xl shadow-lg p-4 flex flex-col">
          <AIPanel 
            trigger={runAI} 
            incident={selected}
            onDone={handleDone} 
            onRunAgain={handleRunAI}
          />
        </div>
      </div>
    </div>
  );
}
