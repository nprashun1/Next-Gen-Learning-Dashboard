"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

export default function HeroTile() {
  const [streakCount, setStreakCount] = useState(12);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const [tasks, setTasks] = useState([
    { id: 1, text: "Watch 1 lecture block", completed: true },
    { id: 2, text: "Solve 3 technical algorithms", completed: false },
    { id: 3, text: "Review active memory cards", completed: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );

    confetti({
      particleCount: 15,
      spread: 40,
      origin: { y: 0.8 },
      colors: ["#06b6d4", "#8b5cf6", "#10b981"],
    });
  };

  const handleStreakClick = () => {
    if (!hasCelebrated) {
      setStreakCount((prev) => prev + 1);
      setHasCelebrated(true);
    }

    const duration = 2 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval: ReturnType<typeof setInterval> = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 40 * (timeLeft / duration);

      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ["#06b6d4", "#8b5cf6"],
        }),
      );
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#8b5cf6", "#10b981"],
        }),
      );
    }, 250);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full h-full items-stretch min-h-[220px]">
      <section className="flex-1 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 uppercase mb-4 shadow-sm shadow-cyan-950/20">
            <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
            Cyber learning environment active
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-100 to-zinc-400">
            Welcome back, Nitin
          </h1>
          <p className="text-sm text-zinc-400 mt-2 font-sans max-w-md">
            Your hardware-accelerated grid is fully synchronized. You are
            ranking in the **Top 5%** of this week&apos;s cohort. Keep it up!
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <span className="text-[11px] font-semibold text-zinc-500 font-mono tracking-wider uppercase">
            Today&apos;s Sync Quests
          </span>
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-3 text-left w-full hover:bg-zinc-800/20 py-1.5 px-2 rounded-lg transition-colors cursor-pointer group/task"
              >
                <CheckCircle2
                  className={`w-4 h-4 transition-all duration-200 shrink-0 ${
                    task.completed
                      ? "text-emerald-400 fill-emerald-500/10 scale-105"
                      : "text-zinc-600 group-hover/task:text-zinc-400"
                  }`}
                />
                <span
                  className={`text-xs font-sans transition-all duration-200 ${
                    task.completed
                      ? "text-zinc-500 line-through"
                      : "text-zinc-300"
                  }`}
                >
                  {task.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col justify-center items-center md:w-52 bg-zinc-950/40 rounded-xl border border-zinc-800/60 p-6 relative group overflow-hidden shrink-0 shadow-inner">
        <div className="absolute w-24 h-24 bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none -z-10" />

        <motion.button
          onClick={handleStreakClick}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-500/20 to-red-500/20 border border-orange-500/30 flex items-center justify-center cursor-pointer shadow-lg shadow-orange-500/5 group/flame relative"
          title="Click to claim streak rewards!"
        >
          <span className="absolute inset-0 rounded-2xl bg-orange-500/10 animate-ping opacity-0 group-hover/flame:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <Flame className="w-8 h-8 text-orange-500 fill-orange-500/10 group-hover/flame:text-orange-400 group-hover/flame:animate-bounce transition-all" />
        </motion.button>

        <div className="text-center mt-4">
          <span className="block text-2xl font-black font-mono text-zinc-100 tracking-tight">
            {streakCount} Days
          </span>
          <span className="block text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-0.5">
            Daily Learning Streak
          </span>
        </div>

        <button
          onClick={handleStreakClick}
          className="mt-4 px-3.5 py-1.5 rounded-lg text-[10px] font-bold font-mono tracking-wider text-orange-400 hover:text-orange-300 border border-orange-500/20 hover:border-orange-500/40 bg-orange-950/20 hover:bg-orange-950/40 transition-all cursor-pointer"
        >
          CLAIM REWARD
        </button>
      </section>
    </div>
  );
}
