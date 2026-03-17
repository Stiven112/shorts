import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { createSession } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { loginSchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = loginSchema.safeParse({ email: formData.get('email'), password: formData.get('password') });
  if (!parsed.success) return NextResponse.redirect(new URL('/login', request.url));

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) return NextResponse.redirect(new URL('/login', request.url));

  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!valid) return NextResponse.redirect(new URL('/login', request.url));

  await createSession(user.id);
  return NextResponse.redirect(new URL('/dashboard', request.url));
}
