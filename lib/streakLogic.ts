export function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

export function calculateStreak(studyDates: string[]): number {
  if (studyDates.length === 0) return 0;
  const sorted = [...studyDates].sort((a, b) => (a > b ? -1 : 1));
  const today = getTodayDate();
  const yesterday = getOffsetDate(-1);
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prevDate = new Date(sorted[i - 1]);
    prevDate.setDate(prevDate.getDate() - 1);
    const expected = prevDate.toISOString().split("T")[0];
    if (sorted[i] === expected) streak++;
    else break;
  }
  return streak;
}

function getOffsetDate(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

export function hasStudiedToday(studyDates: string[]): boolean {
  return studyDates.includes(getTodayDate());
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
}
