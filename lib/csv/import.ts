import { parse } from 'csv-parse/sync';
import { prisma } from '@/lib/db/prisma';
import { caseSchema } from '@/lib/validation/schemas';

export async function importCasesFromCsv(content: string, uploadedBy: string, filename: string) {
  const rows = parse(content, { columns: true, skip_empty_lines: true }) as Record<string, string>[];
  const job = await prisma.importJob.create({ data: { filename, uploadedBy, totalRows: rows.length } });

  let successRows = 0;
  let failedRows = 0;
  let duplicateRows = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const parsed = caseSchema.safeParse({
      receiptNumber: row.receiptNumber,
      clientName: row.clientName ?? 'Unknown',
      caseType: row.caseType ?? '',
      notes: row.notes ?? '',
      formType: row.formType ?? 'Unknown',
      formCategory: row.formCategory ?? '',
      isActive: true
    });

    if (!parsed.success) {
      failedRows++;
      await prisma.importRowResult.create({
        data: { importJobId: job.id, rowNumber: i + 1, state: 'FAILED', message: parsed.error.issues[0].message, payload: row }
      });
      continue;
    }

    const exists = await prisma.case.findUnique({ where: { receiptNumber: parsed.data.receiptNumber } });
    if (exists) {
      duplicateRows++;
      await prisma.importRowResult.create({
        data: {
          importJobId: job.id,
          rowNumber: i + 1,
          receiptNumber: parsed.data.receiptNumber,
          state: 'DUPLICATE',
          message: 'Receipt already exists',
          payload: row
        }
      });
      continue;
    }

    await prisma.case.create({ data: parsed.data });
    successRows++;
    await prisma.importRowResult.create({
      data: {
        importJobId: job.id,
        rowNumber: i + 1,
        receiptNumber: parsed.data.receiptNumber,
        state: 'SUCCESS',
        message: 'Imported',
        payload: row
      }
    });
  }

  return prisma.importJob.update({
    where: { id: job.id },
    data: { successRows, failedRows, duplicateRows },
    include: { rowResults: true }
  });
}
