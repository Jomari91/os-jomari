"use client";
import React, { useState, useMemo } from "react";

// --- CONSTANTS & THEME COLORS ---
const MAX_TIME_UNIT = 500;
const BACKGROUND_COLOR = "bg-[#131B34]";
const CARD_BG_COLOR = "bg-[#182343]";
const ACCENT_YELLOW_CLASS = "text-yellow-400";
const ACCENT_BLUE_CLASS = "text-blue-400";
const HOVER_YELLOW_BG = "hover:bg-yellow-500";

interface Process {
  pid: string;
  arrival: number | "";
  burst: number | "";
}

interface ProcessResult extends Omit<Process, "arrival" | "burst"> {
  arrival: number;
  burst: number;
  completion: number;
  waiting: number;
  turnaround: number;
  remaining?: number;
}

interface GanttSegment {
  pid: string | "IDLE";
  start: number;
  end: number;
}

const DEFAULT_PROCESS_DATA: Omit<Process, "pid"> = { arrival: "", burst: "" };

const getInitialProcesses = () => [
  { pid: "P1", ...DEFAULT_PROCESS_DATA },
  { pid: "P2", ...DEFAULT_PROCESS_DATA },
  { pid: "P3", ...DEFAULT_PROCESS_DATA },
];

// Helper to assign distinct colors to processes
const getProcessColor = (pid: string | "IDLE") => {
  if (pid === "IDLE") return "bg-gray-600 border-gray-500";
  // Simple deterministic color based on the numeric part of the PID
  const num = parseInt(pid.replace('P', '')) || 0;
  const colors = [
    "bg-blue-600 border-blue-500", 
    "bg-yellow-600 border-yellow-500", 
    "bg-teal-600 border-teal-500", 
    "bg-purple-600 border-purple-500",
    "bg-pink-600 border-pink-500",
    "bg-green-600 border-green-500",
  ];
  return colors[(num - 1) % colors.length];
};


// --- FCFS Logic ---
function fcfs(processes: { pid: string; arrival: number; burst: number }[]): {
  timeline: GanttSegment[];
  results: ProcessResult[];
} {
  // Sort processes primarily by arrival time, then by PID for tie-breaking
  const procs = processes
    .map((p) => ({ ...p }))
    .sort((a, b) => a.arrival - b.arrival || a.pid.localeCompare(b.pid));

  const done: ProcessResult[] = [];
  const timeline: GanttSegment[] = [];
  let currentTime = 0;

  for (const current of procs) {
    // 1. Handle IDLE time if the CPU is waiting for the next process
    if (current.arrival > currentTime) {
      const idleStart = currentTime;
      const idleEnd = current.arrival;
      timeline.push({ pid: "IDLE", start: idleStart, end: idleEnd });
      currentTime = idleEnd;
    }

    // 2. Schedule the process (non-preemptive, runs to completion)
    const startTime = currentTime;
    const completionTime = startTime + current.burst;

    timeline.push({ pid: current.pid, start: startTime, end: completionTime });
    currentTime = completionTime;

    // 3. Calculate metrics
    done.push({
      ...current,
      completion: completionTime,
      turnaround: completionTime - current.arrival,
      waiting: completionTime - current.arrival - current.burst,
    });
  }

  return { timeline, results: done };
}

export default function FCFSSimulator() {
  const [processes, setProcesses] = useState<Process[]>(getInitialProcesses());
  const [results, setResults] = useState<ProcessResult[] | null>(null);
  const [timeline, setTimeline] = useState<GanttSegment[] | null>(null);
  const [error, setError] = useState("");

  const updateField = (i: number, field: keyof Process, value: string) => {
    const updated = [...processes];
    setError("");

    if (field === "pid") updated[i].pid = value;
    else {
      // Allow empty string and valid numbers
      if (!/^\d*$/.test(value)) return;
      updated[i][field] = value === "" ? "" : parseInt(value);
    }

    setProcesses(updated);
  };

  const addProcess = () => {
    const newPid = `P${processes.length + 1}`;
    setProcesses([...processes, { pid: newPid, ...DEFAULT_PROCESS_DATA }]);
    setResults(null);
    setTimeline(null);
  };

  const removeProcess = (i: number) => {
    const copy = [...processes];
    copy.splice(i, 1);
    // Renumber PIDs
    const renumbered = copy.map((p, index) => ({ ...p, pid: `P${index + 1}` }));
    setProcesses(renumbered);
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const resetProcesses = () => {
    setProcesses(getInitialProcesses());
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, i: number, field: "arrival" | "burst") => {
    if (e.key === "Enter") {
      e.preventDefault();
      // Try to focus on the next field or the next process's field
      const nextIndex = i + 1;
      let nextElement: HTMLElement | null = null;
      
      if (field === "arrival") {
          // If on arrival, try to move to burst of the same process
          nextElement = document.getElementById(`burst-P${i + 1}`);
      } else { 
          // If on burst, try to move to arrival of the next process
          nextElement = document.getElementById(`arrival-P${nextIndex + 1}`);
      }

      if (nextElement) {
        nextElement.focus();
      } else if (i === processes.length - 1 && field === "burst") {
        // If on the last burst field, focus the simulate button
        document.getElementById("simulate-button")?.focus();
      }
    }
  };


  const simulate = () => {
    setError("");
    setResults(null);
    setTimeline(null);

    const validProcesses: { pid: string; arrival: number; burst: number }[] = [];
    const usedPids = new Set<string>();

    for (const p of processes) {
      const trimmedPid = p.pid.trim();
      
      if (!trimmedPid) {
        // Only skip if both arrival and burst are empty AND PID is missing/empty
        if (p.arrival === "" && p.burst === "") continue;
        return setError("Process ID (PID) cannot be empty.");
      }
      
      if (usedPids.has(trimmedPid)) {
        return setError(`Duplicate Process ID found: ${trimmedPid}. PIDs must be unique.`);
      }
      usedPids.add(trimmedPid);

      if (p.arrival === "" && p.burst === "") continue;
      
      if (p.arrival === "" || p.burst === "")
        return setError(`Process ${trimmedPid}: Arrival and Burst must both be filled or both empty.`);

      const arrival = Number(p.arrival);
      const burst = Number(p.burst);

      if (isNaN(arrival) || isNaN(burst)) return setError(`Process ${trimmedPid}: Times must be valid numbers.`);
      if (arrival < 0 || burst <= 0) return setError(`Process ${trimmedPid}: Arrival ≥0, Burst ≥1.`);
      if (arrival > MAX_TIME_UNIT || burst > MAX_TIME_UNIT)
        return setError(`Process ${trimmedPid}: Max value for time is ${MAX_TIME_UNIT}.`);

      validProcesses.push({ pid: trimmedPid, arrival, burst });
    }

    if (validProcesses.length === 0) return setError("Please define at least one process with valid times.");

    const out = fcfs(validProcesses);
    // Sort results by original PID (e.g., P1, P2, P10)
    setResults(out.results.sort((a, b) => {
        const aNum = parseInt(a.pid.replace('P', '')) || Infinity;
        const bNum = parseInt(b.pid.replace('P', '')) || Infinity;
        if (aNum !== Infinity && bNum !== Infinity) return aNum - bNum;
        return a.pid.localeCompare(b.pid);
    }));
    setTimeline(out.timeline);
  };

  const { avgW, avgT } = useMemo(() => {
    if (!results || results.length === 0) return { avgW: 0, avgT: 0 };
    const avgW = results.reduce((a, b) => a + b.waiting, 0) / results.length;
    const avgT = results.reduce((a, b) => a + b.turnaround, 0) / results.length;
    return { avgW, avgT };
  }, [results]);

  return (
    <main className={`min-h-screen text-white font-sans p-4 md:p-8 ${BACKGROUND_COLOR} antialiased`}>
      <div className="flex items-center border-b border-gray-700 pb-3 mb-8">
        <h1 className={`text-3xl font-extrabold text-center md:text-left ${ACCENT_YELLOW_CLASS}`}>
          FCFS Scheduling Simulator
        </h1>
      </div>
      <p className="text-gray-400 mb-6 max-w-4xl mx-auto">
        First-Come, First-Served (FCFS) is the simplest CPU scheduling algorithm. Processes are executed in the order they arrive. It is non-preemptive, meaning once a process starts, it runs until it completes its burst time.
      </p>

      <section className="max-w-4xl mx-auto">
        {/* Input */}
        <div className={`mb-8 p-6 border border-yellow-400/30 ${CARD_BG_COLOR} shadow-2xl rounded-xl`}>
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="mr-2">⚙️</span> Input Parameters
          </h2>
          <div className="mb-4 pb-4 border-b border-gray-700">
            <p className={`text-sm font-semibold ${ACCENT_YELLOW_CLASS}`}>Algorithm: FCFS (First-Come, First-Served)</p>
            <p className="text-xs text-gray-400">Max Time Unit: {MAX_TIME_UNIT}ms. Non-preemptive.</p>
          </div>

          {error && (
            <div className="border border-red-500 bg-red-900/50 p-3 mb-4 rounded-lg">
              <p className="text-red-400 font-bold flex items-center">
                <span className="mr-2 text-xl">🚨</span> {error}
              </p>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-700/50 text-sm">
                  <th className="p-3 border-b border-r border-gray-600 rounded-tl-lg">P ID</th>
                  <th className="p-3 border-b border-r border-gray-600">Arrival Time (ms)</th>
                  <th className="p-3 border-b border-r border-gray-600">Burst Time (ms)</th>
                  <th className="p-3 border-b border-gray-600 rounded-tr-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {processes.map((p, i) => (
                  <tr key={i} className={`bg-transparent hover:${CARD_BG_COLOR}/70 transition-colors`}>
                    {/* PID Column - Renumbering input */}
                    <td className="p-2 border-l border-b border-gray-700 text-center min-w-[70px] first:rounded-bl-md">
                      <input
                        value={p.pid}
                        onChange={(e) => updateField(i, "pid", e.target.value)}
                        className={`w-full text-center border border-gray-600 p-2 font-mono focus:border-yellow-400 ${CARD_BG_COLOR} text-white rounded-md outline-none transition`}
                        placeholder={`P${i + 1}`}
                      />
                    </td>
                    {/* Arrival Time */}
                    <td className="p-2 border-x border-b border-gray-700 text-center">
                      <input
                        type="text"
                        id={`arrival-${p.pid}`}
                        value={p.arrival}
                        onChange={(e) => updateField(i, "arrival", e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, i, "arrival")}
                        className={`w-full text-center border border-gray-600 p-2 font-mono focus:border-yellow-400 ${BACKGROUND_COLOR} text-white rounded-md outline-none transition`}
                        placeholder="e.g., 0"
                        maxLength={MAX_TIME_UNIT.toString().length}
                      />
                    </td>
                    {/* Burst Time */}
                    <td className="p-2 border-r border-b border-gray-700 text-center">
                      <input
                        type="text"
                        id={`burst-${p.pid}`}
                        value={p.burst}
                        onChange={(e) => updateField(i, "burst", e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, i, "burst")}
                        className={`w-full text-center border border-gray-600 p-2 font-mono focus:border-yellow-400 ${BACKGROUND_COLOR} text-white rounded-md outline-none transition`}
                        placeholder="e.g., 5"
                        maxLength={MAX_TIME_UNIT.toString().length}
                      />
                    </td>
                    {/* Action Button */}
                    <td className={`p-2 border-r border-b border-gray-700 text-center ${i === processes.length - 1 ? 'last:rounded-br-md' : ''}`}>
                      <button
                        onClick={() => removeProcess(i)}
                        className="bg-red-600 hover:bg-red-700 text-white text-xs py-2 px-3 rounded-md transition duration-150 shadow-md font-semibold"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <button
              id="simulate-button"
              onClick={simulate}
              className={`bg-yellow-400 ${HOVER_YELLOW_BG} text-gray-900 font-extrabold w-full sm:w-auto py-3 px-8 rounded-full shadow-2xl transition duration-150 transform hover:scale-[1.02]`}
            >
              🚀 SIMULATE FCFS
            </button>

            <div className="flex space-x-4 w-full sm:w-auto justify-end">
              <button
                id="add-process-button"
                onClick={addProcess}
                className={`bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg shadow-md transition duration-150 font-semibold`}
              >
                + Add Process
              </button>
              <button
                onClick={resetProcesses}
                className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg shadow-md transition duration-150 font-semibold"
              >
                Reset Data
              </button>
            </div>
          </div>
        </div>

        {results && (
          <SimulationOutput results={results} timeline={timeline} avgW={avgW} avgT={avgT} />
        )}
      </section>

      <footer className="border-t border-gray-700 pt-4 mt-12 text-center text-sm text-gray-500">
        <p>A First-Come, First-Served (FCFS) CPU Scheduling Simulator built with React and Tailwind CSS.</p>
      </footer>
    </main>
  );
}

interface OutputProps {
  results: ProcessResult[];
  timeline: GanttSegment[] | null;
  avgW: number;
  avgT: number;
}

function SimulationOutput({ results, timeline, avgW, avgT }: OutputProps) {
  if (!timeline || timeline.length === 0) return null;

  const totalTime = timeline[timeline.length - 1].end;
  const timeMarkers = timeline.map(s => s.end);

  return (
    <section className={`p-6 border border-yellow-400/30 ${CARD_BG_COLOR} shadow-2xl rounded-xl mt-8`}>
      <div className="flex items-center border-b border-gray-700 pb-3 mb-6">
        <h2 className={`text-2xl font-bold ${ACCENT_YELLOW_CLASS} flex items-center`}>
          <span className="mr-2">📊</span> Simulation Output
        </h2>
      </div>

      {/* Gantt Chart (Timeline) */}
      <h3 className="text-lg font-semibold mb-3 text-white">Gantt Chart Visualization</h3>
      
      <div className={`p-1 mb-6 ${BACKGROUND_COLOR} rounded-lg border border-gray-600`}>
        {/* The Chart Bars */}
        <div className="flex w-full h-10 overflow-hidden rounded-md shadow-lg">
          {timeline.map((segment, index) => {
            const duration = segment.end - segment.start;
            // Calculate width as a percentage of total time
            const widthPercent = (duration / totalTime) * 100;
            const bgColor = getProcessColor(segment.pid);
            const label = segment.pid === "IDLE" ? "IDLE" : segment.pid;

            return (
              <div 
                key={index}
                style={{ width: `${widthPercent}%` }}
                className={`h-full ${bgColor} flex items-center justify-center text-white font-bold text-xs sm:text-sm transition-all duration-500 ease-out border-r border-opacity-30`}
                title={`${segment.pid}: ${segment.start}ms to ${segment.end}ms (Duration: ${duration}ms)`}
              >
                <span className="truncate px-1">{label}</span>
              </div>
            );
          })}
        </div>
        
        {/* Time Markers */}
        <div className="relative h-4 mt-1">
          {/* Start marker (0) */}
          <div className="absolute top-0 left-0 h-4 w-0 flex flex-col items-center">
            <span className="w-[2px] h-2 bg-gray-400"></span>
            <span className="text-xs text-gray-400 -mt-1">0</span>
          </div>

          {/* Segment End Markers */}
          {timeMarkers.map((time, index) => {
            // Calculate position as a percentage of total time
            const positionPercent = (time / totalTime) * 100;
            return (
              <div 
                key={index} 
                style={{ left: `${positionPercent}%` }}
                className="absolute top-0 h-4 w-0 flex flex-col items-center transform -translate-x-1/2"
              >
                <span className="w-[2px] h-2 bg-gray-400"></span>
                <span className="text-xs text-gray-400 -mt-1">{time}</span>
              </div>
            );
          })}
        </div>
      </div>

      <hr className="border-gray-700 my-6" />

      {/* Process Metrics Table */}
      <h3 className="text-lg font-semibold mb-2 text-white">Process Metrics (in ms)</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-700/50 text-sm">
              <th className="p-3 border-b border-r border-gray-600 rounded-tl-lg">P ID</th>
              <th className="p-3 border-b border-r border-gray-600">Arrival (AT)</th>
              <th className="p-3 border-b border-r border-gray-600">Burst (BT)</th>
              <th className="p-3 border-b border-r border-gray-600">Completion (CT)</th>
              <th className="p-3 border-b border-r border-gray-600 bg-yellow-400 text-gray-900">Turnaround (TAT)</th>
              <th className="p-3 border-b border-gray-600 bg-blue-400 text-gray-900 rounded-tr-lg">Waiting (WT)</th>
            </tr>
          </thead>
          <tbody>
            {results.map((p, i) => (
              <tr key={p.pid} className={`${CARD_BG_COLOR} hover:bg-gray-700/70 transition-colors`}>
                <td className={`p-3 border border-gray-700 text-center font-bold ${i === results.length - 1 ? 'rounded-bl-md' : ''}`}>{p.pid}</td>
                <td className="p-3 border border-gray-700 text-center text-gray-300">{p.arrival}</td>
                <td className="p-3 border border-gray-700 text-center text-gray-300">{p.burst}</td>
                <td className="p-3 border border-gray-700 text-center text-gray-300">{p.completion}</td>
                <td className="p-3 border border-gray-700 text-center bg-yellow-500/40 text-yellow-300 font-semibold">{p.turnaround}</td>
                <td className={`p-3 border border-gray-700 text-center bg-blue-500/40 text-blue-300 font-semibold ${i === results.length - 1 ? 'rounded-br-md' : ''}`}>{p.waiting}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 border border-gray-600 bg-gray-700/50 rounded-lg flex flex-col sm:flex-row justify-around text-lg font-bold space-y-2 sm:space-y-0">
        <p className="text-gray-300">
          Avg Waiting Time: <span className={`${ACCENT_BLUE_CLASS} text-xl`}>{avgW.toFixed(2)} ms</span>
        </p>
        <p className="text-gray-300">
          Avg Turnaround Time: <span className={`${ACCENT_YELLOW_CLASS} text-xl`}>{avgT.toFixed(2)} ms</span>
        </p>
      </div>
    </section>
  );
}