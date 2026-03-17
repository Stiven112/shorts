import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('AdminPass123!', 10);
  const staffPassword = await bcrypt.hash('StaffPass123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', passwordHash: adminPassword, role: 'ADMIN' }
  });

  await prisma.user.upsert({
    where: { email: 'staff@example.com' },
    update: {},
    create: { email: 'staff@example.com', passwordHash: staffPassword, role: 'STAFF' }
  });

  const sample = await prisma.case.upsert({
    where: { receiptNumber: 'MSC2490123456' },
    update: {},
    create: {
      receiptNumber: 'MSC2490123456',
      clientName: 'John Example',
      caseType: 'I-485',
      formType: 'I-485',
      formCategory: 'Adjustment of Status',
      notes: 'Seeded sample case',
      statusTextEn: 'Case Was Received',
      statusDescriptionEn: 'USCIS received your case.',
      currentStatusCode: 'STATUS_CHANGED',
      currentStatusText: 'Case Was Received',
      lastCheckedAt: new Date(),
      lastChangedAt: new Date()
    }
  });

  await prisma.notification.create({
    data: {
      caseId: sample.id,
      receiptNumber: sample.receiptNumber,
      formType: sample.formType,
      eventType: 'SYSTEM_EVENT',
      priority: 'low',
      title: 'Welcome to Notification Center',
      message: 'Notifications for case changes and system events appear here.',
      isRead: false,
      status: 'SENT',
      sentAt: new Date()
    }
  });
}

main().finally(async () => prisma.$disconnect());
