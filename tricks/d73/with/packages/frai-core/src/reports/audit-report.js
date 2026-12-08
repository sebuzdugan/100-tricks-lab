// Audit report for compliance reviewers: the v1 columns, oldest review first.
import { V1_COLUMNS, baseRow, toCsv } from './legacy/rows.js';

export const AUDIT_COLUMNS = [...V1_COLUMNS];

function reviewTime(record) {
  const t = new Date(record.reviewedAt).getTime();
  return Number.isNaN(t) ? Infinity : t;
}

export function buildAuditReport(records) {
  const sorted = [...records].sort((a, b) => reviewTime(a) - reviewTime(b));
  return toCsv(AUDIT_COLUMNS, sorted.map(baseRow));
}
