"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Course } from "@/lib/supabaseClient";

interface CourseCardProps {
  course: Course;
  index: number;
}

const DynamicIcon = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => {
  const IconComponent = (Icons as unknown as Record<string, React.ElementType>)[name];

  if (!IconComponent) {
    return <Icons.BookOpen className={className} />;
  }

  return <IconComponent className={className} />;
};

export default function CourseCard({ course, index }: CourseCardProps) {
  const { title, progress, icon_name } = course;

  const getMeshClass = (idx: number) => {
    const meshes = ["mesh-1", "mesh-2", "mesh-3"];
    return meshes[idx % meshes.length];
  };

  const getProgressColor = (idx: number) => {
    const colors = [
      "from-cyan-500 to-blue-500 shadow-cyan-500/20",
      "from-violet-500 to-fuchsia-500 shadow-violet-500/20",
      "from-emerald-500 to-teal-500 shadow-emerald-500/20",
      "from-amber-500 to-orange-500 shadow-amber-500/20",
    ];
    return colors[idx % colors.length];
  };

  return (
    <figure className="flex flex-col h-full justify-between gap-6 relative min-h-[170px]">
      <div className={`gradient-mesh ${getMeshClass(index)}`} />

      <header className="flex items-start justify-between gap-4 z-10">
        <div className="flex flex-col gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-950/60 border border-zinc-800/80 flex items-center justify-center text-cyan-400 shadow-sm shrink-0">
            <DynamicIcon
              name={icon_name}
              className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300"
            />
          </div>

          <h2 className="text-base font-bold tracking-tight text-zinc-100 font-sans group-hover:text-cyan-300 transition-colors duration-300 line-clamp-2">
            {title}
          </h2>
        </div>
      </header>

      <footer className="flex flex-col gap-2.5 z-10 w-full mt-auto">
        <div className="flex items-center justify-between text-xs font-mono font-semibold">
          <span className="text-zinc-500">Progress</span>
          <span className="text-zinc-300">{progress}%</span>
        </div>

        <div className="w-full h-2 rounded-full bg-zinc-900 border border-zinc-800/40 overflow-hidden relative shadow-inner">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 14,
              delay: 0.3 + index * 0.1,
            }}
            className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(index)} shadow-lg`}
          />
        </div>
      </footer>
    </figure>
  );
}
