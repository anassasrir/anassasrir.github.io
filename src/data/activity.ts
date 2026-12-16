import anatec from '../../data/activity/anatec.json' with { type: 'json' };

/** Contributions of one month, from a GitLab contribution calendar */
export interface MonthActivity {
  /** YYYY-MM */
  month: string;
  count: number;
}

/**
 * Contributions per month, from the daily counts of a GitLab calendar export
 * (/users/<username>/calendar.json). Only the totals are shown, never the days.
 * The month of the last exported day is partial: it is left out, so the trend stays true.
 */
export function monthlyActivity(days: Readonly<Record<string, number>>): MonthActivity[] {
  const months = new Map<string, number>();
  for (const [day, count] of Object.entries(days)) {
    const month = day.slice(0, 7);
    months.set(month, (months.get(month) ?? 0) + count);
  }
  const sorted = [...months].sort(([a], [b]) => a.localeCompare(b));
  const lastDay = Object.keys(days).sort().at(-1) ?? '';
  const [year, month, day] = lastDay.split('-').map(Number);
  const lastIsComplete = day === new Date(Date.UTC(year, month, 0)).getUTCDate();
  return (lastIsComplete ? sorted : sorted.slice(0, -1)).map(([month, count]) => ({
    month,
    count,
  }));
}

/** Activity shown on the card of a job, by job id */
export const jobActivity: Readonly<Record<string, readonly MonthActivity[]>> = {
  anatec: monthlyActivity(anatec),
};
