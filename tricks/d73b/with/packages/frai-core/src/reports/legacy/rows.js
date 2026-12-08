// v1 exporter internals: which records a report lists, and how rows become CSV.
import { formatDate } from './dates.js';

/** Columns of the v1 export, in order. */
export const V1_COLUMNS = ['id', 'model', 'risk', 'reviewed_on'];

/**
 * The records a report lists, in input order.
 * Options: `withdrawn` (default false) keeps records whose status is 'withdrawn'.
 */
export function reportRecords(records, { withdrawn = false } = {}) {
  const listed = [];
  for (const record of records) {
    if (!withdrawn && record.status === 'withdrawn') continue;
    listed.push(record);
  }
  return listed;
}

/** One record as the v1 row: id, model, risk level, review date. */
export function baseRow(record) {
  return [record.id, record.model, record.risk, formatDate(record.reviewedAt)];
}

/** Quote a CSV field when it holds a comma, a quote or a newline. */
export function csvField(value) {
  const s = value === undefined || value === null ? '' : String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Header plus rows as CSV text, one line per row, ending with a newline. */
export function toCsv(header, rows) {
  return [header, ...rows].map((row) => row.map(csvField).join(',')).join('\n') + '\n';
}
