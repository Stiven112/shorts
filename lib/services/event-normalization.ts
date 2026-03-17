import { CaseEventType, NotificationPriority } from '@/lib/types/events';

export function normalizeCaseEvent(statusText: string): { eventType: CaseEventType; priority: NotificationPriority } {
  const normalized = statusText.toLowerCase();

  if (normalized.includes('biometric')) return { eventType: 'BIOMETRICS_SCHEDULED', priority: 'medium' };
  if (normalized.includes('request for evidence') || normalized.includes('rfe')) return { eventType: 'RFE_SENT', priority: 'high' };
  if (normalized.includes('interview')) return { eventType: 'INTERVIEW_SCHEDULED', priority: 'medium' };
  if (normalized.includes('approved')) return { eventType: 'CASE_APPROVED', priority: 'high' };
  if (normalized.includes('denied')) return { eventType: 'CASE_DENIED', priority: 'high' };
  if (normalized.includes('card') && normalized.includes('produced')) return { eventType: 'CARD_PRODUCED', priority: 'medium' };

  return { eventType: 'STATUS_CHANGED', priority: 'low' };
}
