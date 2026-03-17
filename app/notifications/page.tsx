import Link from 'next/link';
import { Nav } from '@/components/nav';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { isCaseEventType, isNotificationPriority } from '@/lib/types/events';

export default async function NotificationsPage({
  searchParams
}: {
  searchParams: { q?: string; formType?: string; eventType?: string; priority?: string; read?: string; from?: string; to?: string };
}) {
  await requireUser();

  const q = searchParams.q?.trim() ?? '';
  const from = searchParams.from ? new Date(searchParams.from) : undefined;
  const to = searchParams.to ? new Date(searchParams.to) : undefined;

  const notifications = await prisma.notification.findMany({
    where: {
      ...(q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { message: { contains: q, mode: 'insensitive' } }] } : {}),
      ...(searchParams.formType ? { formType: searchParams.formType } : {}),
      ...(searchParams.eventType && isCaseEventType(searchParams.eventType) ? { eventType: searchParams.eventType } : {}),
      ...(searchParams.priority && isNotificationPriority(searchParams.priority) ? { priority: searchParams.priority } : {}),
      ...(searchParams.read === 'true' ? { isRead: true } : searchParams.read === 'false' ? { isRead: false } : {}),
      ...(from || to ? { createdAt: { ...(from ? { gte: from } : {}), ...(to ? { lte: to } : {}) } } : {})
    },
    orderBy: { createdAt: 'desc' },
    take: 200
  });

  return (
    <main className="mx-auto max-w-6xl p-4">
      <Nav />
      <h1 className="mb-4 text-2xl font-semibold">Notification Center</h1>
      <form className="mb-4 grid gap-2 rounded bg-white p-3 md:grid-cols-7">
        <input name="q" defaultValue={q} placeholder="Search" className="rounded border p-2" />
        <input name="formType" defaultValue={searchParams.formType} placeholder="Form type" className="rounded border p-2" />
        <input name="eventType" defaultValue={searchParams.eventType} placeholder="Event type" className="rounded border p-2" />
        <select name="priority" defaultValue={searchParams.priority} className="rounded border p-2"><option value="">Priority</option><option>high</option><option>medium</option><option>low</option></select>
        <select name="read" defaultValue={searchParams.read} className="rounded border p-2"><option value="">Read state</option><option value="false">Unread</option><option value="true">Read</option></select>
        <input name="from" type="date" defaultValue={searchParams.from} className="rounded border p-2" />
        <input name="to" type="date" defaultValue={searchParams.to} className="rounded border p-2" />
        <button className="rounded bg-slate-700 px-3 py-2 text-white md:col-span-7">Apply filters</button>
      </form>

      <form action="/api/notifications/mark-read" method="post">
        <div className="mb-3 flex gap-2">
          <button name="isRead" value="true" className="rounded bg-blue-600 px-3 py-2 text-white">Mark selected read</button>
          <button name="isRead" value="false" className="rounded bg-slate-600 px-3 py-2 text-white">Mark selected unread</button>
        </div>
        <div className="overflow-x-auto rounded bg-white">
          <table className="min-w-full text-sm">
            <thead><tr><th className="p-2">Sel</th><th className="p-2 text-left">Priority</th><th className="p-2 text-left">Event</th><th className="p-2 text-left">Title</th><th className="p-2 text-left">Case</th><th className="p-2">Read</th></tr></thead>
            <tbody>
              {notifications.map((n: { id: string; priority: string; eventType: string; title: string; message: string; caseId: string | null; receiptNumber: string; isRead: boolean }) => (
                <NotificationRow key={n.id} notification={n} />
              ))}
              {notifications.length === 0 && <tr><td colSpan={6} className="p-4">No notifications found.</td></tr>}
            </tbody>
          </table>
        </div>
      </form>
    </main>
  );
}

function NotificationRow({ notification }: { notification: { id: string; priority: string; eventType: string; title: string; message: string; caseId: string | null; receiptNumber: string; isRead: boolean } }) {
  return (
    <tr className="border-t">
      <td className="p-2"><input type="checkbox" name="ids" value={notification.id} /></td>
      <td className="p-2"><span className={`rounded px-2 py-1 text-xs ${notification.priority === 'high' ? 'bg-red-100 text-red-700' : notification.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>{notification.priority}</span></td>
      <td className="p-2">{notification.eventType}</td>
      <td className="p-2">{notification.title}<div className="text-xs text-slate-500">{notification.message}</div></td>
      <td className="p-2">{notification.caseId ? <Link href={`/cases/${notification.caseId}`} className="text-blue-600">{notification.receiptNumber}</Link> : notification.receiptNumber}</td>
      <td className="p-2 text-center">{notification.isRead ? 'Yes' : 'No'}</td>
    </tr>
  );
}
