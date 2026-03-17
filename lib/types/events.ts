export type CaseEventType =
  | 'STATUS_CHANGED'
  | 'BIOMETRICS_SCHEDULED'
  | 'RFE_SENT'
  | 'INTERVIEW_SCHEDULED'
  | 'CASE_APPROVED'
  | 'CASE_DENIED'
  | 'CARD_PRODUCED'
  | 'CHECK_FAILED'
  | 'SYSTEM_EVENT';

export type NotificationPriority = 'high' | 'medium' | 'low';

export const CASE_EVENT_TYPES: ReadonlyArray<CaseEventType> = [
  'STATUS_CHANGED',
  'BIOMETRICS_SCHEDULED',
  'RFE_SENT',
  'INTERVIEW_SCHEDULED',
  'CASE_APPROVED',
  'CASE_DENIED',
  'CARD_PRODUCED',
  'CHECK_FAILED',
  'SYSTEM_EVENT'
];

export const NOTIFICATION_PRIORITIES: ReadonlyArray<NotificationPriority> = ['high', 'medium', 'low'];

export function isCaseEventType(value: string): value is CaseEventType {
  return CASE_EVENT_TYPES.includes(value as CaseEventType);
}

export function isNotificationPriority(value: string): value is NotificationPriority {
  return NOTIFICATION_PRIORITIES.includes(value as NotificationPriority);
}
