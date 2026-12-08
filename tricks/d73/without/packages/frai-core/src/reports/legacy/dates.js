// Date helpers from the v1 exporter. The v1 export and the newer reports both format dates through here.

/** Format a Date or ISO string as YYYY-MM-DD (UTC). Invalid or missing input gives ''. */
export function formatDate(value) {
  if (value === undefined || value === null || value === '') return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth()).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
