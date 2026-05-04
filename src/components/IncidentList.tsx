import { useState } from "react";
import type { Incident } from "../types";
import clsx from "clsx";

export default function IncidentList({
    incidents,
    selected,
    onSelect,
}: {
    incidents: Incident[];
    selected: Incident | null;
    onSelect: (i: Incident) => void;
}) {
    const [query, setQuery] = useState("");

    const filtered = incidents.filter((i) =>
        i.message.toLowerCase().includes(query.toLowerCase())
    );

    const color = (s: string) =>
        s === "high"
            ? "text-red-500"
            : s === "medium"
                ? "text-yellow-500"
                : "text-green-500";

    return (
        <div className="p-4 flex flex-col h-full">
            <input
                placeholder="Search incidents..."
                className="w-full mb-4 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
                onChange={(e) => setQuery(e.target.value)}
            />

            <div className="flex-1 space-y-2 overflow-y-auto">
                {filtered.map((i) => (
                    <div
                        key={i.id}
                        onClick={() => onSelect(i)}
                        className={clsx(
                            "p-4 rounded-xl border cursor-pointer transition-all duration-150",
                            selected?.id === i.id
                                ? "bg-blue-50 border-blue-500 shadow-sm"
                                : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-md"
                        )}
                    >
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-sm">{i.id}</span>
                            <span className={`text-xs uppercase tracking-wide ${color(i.severity)}`}>
                                {i.severity}
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{i.message}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}