import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { caseSchema } from '@/lib/validation/schemas';

export async function GET() {
  await requireUser();
  const cases = await prisma.case.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(cases);
}

export async function POST(request: Request) {
  await requireUser();
  const url = new URL(request.url);
  const formData = await request.formData();

  if (formData.get('_method') === 'patch') {
    const id = url.searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    const updated = await prisma.case.update({
      where: { id },
      data: {
        clientName: String(formData.get('clientName') ?? ''),
        caseType: String(formData.get('caseType') ?? ''),
        notes: String(formData.get('notes') ?? ''),
        formType: String(formData.get('formType') ?? 'Unknown') || 'Unknown',
        formCategory: String(formData.get('formCategory') ?? ''),
        isActive: formData.get('isActive') === 'on'
      }
    });
    return NextResponse.redirect(new URL(`/cases/${updated.id}`, request.url));
  }

  const parsed = caseSchema.safeParse({
    receiptNumber: formData.get('receiptNumber'),
    clientName: formData.get('clientName'),
    caseType: formData.get('caseType') ?? '',
    notes: formData.get('notes') ?? '',
    formType: formData.get('formType') ?? 'Unknown',
    formCategory: formData.get('formCategory') ?? '',
    isActive: formData.get('isActive') === 'on'
  });

  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  try {
    const created = await prisma.case.create({ data: parsed.data });
    if (request.headers.get('content-type')?.includes('application/json')) return NextResponse.json(created, { status: 201 });
    return NextResponse.redirect(new URL(`/cases/${created.id}`, request.url));
  } catch {
    return NextResponse.json({ error: 'Duplicate receipt number' }, { status: 409 });
  }
}
