import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';

export async function Nav() {
  const unread = await prisma.notification.count({ where: { isRead: false } });

  return (
    <nav className="mb-6 flex flex-wrap items-center gap-4 border-b bg-white p-4 text-sm">
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/cases">Cases</Link>
      <Link href="/cases/import">Import CSV</Link>
      <Link href="/notifications" className="relative">
        🔔 Notifications
        {unread > 0 && <span className="ml-1 rounded-full bg-red-600 px-2 py-0.5 text-xs text-white">{unread}</span>}
      </Link>
      <Link href="/settings">Settings</Link>
      <form action="/api/auth/logout" method="post" className="ml-auto">
        <button className="text-red-600" type="submit">Logout</button>
      </form>
    </nav>
  );
}
