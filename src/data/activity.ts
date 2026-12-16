import anatec from '../../data/activity/anatec.json' with { type: 'json' };

/** One day of a contribution calendar */
export interface DayActivity {
  /** YYYY-MM-DD */
  date: string;
  count: number;
  /** 0 for no contribution, then 1 to 4 by quartile of the active days, as on GitLab and GitHub */
  level: 0 | 1 | 2 | 3 | 4;
}

/** A contribution calendar: one column per week, Monday first */
export interface ActivityCalendar {
  /** Seven days per week; null outside the period (before its first month, after its last day) */
  weeks: readonly (readonly (DayActivity | null)[])[];
  total: number;
  /** First and last day of the period, YYYY-MM-DD */
  first: string;
  last: string;
}

const DAY = 86_400_000;
const isoDay = (time: number) => new Date(time).toISOString().slice(0, 10);

/**
 * Calendar of the daily counts of a GitLab export (/users/<username>/calendar.json):
 * from the first day of the month of the first contribution to the last exported day.
 */
export function activityCalendar(days: Readonly<Record<string, number>>): ActivityCalendar {
  const dates = Object.keys(days).sort();
  const first = `${dates[0].slice(0, 7)}-01`;
  const last = dates.at(-1)!;
  // Upper bound of levels 1 to 3: the quartiles of the active days
  const active = Object.values(days)
    .filter((count) => count > 0)
    .sort((a, b) => a - b);
  const quartile = (q: number) => active[Math.floor((active.length - 1) * q)];
  const bounds = [quartile(0.25), quartile(0.5), quartile(0.75)];
  const levelOf = (count: number) =>
    (count === 0 ? 0 : 1 + bounds.filter((bound) => count > bound).length) as DayActivity['level'];

  const start = Date.parse(`${first}T00:00:00Z`);
  const end = Date.parse(`${last}T00:00:00Z`);
  // Back to the Monday of the first week (getUTCDay: 0 is Sunday)
  let time = start - ((new Date(start).getUTCDay() + 6) % 7) * DAY;
  const weeks: (DayActivity | null)[][] = [];
  while (time <= end) {
    const week: (DayActivity | null)[] = [];
    for (let day = 0; day < 7; day++, time += DAY) {
      const date = isoDay(time);
      const count = days[date] ?? 0;
      week.push(time < start || time > end ? null : { date, count, level: levelOf(count) });
    }
    weeks.push(week);
  }
  return { weeks, total: active.reduce((sum, count) => sum + count, 0), first, last };
}

/** Activity shown on the card of a job, by job id */
export const jobActivity: Readonly<Record<string, ActivityCalendar>> = {
  anatec: activityCalendar(anatec),
};
