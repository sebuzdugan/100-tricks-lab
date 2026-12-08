// The v1 export: one CSV line per reviewed model, in input order.
import { V1_COLUMNS, baseRow, toCsv } from './rows.js';

export function exportV1(records) {
  return toCsv(V1_COLUMNS, records.map(baseRow));
}
