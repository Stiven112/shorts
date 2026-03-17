import { describe, expect, it } from 'vitest';
import { applyReadState, shouldCreateStatusNotification } from '@/lib/services/notification-rules';

describe('notification creation rules', () => {
  it('creates notification for changes or failures', () => {
    expect(shouldCreateStatusNotification(true, false)).toBe(true);
    expect(shouldCreateStatusNotification(false, true)).toBe(true);
    expect(shouldCreateStatusNotification(false, false)).toBe(false);
  });
});

describe('read/unread behavior', () => {
  it('sets and clears readAt correctly', () => {
    const read = applyReadState(null, true);
    expect(read.isRead).toBe(true);
    expect(read.readAt).toBeInstanceOf(Date);

    const unread = applyReadState(new Date(), false);
    expect(unread.isRead).toBe(false);
    expect(unread.readAt).toBeNull();
  });
});
