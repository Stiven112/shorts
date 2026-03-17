import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/session';
import { runDailyCheck } from '@/lib/services/tracking-service';

export async function POST() {
  await requireAdmin();
  const result = await runDailyCheck();
  return NextResponse.json(result);
}
