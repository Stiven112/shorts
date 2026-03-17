import { describe, expect, it } from 'vitest';
import { normalizeCaseEvent } from '@/lib/services/event-normalization';

describe('status-to-event normalization', () => {
  it('maps statuses to event type and priority', () => {
    expect(normalizeCaseEvent('Case Was Approved')).toEqual({ eventType: 'CASE_APPROVED', priority: 'high' });
    expect(normalizeCaseEvent('Request for Evidence Was Sent')).toEqual({ eventType: 'RFE_SENT', priority: 'high' });
    expect(normalizeCaseEvent('Case Was Received')).toEqual({ eventType: 'STATUS_CHANGED', priority: 'low' });
  });
});
