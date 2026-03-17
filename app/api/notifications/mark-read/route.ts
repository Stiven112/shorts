import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth/session';
import { markNotificationsRead } from '@/lib/services/notification-service';

export async function POST(request: Request) {
  await requireUser();
  const formData = await request.formData();
  const ids = formData.getAll('ids').map(String);
  const isRead = formData.get('isRead') === 'true';
  if (ids.length > 0) {
    await markNotificationsRead(ids, isRead);
  }
  return NextResponse.redirect(new URL('/notifications', request.url));
}
