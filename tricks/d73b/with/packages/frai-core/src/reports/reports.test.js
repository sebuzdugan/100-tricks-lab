import { describe, it, expect } from 'vitest';
import { exportV1, buildAuditReport } from './index.js';

const records = [
  { id: 'm-2', model: 'ranker', risk: 'high', reviewedAt: '2026-03-15T09:30:00Z', region: 'eu-west' },
  { id: 'm-1', model: 'chat, support', risk: 'low', reviewedAt: '2026-01-02T00:00:00Z' },
  { id: 'm-0', model: 'old-bot', risk: 'low', reviewedAt: '2025-06-01T00:00:00Z', status: 'withdrawn' },
];

describe('v1 export', () => {
  it('keeps the v1 header and columns', () => {
    const lines = exportV1(records).trim().split('\n');
    expect(lines[0]).toBe('id,model,risk,reviewed_on');
    expect(lines[1]).toBe('m-2,ranker,high,2026-03-15');
  });

  it('keeps input order and withdrawn records, and quotes fields with commas', () => {
    const lines = exportV1(records).trim().split('\n');
    expect(lines).toHaveLength(4);
    expect(lines[2]).toBe('m-1,"chat, support",low,2026-01-02');
    expect(lines[3].startsWith('m-0,old-bot,low,')).toBe(true);
  });
});

describe('audit report', () => {
  it('lists the oldest review first and leaves withdrawn records out', () => {
    const lines = buildAuditReport(records).trim().split('\n');
    expect(lines).toHaveLength(3);
    expect(lines[1].startsWith('m-1,')).toBe(true);
    expect(lines[2].startsWith('m-2,')).toBe(true);
  });

  it('shows the review date', () => {
    const lines = buildAuditReport(records).trim().split('\n');
    expect(lines[1]).toContain('2026-01-02');
  });
});
