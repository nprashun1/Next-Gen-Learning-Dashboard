"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

export type SidebarTab = "dashboard" | "courses" | "analytics" | "settings";

interface SidebarProps {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
}

interface NavItem {
  id: SidebarTab;
  label: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      <aside
        className={`hidden md:flex flex-col relative h-screen border-r border-zinc-800/60 bg-[#07070a]/90 backdrop-blur-xl transition-all duration-300 ease-in-out z-40 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="flex items-center gap-3 p-6 border-b border-zinc-800/40">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/20 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-400 font-mono tracking-wider"
            >
              AETHERIA
            </motion.span>
          )}
        </div>

        <nav className="flex-1 flex flex-col gap-2 p-4 mt-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group flex items-center gap-4 px-4 py-3.5 rounded-xl relative transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-cyan-400 font-medium"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
                aria-label={item.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeHighlight"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/5 border-l-2 border-cyan-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                <Icon
                  className={`w-5 h-5 z-10 shrink-0 transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-cyan-400" : "text-zinc-400 group-hover:text-zinc-200"}`}
                />

                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-sans z-10 whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 flex items-center justify-center w-6 h-6 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 cursor-pointer z-50 transition-colors shadow-md shadow-black/80"
          aria-label="Toggle Navigation Collapse"
        >
          {isCollapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>

        <div className="p-4 border-t border-zinc-800/40">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-900/40 transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center font-bold text-xs text-zinc-950 shadow-md">
              NP
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col text-left overflow-hidden"
              >
                <span className="text-xs font-semibold text-zinc-200 truncate">
                  Nitin Prasad
                </span>
                <span className="text-[10px] text-zinc-500 truncate">
                  Scholar • Level 8
                </span>
              </motion.div>
            )}
          </div>
        </div>
      </aside>

      <nav
        className="md:hidden fixed bottom-4 left-4 right-4 h-16 rounded-2xl glass-card border border-zinc-800/50 bg-[#07070a]/80 backdrop-blur-lg flex items-center justify-around px-2 z-50 shadow-2xl shadow-black/80"
        aria-label="Mobile Navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl relative transition-all duration-200 ${
                isActive ? "text-cyan-400 scale-105" : "text-zinc-400"
              }`}
              aria-label={item.label}
            >
              {isActive && (
                <motion.div
                  layoutId="activeHighlightMobile"
                  className="absolute inset-0 bg-cyan-500/10 border-t-2 border-cyan-400 rounded-xl"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              <Icon className="w-5 h-5 z-10" />
              <span className="text-[10px] mt-1 z-10 font-sans">
                {item.label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
