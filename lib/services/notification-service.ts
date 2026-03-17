import { prisma } from '@/lib/db/prisma';
import { applyReadState } from '@/lib/services/notification-rules';
import { CaseEventType, NotificationPriority } from '@/lib/types/events';

type CreateNotificationInput = {
  caseId?: string;
  receiptNumber: string;
  formType: string;
  eventType: CaseEventType;
  priority: NotificationPriority;
  title: string;
  message: string;
};

export async function createNotification(input: CreateNotificationInput) {
  return prisma.notification.create({
    data: {
      caseId: input.caseId,
      receiptNumber: input.receiptNumber,
      formType: input.formType || 'Unknown',
      eventType: input.eventType,
      priority: input.priority,
      title: input.title,
      message: input.message,
      status: 'SENT',
      sentAt: new Date()
    }
  });
}

export async function markNotificationsRead(ids: string[], isRead: boolean) {
  const next = applyReadState(null, isRead);
  return prisma.notification.updateMany({
    where: { id: { in: ids } },
    data: next
  });
}
