import { Nav } from '@/components/nav';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';

type CaseFormTypeSummary = { formType: string; _count: { _all: number } };

export default async function DashboardPage() {
  await requireUser();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    activeCases,
    changedToday,
    failedChecks,
    unreadNotifications,
    approvalsToday,
    rfeRecent,
    recentChanges,
    casesByFormType
  ] = await Promise.all([
    prisma.case.count({ where: { isActive: true } }),
    prisma.case.count({ where: { lastChangedAt: { gte: today } } }),
    prisma.case.count({ where: { lastCheckError: { not: null } } }),
    prisma.notification.count({ where: { isRead: false } }),
    prisma.notification.count({ where: { eventType: 'CASE_APPROVED', createdAt: { gte: today } } }),
    prisma.notification.count({ where: { eventType: 'RFE_SENT', createdAt: { gte: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7) } } }),
    prisma.case.findMany({ where: { lastChangedAt: { not: null } }, orderBy: { lastChangedAt: 'desc' }, take: 10 }),
    prisma.case.groupBy({ by: ['formType'], _count: { _all: true }, orderBy: { _count: { formType: 'desc' } } })
  ]);

  return (
    <main className="mx-auto max-w-6xl p-4">
      <Nav />
      <h1 className="mb-4 text-2xl font-semibold">Dashboard</h1>
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Stat label="Total Active Cases" value={activeCases} />
        <Stat label="Cases Changed Today" value={changedToday} />
        <Stat label="Failed Checks" value={failedChecks} />
        <Stat label="Notifications Unread" value={unreadNotifications} />
        <Stat label="Approvals Today" value={approvalsToday} />
        <Stat label="RFEs Recent (7d)" value={rfeRecent} />
      </div>

      <h2 className="mb-2 text-lg font-medium">Cases by Form Type</h2>
      <div className="mb-6 rounded bg-white p-4">
        <div className="space-y-2">
          {(casesByFormType as CaseFormTypeSummary[]).map((row) => (
            <div key={row.formType} className="flex items-center gap-2">
              <div className="w-24 text-sm">{row.formType}</div>
              <div className="h-3 flex-1 rounded bg-slate-200">
                <div className="h-3 rounded bg-blue-500" style={{ width: `${Math.min(100, row._count._all * 10)}%` }} />
              </div>
              <div className="w-10 text-right text-sm">{row._count._all}</div>
            </div>
          ))}
          {casesByFormType.length === 0 && <p className="text-sm">No case distribution yet.</p>}
        </div>
      </div>

      <h2 className="mb-2 text-lg font-medium">Recently Changed Cases</h2>
      <div className="overflow-x-auto rounded bg-white">
        <table className="min-w-full text-sm">
          <thead><tr><th className="p-2 text-left">Receipt</th><th className="p-2 text-left">Form</th><th className="p-2 text-left">Status</th></tr></thead>
          <tbody>
            {recentChanges.map((c: { id: string; receiptNumber: string; formType: string; currentStatusText: string | null }) => <tr key={c.id} className="border-t"><td className="p-2">{c.receiptNumber}</td><td className="p-2">{c.formType}</td><td className="p-2">{c.currentStatusText ?? 'N/A'}</td></tr>)}
            {recentChanges.length === 0 && <tr><td className="p-4" colSpan={3}>No changes yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <div className="rounded bg-white p-4 shadow"><p className="text-xs text-slate-500">{label}</p><p className="text-2xl font-semibold">{value}</p></div>;
}
