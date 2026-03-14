"use client";

import { useEffect, useState } from "react";
import { formatDate } from "@/lib/streakLogic";
import Link from "next/link";

const STORAGE_KEY = "kalnet_study_dates";

export default function HistoryPage() {
  const [history, setHistory] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const dates: string[] = JSON.parse(stored);
      setHistory([...dates].sort((a, b) => (a > b ? -1 : 1)));
    }
    setMounted(true);
  }, []);

  const today = new Date().toISOString().split("T")[0];

  if (!mounted) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Study History 📖</h1>
        <p className="text-slate-400 mt-2">Every day you studied — listed newest first.</p>
      </div>

      {history.length > 0 && (
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-full px-4 py-2 text-sm font-medium">
          📊 Total: {history.length} study day{history.length !== 1 ? "s" : ""}
        </div>
      )}

      {history.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p className="text-5xl mb-4">📚</p>
          <p className="text-lg">No study sessions yet.</p>
          <p className="text-sm mt-1">Go to the dashboard and mark your first study day!</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {history.map((date, index) => (
            <li
              key={date}
              className="flex items-center justify-between bg-slate-800/50 border border-slate-700/50 rounded-xl px-5 py-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{date === today ? "🔥" : "✅"}</span>
                <span className="font-medium text-slate-200">{formatDate(date)}</span>
                {date === today && (
                  <span className="text-xs bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded-full">
                    Today
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500">#{history.length - index}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="text-center pt-4">
        <Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
