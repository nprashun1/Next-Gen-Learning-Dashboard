import React from "react";

export default function Loading() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#050507]">
      <aside className="hidden md:flex flex-col w-64 border-r border-zinc-800/40 bg-[#07070a]/90 p-6 shrink-0 gap-6">
        <div className="flex items-center gap-3 border-b border-zinc-800/40 pb-6">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 shimmer-glow shrink-0" />
          <div className="h-4 w-28 bg-zinc-900 rounded shimmer-glow" />
        </div>
        <div className="flex-1 flex flex-col gap-4 mt-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-full bg-zinc-900/60 rounded-xl shimmer-glow"
            />
          ))}
        </div>
        <div className="h-12 w-full bg-zinc-900/60 rounded-xl shimmer-glow border-t border-zinc-800/40 pt-4" />
      </aside>

      <div className="flex-1 flex flex-col overflow-y-auto relative">
        <header className="flex items-center justify-between px-8 py-6 border-b border-zinc-800/20 shrink-0">
          <div className="flex flex-col gap-1.5">
            <div className="h-6 w-48 bg-zinc-900 rounded shimmer-glow" />
            <div className="h-3.5 w-72 bg-zinc-900/50 rounded shimmer-glow" />
          </div>
          <div className="h-9 w-32 bg-zinc-900 rounded-lg shimmer-glow" />
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto px-4 py-8 pb-24 md:pb-8">
          <div className="md:col-span-2 glass-card rounded-2xl p-6 min-h-[220px] flex flex-col justify-between gap-6">
            <div className="flex flex-col md:flex-row gap-6 w-full items-stretch">
              <div className="flex-1 flex flex-col gap-4">
                <div className="h-5 w-40 bg-zinc-900/60 rounded-full shimmer-glow" />
                <div className="h-8 w-64 bg-zinc-900 rounded shimmer-glow" />
                <div className="h-4 w-full bg-zinc-900/40 rounded shimmer-glow" />
              </div>
              <div className="w-52 h-44 bg-zinc-950/50 rounded-xl border border-zinc-900 shimmer-glow shrink-0 hidden md:block" />
            </div>
          </div>

          <div className="lg:col-span-1 md:col-span-2 glass-card rounded-2xl p-6 min-h-[300px] flex flex-col justify-between gap-6 lg:row-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 shimmer-glow" />
              <div className="flex flex-col gap-1.5">
                <div className="h-4 w-32 bg-zinc-900 rounded shimmer-glow" />
                <div className="h-3 w-40 bg-zinc-900/50 rounded shimmer-glow" />
              </div>
            </div>
            <div className="flex-1 w-full bg-zinc-950/30 rounded-xl border border-zinc-900 shimmer-glow min-h-[140px] my-4" />
            <div className="h-5 w-full bg-zinc-900/40 rounded shimmer-glow" />
          </div>

          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-6 min-h-[170px] flex flex-col justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 shimmer-glow shrink-0" />
                <div className="h-4 w-36 bg-zinc-900 rounded shimmer-glow mt-1" />
              </div>
              <div className="flex flex-col gap-2.5 mt-auto">
                <div className="flex justify-between">
                  <div className="h-3 w-12 bg-zinc-900/60 rounded shimmer-glow" />
                  <div className="h-3 w-8 bg-zinc-900/60 rounded shimmer-glow" />
                </div>
                <div className="h-2 w-full bg-zinc-900/40 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-800 shimmer-glow rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>

      <nav className="md:hidden fixed bottom-4 left-4 right-4 h-16 rounded-2xl bg-zinc-950/80 border border-zinc-900 shimmer-glow z-50" />
    </div>
  );
}
