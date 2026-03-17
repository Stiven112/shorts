import { prisma } from '@/lib/db/prisma';
import { getMailService } from '@/lib/mail';
import { getCaseStatusProvider } from '@/lib/providers';
import { resolveCaseFormType } from '@/lib/providers/form-type';
import { normalizeCaseEvent } from '@/lib/services/event-normalization';
import { hasStatusChanged } from '@/lib/services/status-change';
import { createNotification } from '@/lib/services/notification-service';
import { shouldCreateStatusNotification } from '@/lib/services/notification-rules';

export async function checkSingleCase(caseId: string, notifyTo = process.env.NOTIFY_EMAIL ?? 'ops@example.com') {
  const provider = getCaseStatusProvider();
  const mail = getMailService();
  const existingCase = await prisma.case.findUnique({ where: { id: caseId } });
  if (!existingCase) throw new Error('Case not found');

  try {
    const result = await provider.getCaseStatus(existingCase.receiptNumber);
    const changed = hasStatusChanged(existingCase.currentStatusText, existingCase.statusDescriptionEn, result.currentStatusTextEn, result.currentStatusDescriptionEn);
    const normalized = normalizeCaseEvent(result.currentStatusTextEn);
    const nextFormType = resolveCaseFormType({ providerFormType: result.formType, existingFormType: existingCase.formType });

    await prisma.caseStatusHistory.create({
      data: {
        caseId: existingCase.id,
        receiptNumber: existingCase.receiptNumber,
        statusCode: normalized.eventType,
        statusText: result.currentStatusTextEn,
        eventType: normalized.eventType,
        statusUpdatedAt: result.modifiedDate,
        rawPayload: result.rawPayload,
        checkSucceeded: true
      }
    });

    await prisma.case.update({
      where: { id: existingCase.id },
      data: {
        formType: nextFormType,
        submittedDate: result.submittedDate,
        modifiedDate: result.modifiedDate,
        statusTextEn: result.currentStatusTextEn,
        statusTextEs: result.currentStatusTextEs,
        statusDescriptionEn: result.currentStatusDescriptionEn,
        statusDescriptionEs: result.currentStatusDescriptionEs,
        currentStatusCode: normalized.eventType,
        currentStatusText: result.currentStatusTextEn,
        lastCheckedAt: new Date(),
        lastChangedAt: changed ? new Date() : existingCase.lastChangedAt,
        lastCheckError: null
      }
    });

    if (shouldCreateStatusNotification(changed, false)) {
      const title = `Case ${existingCase.receiptNumber}: ${normalized.eventType}`;
      const message = `Status changed to: ${result.currentStatusTextEn}`;
      await createNotification({
        caseId: existingCase.id,
        receiptNumber: existingCase.receiptNumber,
        formType: nextFormType,
        eventType: normalized.eventType,
        priority: normalized.priority,
        title,
        message
      });
      await mail.sendMail({ to: notifyTo, subject: title, text: message });
    }

    return { caseId, changed, failed: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    await prisma.case.update({ where: { id: existingCase.id }, data: { lastCheckedAt: new Date(), lastCheckError: message } });
    await prisma.caseStatusHistory.create({
      data: {
        caseId: existingCase.id,
        receiptNumber: existingCase.receiptNumber,
        statusText: 'FAILED_CHECK',
        eventType: 'CHECK_FAILED',
        rawPayload: { error: message },
        checkSucceeded: false,
        errorMessage: message
      }
    });

    await createNotification({
      caseId: existingCase.id,
      receiptNumber: existingCase.receiptNumber,
      formType: existingCase.formType,
      eventType: 'CHECK_FAILED',
      priority: 'high',
      title: `Case ${existingCase.receiptNumber}: CHECK_FAILED`,
      message
    });

    return { caseId, changed: false, failed: true };
  }
}

export async function runDailyCheck() {
  const activeCases = await prisma.case.findMany({ where: { isActive: true } });
  const results = [];
  for (const c of activeCases) {
    results.push(await checkSingleCase(c.id));
  }

  await createNotification({
    receiptNumber: 'SYSTEM',
    formType: 'Unknown',
    eventType: 'SYSTEM_EVENT',
    priority: 'low',
    title: 'Daily batch check completed',
    message: `Processed ${results.length} active cases.`
  });

  return {
    total: results.length,
    changed: results.filter((r) => r.changed).length,
    failed: results.filter((r) => r.failed).length
  };
}
