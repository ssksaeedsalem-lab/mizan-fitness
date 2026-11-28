import type { WorkoutSessionRecord } from '../types';

export function toLocalDateISO(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(base: Date, delta: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + delta);
  return next;
}

export function calculateStreak(history: WorkoutSessionRecord[], today: Date = new Date()): number {
  if (history.length === 0) return 0;
  const uniqueDates = new Set(history.map((h) => h.dateISO));
  const todayISO = toLocalDateISO(today);
  const yesterdayISO = toLocalDateISO(addDays(today, -1));

  let cursor: Date;
  if (uniqueDates.has(todayISO)) {
    cursor = today;
  } else if (uniqueDates.has(yesterdayISO)) {
    cursor = addDays(today, -1);
  } else {
    return 0;
  }

  let streak = 0;
  while (uniqueDates.has(toLocalDateISO(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function getLast7Days(today: Date = new Date()): { date: Date; dateISO: string }[] {
  const result: { date: Date; dateISO: string }[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = addDays(today, -i);
    result.push({ date: d, dateISO: toLocalDateISO(d) });
  }
  return result;
}

export function getMonthCalendarCells(year: number, monthIndex: number): (Date | null)[] {
  const firstDay = new Date(year, monthIndex, 1);
  const startDow = firstDay.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < startDow; i += 1) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(new Date(year, monthIndex, d));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}
