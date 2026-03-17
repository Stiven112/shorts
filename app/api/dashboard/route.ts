import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';

export async function GET() {
  await requireUser();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [totalActiveCases, casesChangedToday, failedChecks, unreadNotifications, approvalsToday, rfeRecent, casesByFormType] = await Promise.all([
    prisma.case.count({ where: { isActive: true } }),
    prisma.case.count({ where: { lastChangedAt: { gte: today } } }),
    prisma.case.count({ where: { lastCheckError: { not: null } } }),
    prisma.notification.count({ where: { isRead: false } }),
    prisma.notification.count({ where: { eventType: 'CASE_APPROVED', createdAt: { gte: today } } }),
    prisma.notification.count({ where: { eventType: 'RFE_SENT', createdAt: { gte: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7) } } }),
    prisma.case.groupBy({ by: ['formType'], _count: { _all: true } })
  ]);

  return NextResponse.json({ totalActiveCases, casesChangedToday, failedChecks, unreadNotifications, approvalsToday, rfeRecent, casesByFormType });
}
