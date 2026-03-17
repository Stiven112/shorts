import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth/session';
import { checkSingleCase } from '@/lib/services/tracking-service';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  await requireUser();
  const result = await checkSingleCase(params.id);
  if (request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json(result);
  }
  return NextResponse.redirect(new URL(`/cases/${params.id}`, request.url));
}
