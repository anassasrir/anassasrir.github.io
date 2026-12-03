/** Whole years since a date, at least one */
export function yearsSince(start: Date, today = new Date()) {
  let years = today.getFullYear() - start.getFullYear();
  const months = today.getMonth() - start.getMonth();
  if (months < 0 || (months === 0 && today.getDate() < start.getDate())) years--;
  return Math.max(1, years);
}

/**
 * Keeps the figures written at build time current between deploys:
 * years of experience ("10+") and the year of the footer.
 */
export function updateDynamicFigures(careerStart: string) {
  const years = `${yearsSince(new Date(careerStart))}+`;
  document.querySelectorAll('[data-dynamic-years]').forEach((el) => {
    el.textContent = years;
  });
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}
