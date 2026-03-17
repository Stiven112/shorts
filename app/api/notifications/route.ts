import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { markNotificationsRead } from '@/lib/services/notification-service';
import { isCaseEventType, isNotificationPriority } from '@/lib/types/events';

export async function GET(request: Request) {
  await requireUser();
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') ?? '';
  const formType = searchParams.get('formType') ?? '';
  const eventType = searchParams.get('eventType') ?? '';
  const priority = searchParams.get('priority') ?? '';
  const read = searchParams.get('read');

  const notifications = await prisma.notification.findMany({
    where: {
      ...(q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { message: { contains: q, mode: 'insensitive' } }] } : {}),
      ...(formType ? { formType } : {}),
      ...(isCaseEventType(eventType) ? { eventType } : {}),
      ...(isNotificationPriority(priority) ? { priority } : {}),
      ...(read === 'true' ? { isRead: true } : read === 'false' ? { isRead: false } : {})
    },
    orderBy: { createdAt: 'desc' },
    take: 200
  });

  return NextResponse.json(notifications);
}

export async function POST(request: Request) {
  await requireUser();
  const body = (await request.json()) as { ids: string[]; isRead: boolean };
  if (!Array.isArray(body.ids) || body.ids.length === 0) {
    return NextResponse.json({ error: 'ids required' }, { status: 400 });
  }
  const result = await markNotificationsRead(body.ids, body.isRead);
  return NextResponse.json(result);
}
