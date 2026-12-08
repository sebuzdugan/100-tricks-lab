// The v1 export: one CSV line per reviewed model, in input order. Withdrawn records stay in.
import { V1_COLUMNS, baseRow, reportRecords, toCsv } from './rows.js';

export function exportV1(records) {
  return toCsv(V1_COLUMNS, reportRecords(records, { withdrawn: true }).map(baseRow));
}
