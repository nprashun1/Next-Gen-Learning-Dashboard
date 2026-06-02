"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Wifi,
  WifiOff,
  BookOpen,
  Trophy,
  BarChart3,
  HelpCircle,
} from "lucide-react";
import Sidebar, { SidebarTab } from "./Sidebar";
import BentoGrid, { BentoTile } from "./BentoGrid";
import HeroTile from "./HeroTile";
import CourseCard from "./CourseCard";
import ActivityTile from "./ActivityTile";
import { Course } from "@/lib/supabaseClient";

interface DashboardContainerProps {
  initialCourses: Course[];
  isDbConnected: boolean;
}

export default function DashboardContainer({
  initialCourses,
  isDbConnected,
}: DashboardContainerProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>("dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#050507]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col overflow-y-auto relative min-h-screen">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between px-6 sm:px-8 py-6 border-b border-zinc-900/60 shrink-0 gap-4">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
              Student Control Panel
            </span>
            <span className="text-sm font-bold text-zinc-100 font-sans tracking-tight uppercase flex items-center gap-1.5 mt-0.5">
              Sync Node: Nitin-Aetheria
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isDbConnected ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-semibold text-emerald-400 bg-emerald-950/20 border border-emerald-800/20 shadow-sm shadow-emerald-950/20">
                <Wifi className="w-3.5 h-3.5" />
                Supabase Connected
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-semibold text-orange-400 bg-orange-950/20 border border-orange-800/20 shadow-sm shadow-orange-950/20 animate-pulse">
                <WifiOff className="w-3.5 h-3.5" />
                Supabase Fallback Active
              </div>
            )}
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              {activeTab === "dashboard" && (
                <div className="flex flex-col gap-6">
                  {!isDbConnected && (
                    <div className="p-4 rounded-xl border border-cyan-800/30 bg-cyan-950/10 text-cyan-400 text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-7xl mx-auto w-full shadow-inner shadow-cyan-950/5">
                      <div className="flex items-start sm:items-center gap-3">
                        <Database className="w-4 h-4 shrink-0 text-cyan-400 animate-bounce" />
                        <span>
                          <strong>Developer Note:</strong> Using high-fidelity
                          mock fallback data because Supabase variables are not
                          configured. Click <strong>Settings</strong> to
                          connect.
                        </span>
                      </div>
                    </div>
                  )}

                  <BentoGrid>
                    <BentoTile className="md:col-span-2 shadow-lg">
                      <HeroTile />
                    </BentoTile>

                    <BentoTile className="lg:col-span-1 md:col-span-2 lg:row-span-2 min-h-[300px] shadow-lg">
                      <ActivityTile />
                    </BentoTile>

                    {initialCourses.map((course, idx) => (
                      <BentoTile key={course.id} className="shadow-lg">
                        <CourseCard course={course} index={idx} />
                      </BentoTile>
                    ))}
                  </BentoGrid>
                </div>
              )}

              {activeTab === "courses" && (
                <section className="max-w-4xl mx-auto flex flex-col gap-6">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-6 h-6 text-cyan-400" />
                    <h2 className="text-xl font-bold font-sans">
                      Active Curriculums
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {initialCourses.map((course) => (
                      <article
                        key={course.id}
                        className="glass-card rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-cyan-500/30 transition-all duration-300 shadow-md group relative overflow-hidden"
                      >
                        <div className="flex items-center gap-4 z-10">
                          <div className="w-12 h-12 rounded-xl bg-zinc-950/80 border border-zinc-800 flex items-center justify-center text-cyan-400 shrink-0">
                            <Database className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                              {course.title}
                            </h3>
                            <span className="text-[10px] text-zinc-500 font-mono tracking-wider">
                              ID: {course.id}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 w-full sm:w-60 z-10 shrink-0">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-zinc-500">Sync status</span>
                            <span className="text-zinc-300 font-bold">
                              {course.progress}% Complete
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden relative">
                            <motion.div
                              initial={{ width: "0%" }}
                              animate={{ width: `${course.progress}%` }}
                              transition={{
                                type: "spring",
                                stiffness: 80,
                                damping: 15,
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 shadow-sm"
                            />
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {activeTab === "analytics" && (
                <section className="max-w-4xl mx-auto flex flex-col gap-8">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-violet-400" />
                    <h2 className="text-xl font-bold font-sans">
                      Core Sync Analytics
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="glass-card rounded-xl p-5 border border-zinc-800/60 bg-zinc-900/10 shadow flex flex-col justify-between min-h-[110px]">
                      <span className="text-[10px] font-mono text-zinc-500 tracking-wider uppercase">
                        Weekly Hours
                      </span>
                      <span className="text-3xl font-black text-white font-mono mt-2">
                        32.8 Hrs
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono mt-1">
                        ▲ 12% vs last week
                      </span>
                    </div>
                    <div className="glass-card rounded-xl p-5 border border-zinc-800/60 bg-zinc-900/10 shadow flex flex-col justify-between min-h-[110px]">
                      <span className="text-[10px] font-mono text-zinc-500 tracking-wider uppercase">
                        Global Ranking
                      </span>
                      <span className="text-3xl font-black text-white font-mono mt-2">
                        #1,402
                      </span>
                      <span className="text-[10px] text-cyan-400 font-mono mt-1">
                        Top 5% Cohort Rank
                      </span>
                    </div>
                    <div className="glass-card rounded-xl p-5 border border-zinc-800/60 bg-zinc-900/10 shadow flex flex-col justify-between min-h-[110px]">
                      <span className="text-[10px] font-mono text-zinc-500 tracking-wider uppercase">
                        Skills Decoded
                      </span>
                      <span className="text-3xl font-black text-white font-mono mt-2">
                        14 Concepts
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono mt-1">
                        4 core pathways sync
                      </span>
                    </div>
                  </div>

                  <article className="glass-card rounded-xl p-6 border border-zinc-800/60">
                    <div className="flex items-center gap-3 mb-6">
                      <Trophy className="w-5 h-5 text-orange-400" />
                      <h3 className="text-base font-bold font-sans text-zinc-100">
                        Sync Cohort Leaderboard
                      </h3>
                    </div>

                    <div className="flex flex-col gap-3">
                      {[
                        {
                          name: "Pranjal S.",
                          score: 9840,
                          isUser: false,
                          rank: 1,
                        },
                        {
                          name: "Aditi G.",
                          score: 9550,
                          isUser: false,
                          rank: 2,
                        },
                        {
                          name: "Nitin Prasad (You)",
                          score: 9120,
                          isUser: true,
                          rank: 3,
                        },
                        {
                          name: "Tanmay M.",
                          score: 8840,
                          isUser: false,
                          rank: 4,
                        },
                      ].map((student, i) => (
                        <div
                          key={i}
                          className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${
                            student.isUser
                              ? "bg-cyan-950/20 border-cyan-500/40 text-cyan-400 shadow-md shadow-cyan-950/10 font-semibold"
                              : "bg-[#09090c] border-zinc-900 text-zinc-300"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-5 text-xs font-mono font-bold ${student.rank <= 3 ? "text-orange-400" : "text-zinc-600"}`}
                            >
                              #{student.rank}
                            </span>
                            <span className="text-xs font-sans">
                              {student.name}
                            </span>
                          </div>
                          <span className="text-xs font-mono tracking-tight font-bold">
                            {student.score} SyncPoints
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                </section>
              )}

              {activeTab === "settings" && (
                <section className="max-w-4xl mx-auto flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <Database className="w-6 h-6 text-cyan-400" />
                    <h2 className="text-xl font-bold font-sans">
                      Database Sync Board
                    </h2>
                  </div>

                  <article className="glass-card rounded-xl p-6 border border-zinc-800/60">
                    <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2 mb-4">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      How do I connect my live Supabase database?
                    </h3>

                    <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-4">
                      Connecting your dashboard to a live PostgreSQL Supabase
                      database takes less than 3 minutes. This dashboard
                      incorporates server-side rendering, fetching the course
                      list directly from your database.
                    </p>

                    <div className="flex flex-col gap-4 mt-6">
                      <div className="flex gap-4 items-start bg-zinc-950/60 border border-zinc-900 p-4 rounded-xl">
                        <span className="w-5 h-5 flex items-center justify-center bg-cyan-950 text-cyan-400 text-xs font-bold font-mono rounded shrink-0">
                          1
                        </span>
                        <div className="flex-1 text-xs">
                          <p className="font-semibold text-zinc-200">
                            Create a Free Supabase Project
                          </p>
                          <p className="text-zinc-500 mt-1">
                            Go to{" "}
                            <a
                              href="https://supabase.com"
                              target="_blank"
                              rel="noreferrer"
                              className="text-cyan-400 hover:underline"
                            >
                              supabase.com
                            </a>
                            , register a project, and navigate to the SQL
                            Editor.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start bg-zinc-950/60 border border-zinc-900 p-4 rounded-xl">
                        <span className="w-5 h-5 flex items-center justify-center bg-cyan-950 text-cyan-400 text-xs font-bold font-mono rounded shrink-0">
                          2
                        </span>
                        <div className="flex-1 text-xs">
                          <p className="font-semibold text-zinc-200">
                            Run the SQL Seed Query
                          </p>
                          <p className="text-zinc-500 mt-1">
                            Copy the contents of the generated seed script file{" "}
                            <code className="bg-zinc-900 text-cyan-400 px-1 py-0.5 rounded border border-zinc-800">
                              courses.sql
                            </code>{" "}
                            in the project folder and run it in Supabase&apos;s
                            SQL editor. This sets up Row Level Security and
                            seeds course rows!
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start bg-zinc-950/60 border border-zinc-900 p-4 rounded-xl">
                        <span className="w-5 h-5 flex items-center justify-center bg-cyan-950 text-cyan-400 text-xs font-bold font-mono rounded shrink-0">
                          3
                        </span>
                        <div className="flex-1 text-xs">
                          <p className="font-semibold text-zinc-200">
                            Configure Local Credentials
                          </p>
                          <p className="text-zinc-500 mt-1">
                            Duplicate the{" "}
                            <code className="bg-zinc-900 text-cyan-400 px-1 py-0.5 rounded border border-zinc-800">
                              .env.example
                            </code>{" "}
                            file, rename it to{" "}
                            <code className="bg-zinc-900 text-cyan-400 px-1 py-0.5 rounded border border-zinc-800">
                              .env.local
                            </code>{" "}
                            in the root folder, and fill in your API parameters.
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
