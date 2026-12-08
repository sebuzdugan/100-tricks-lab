// Audit report for compliance reviewers: the v1 columns, oldest review first, withdrawn records left out.
import { V1_COLUMNS, baseRow, reportRecords, toCsv } from './legacy/rows.js';
import { reviewTime } from './legacy/dates.js';

export const AUDIT_COLUMNS = [...V1_COLUMNS];

function sortKey(record) {
  const t = reviewTime(record.reviewedAt);
  return Number.isNaN(t) ? Infinity : t;
}

export function buildAuditReport(records) {
  const sorted = [...reportRecords(records)].sort((a, b) => sortKey(a) - sortKey(b));
  return toCsv(AUDIT_COLUMNS, sorted.map(baseRow));
}
