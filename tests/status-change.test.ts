import { describe, expect, it } from 'vitest';
import { hasStatusChanged } from '@/lib/services/status-change';

describe('status change detection', () => {
  it('detects text or code differences', () => {
    expect(hasStatusChanged('RECEIVED', 'Case Received', 'RECEIVED', 'Case Received')).toBe(false);
    expect(hasStatusChanged('RECEIVED', 'Case Received', 'APPROVED', 'Case Approved')).toBe(true);
    expect(hasStatusChanged(null, null, 'RECEIVED', 'Case Received')).toBe(true);
  });
});
