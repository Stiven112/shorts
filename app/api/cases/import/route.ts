import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth/session';
import { importCasesFromCsv } from '@/lib/csv/import';

export async function POST(request: Request) {
  const user = await requireUser();
  const formData = await request.formData();
  const file = formData.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'Missing file' }, { status: 400 });

  const text = await file.text();
  const result = await importCasesFromCsv(text, user.email, file.name);
  return NextResponse.json(result);
}
