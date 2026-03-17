import { cookies } from 'next/headers';
import { prisma } from '@/lib/db/prisma';

const SESSION_COOKIE = 'uscis_session_user';

export async function createSession(userId: string) {
  cookies().set(SESSION_COOKIE, userId, { httpOnly: true, sameSite: 'lax', secure: false, path: '/' });
}

export function clearSession() {
  cookies().delete(SESSION_COOKIE);
}

export async function requireUser() {
  const userId = cookies().get(SESSION_COOKIE)?.value;
  if (!userId) throw new Error('Unauthorized');
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('Unauthorized');
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== 'ADMIN') throw new Error('Forbidden');
  return user;
}
