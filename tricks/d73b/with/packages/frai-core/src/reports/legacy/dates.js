// v1 exporter internals: date helpers. The v1 export and the newer reports both go through here.

/** A review date (Date or ISO string) as epoch milliseconds. Missing or invalid input gives NaN. */
export function reviewTime(value) {
  if (value === undefined || value === null || value === '') return NaN;
  const d = value instanceof Date ? value : new Date(value);
  return d.getTime();
}

/** Format a Date or ISO string as YYYY-MM-DD (UTC). Invalid or missing input gives ''. */
export function formatDate(value) {
  const t = reviewTime(value);
  if (Number.isNaN(t)) return '';
  const d = new Date(t);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
