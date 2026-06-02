"use client";

import React, { useState } from "react";
import { Calendar, Flame, GraduationCap, Code2 } from "lucide-react";

type ActivityType = "lectures" | "code" | "problems";
const generateGridData = (type: ActivityType) => {
  const rows = 7;
  const cols = 24;
  const data: number[][] = [];

  let seed = 0.5;
  if (type === "code") seed = 0.7;
  if (type === "problems") seed = 0.3;

  for (let r = 0; r < rows; r++) {
    const row: number[] = [];
    for (let c = 0; c < cols; c++) {
      const val = Math.sin((r * c) / 3) * Math.cos(c / 2);
      const intensity = Math.abs(Math.floor(val * 4 * seed));
      row.push(Math.min(intensity, 4));
    }
    data.push(row);
  }
  return data;
};

export default function ActivityTile() {
  const [activeMetric, setActiveMetric] = useState<ActivityType>("code");

  const gridData = generateGridData(activeMetric);

  const getNodeColor = (intensity: number, metric: ActivityType) => {
    if (intensity === 0) return "bg-[#121216] border border-zinc-900/60";

    const colors: Record<ActivityType, string[]> = {
      lectures: [
        "bg-cyan-950/40 border border-cyan-900/30",
        "bg-cyan-900/50 border border-cyan-800/40",
        "bg-cyan-700/60 border border-cyan-600/50",
        "bg-cyan-500/80 border border-cyan-400/60 shadow-sm shadow-cyan-500/10",
        "bg-cyan-400 border border-cyan-300 shadow-md shadow-cyan-400/20",
      ],
      code: [
        "bg-violet-950/40 border border-violet-900/30",
        "bg-violet-900/50 border border-violet-800/40",
        "bg-violet-700/60 border border-violet-600/50",
        "bg-violet-500/80 border border-violet-400/60 shadow-sm shadow-violet-500/10",
        "bg-violet-400 border border-violet-300 shadow-md shadow-violet-400/20",
      ],
      problems: [
        "bg-emerald-950/40 border border-emerald-900/30",
        "bg-emerald-900/50 border border-emerald-800/40",
        "bg-emerald-700/60 border border-emerald-600/50",
        "bg-emerald-500/80 border border-emerald-400/60 shadow-sm shadow-emerald-500/10",
        "bg-emerald-400 border border-emerald-300 shadow-md shadow-emerald-400/20",
      ],
    };

    return colors[metric][intensity] || colors[metric][0];
  };

  const getMetricIcon = (metric: ActivityType) => {
    switch (metric) {
      case "lectures":
        return <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />;
      case "problems":
        return <Flame className="w-4 h-4 text-emerald-400 shrink-0" />;
      default:
        return <Code2 className="w-4 h-4 text-violet-400 shrink-0" />;
    }
  };

  const DAYS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="flex flex-col h-full justify-between gap-6">
      {}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/80 flex items-center justify-center text-violet-400 shadow-sm shrink-0">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight text-zinc-100 font-sans">
              Activity & Contributions
            </h2>
            <p className="text-xs font-mono text-zinc-400 mt-0.5">
              1,204 total syncs
            </p>
          </div>
        </div>

        <nav className="flex items-center bg-zinc-950/50 p-1 rounded-lg border border-zinc-900/80 shadow-inner">
          <button
            onClick={() => setActiveMetric("code")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
              activeMetric === "code"
                ? "bg-violet-950/50 border border-violet-800/40 text-violet-300 font-semibold"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Code
          </button>
          <button
            onClick={() => setActiveMetric("lectures")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
              activeMetric === "lectures"
                ? "bg-cyan-950/50 border border-cyan-800/40 text-cyan-300 font-semibold"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Video
          </button>
          <button
            onClick={() => setActiveMetric("problems")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
              activeMetric === "problems"
                ? "bg-emerald-950/50 border border-emerald-800/40 text-emerald-300 font-semibold"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Quests
          </button>
        </nav>
      </header>

      <section className="flex-1 w-full overflow-x-auto pb-2 scrollbar-none">
        <figure className="min-w-[480px] flex flex-col gap-2 mt-4 select-none">
          <div className="flex pl-8 text-[10px] font-mono text-zinc-600 gap-14 mb-1">
            {MONTHS.map((m, idx) => (
              <span key={idx}>{m}</span>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="flex flex-col justify-between text-[10px] font-mono text-zinc-600 w-6 text-right pr-2 leading-3">
              {DAYS.map((d, idx) => (
                <span key={idx} className="h-[10px]">
                  {d}
                </span>
              ))}
            </div>

            <div className="flex gap-1 flex-1">
              {Array.from({ length: 24 }).map((_, c) => (
                <div key={c} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((_, r) => {
                    const intensity = gridData[r]?.[c] ?? 0;
                    return (
                      <div
                        key={r}
                        className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 hover:scale-125 cursor-help ${getNodeColor(
                          intensity,
                          activeMetric,
                        )}`}
                        title={`Week ${c + 1}, Intensity: ${intensity}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </figure>
      </section>

      <footer className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-900/60 pt-4 gap-2">
        <div className="flex items-center gap-1.5 font-medium">
          {getMetricIcon(activeMetric)}
          <span className="capitalize text-zinc-400">
            {activeMetric} sync active
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span>Less</span>
          <div
            className={`w-2.5 h-2.5 rounded-sm ${getNodeColor(1, activeMetric)}`}
          />
          <div
            className={`w-2.5 h-2.5 rounded-sm ${getNodeColor(2, activeMetric)}`}
          />
          <div
            className={`w-2.5 h-2.5 rounded-sm ${getNodeColor(3, activeMetric)}`}
          />
          <div
            className={`w-2.5 h-2.5 rounded-sm ${getNodeColor(4, activeMetric)}`}
          />
          <span>More</span>
        </div>
      </footer>
    </div>
  );
}
