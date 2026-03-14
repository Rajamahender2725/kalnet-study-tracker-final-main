"use client";

import { useEffect, useState } from "react";
import { calculateStreak, hasStudiedToday, formatDate, getTodayDate } from "@/lib/streakLogic";
import Link from "next/link";

const STORAGE_KEY = "kalnet_study_dates";

export default function DashboardPage() {
  const [studyDates, setStudyDates] = useState<string[]>([]);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setStudyDates(JSON.parse(stored));
    setMounted(true);
  }, []);

  const handleStudyToday = () => {
    if (hasStudiedToday(studyDates)) {
      setMessage({ text: "You have already marked today.", type: "error" });
      return;
    }
    const updated = [...studyDates, getTodayDate()];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setStudyDates(updated);
    setMessage({ text: "Study session recorded! Keep it up! 🎉", type: "success" });
    setTimeout(() => setMessage(null), 4000);
  };

  const streak = calculateStreak(studyDates);
  const totalDays = studyDates.length;
  const sorted = [...studyDates].sort((a, b) => (a > b ? -1 : 1));
  const lastStudied = sorted[0] ? formatDate(sorted[0]) : "Never";
  const studiedToday = hasStudiedToday(studyDates);

  if (!mounted) return null;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold text-white">Welcome back! 👋</h1>
        <p className="text-slate-400 mt-2">Consistency is the key to mastery. Keep your streak alive!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🔥</span>
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">Current Streak</span>
          </div>
          <p className="text-3xl font-bold text-white">{streak} days</p>
        </div>
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">📚</span>
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">Total Study Days</span>
          </div>
          <p className="text-3xl font-bold text-white">{totalDays}</p>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">📅</span>
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">Last Studied</span>
          </div>
          <p className="text-xl font-bold text-white">{lastStudied}</p>
        </div>
      </div>

      {/* Motivation Banner */}
      {streak > 0 && (
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 flex items-center gap-4">
          <div className="text-5xl">{streak >= 7 ? "🏆" : streak >= 3 ? "⚡" : "🌱"}</div>
          <div>
            <p className="font-bold text-amber-300 text-lg">
              {streak >= 7 ? "Incredible! You're on fire!" : streak >= 3 ? "Great work! Keep it up!" : "Good start! Build that habit!"}
            </p>
            <p className="text-slate-400 text-sm mt-0.5">
              You&apos;ve studied {streak} day{streak !== 1 ? "s" : ""} in a row.
            </p>
          </div>
        </div>
      )}

      {/* Study Button */}
      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 flex flex-col items-center gap-4">
        <h2 className="text-xl font-semibold text-slate-200">Ready to log today&apos;s session?</h2>
        <p className="text-slate-400 text-sm text-center">Click below to record that you studied today and keep your streak going.</p>
        <button
          onClick={handleStudyToday}
          disabled={studiedToday}
          className="w-full max-w-sm bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-lg py-4 px-8 rounded-2xl shadow-lg shadow-indigo-500/25 transition-all duration-200 active:scale-95"
        >
          {studiedToday ? "✅ Already Studied Today" : "✅ I Studied Today"}
        </button>
        {message && (
          <div className={`w-full max-w-sm text-center py-3 px-4 rounded-xl text-sm font-medium ${
            message.type === "success"
              ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-300"
              : "bg-red-500/20 border border-red-500/30 text-red-300"
          }`}>
            {message.text}
          </div>
        )}
      </div>

      {/* AI Explainer CTA */}
      <div className="rounded-2xl border border-violet-500/30 bg-violet-500/5 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-violet-300 text-lg">🤖 AI Study Topic Explainer</h3>
          <p className="text-slate-400 text-sm mt-1">
            Confused about a topic? Get a clear, student-friendly explanation powered by Claude AI.
          </p>
        </div>
        <Link
          href="/explain"
          className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
        >
          Try it →
        </Link>
      </div>

      <div className="text-center">
        <Link href="/history" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">
          View full study history →
        </Link>
      </div>
    </div>
  );
}
