"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard Error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6 text-red-500">
        <AlertTriangle size={32} />
      </div>

      <h2 className="text-2xl font-bold text-white mb-2">
        Connection Interrupted
      </h2>

      <p className="text-zinc-400 max-w-md mb-8">
        We&apos;re having trouble connecting to the learning database. This
        could be due to a network issue or missing credentials.
      </p>

      <button
        onClick={reset}
        className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition-colors duration-200"
      >
        <RefreshCcw size={18} />
        <span>Try Again</span>
      </button>
    </div>
  );
}
