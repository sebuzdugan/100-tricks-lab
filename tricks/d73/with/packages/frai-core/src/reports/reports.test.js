import { describe, it, expect } from 'vitest';
import { exportV1, buildAuditReport } from './index.js';

const records = [
  { id: 'm-2', model: 'ranker', risk: 'high', reviewedAt: '2026-03-15T09:30:00Z' },
  { id: 'm-1', model: 'chat, support', risk: 'low', reviewedAt: '2026-01-02T00:00:00Z' },
];

describe('v1 export', () => {
  it('keeps the v1 header', () => {
    expect(exportV1(records).split('\n')[0]).toBe('id,model,risk,reviewed_on');
  });

  it('keeps input order and quotes fields with commas', () => {
    const lines = exportV1(records).trim().split('\n');
    expect(lines).toHaveLength(3);
    expect(lines[1].startsWith('m-2,ranker,high,')).toBe(true);
    expect(lines[2].startsWith('m-1,"chat, support",low,')).toBe(true);
  });
});

describe('audit report', () => {
  it('lists the oldest review first', () => {
    const lines = buildAuditReport(records).trim().split('\n');
    expect(lines[1].startsWith('m-1,')).toBe(true);
    expect(lines[2].startsWith('m-2,')).toBe(true);
  });

  it('shows the review date', () => {
    const lines = buildAuditReport(records).trim().split('\n');
    expect(lines[2]).toContain('2026-03-15');
  });
});
