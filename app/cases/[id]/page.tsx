import { Nav } from '@/components/nav';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';

export default async function CaseDetailPage({ params }: { params: { id: string } }) {
  await requireUser();
  const trackedCase = await prisma.case.findUnique({
    where: { id: params.id },
    include: { statusHistory: { orderBy: { checkedAt: 'desc' } }, notifications: { orderBy: { createdAt: 'desc' }, take: 10 } }
  });

  if (!trackedCase) return <main className="p-4">Case not found.</main>;

  return (
    <main className="mx-auto max-w-5xl p-4">
      <Nav />
      <h1 className="mb-2 text-2xl font-semibold">{trackedCase.receiptNumber}</h1>
      <p className="mb-4">{trackedCase.clientName} • {trackedCase.caseType ?? 'N/A'} • Form: {trackedCase.formType}</p>
      <div className="mb-6 grid gap-3 rounded bg-white p-4 md:grid-cols-2">
        <p><strong>Current status:</strong> {trackedCase.currentStatusText ?? 'Unknown'}</p>
        <p><strong>Last checked:</strong> {trackedCase.lastCheckedAt?.toISOString() ?? 'Never'}</p>
        <p><strong>Last changed:</strong> {trackedCase.lastChangedAt?.toISOString() ?? 'Never'}</p>
        <p><strong>Error:</strong> {trackedCase.lastCheckError ?? 'None'}</p>
      </div>

      <form action={`/api/cases?id=${trackedCase.id}`} method="post" className="mb-4 flex gap-2 rounded bg-white p-4">
        <input type="hidden" name="_method" value="patch" />
        <input name="clientName" defaultValue={trackedCase.clientName} className="rounded border p-2" />
        <input name="caseType" defaultValue={trackedCase.caseType ?? ''} className="rounded border p-2" />
        <input name="notes" defaultValue={trackedCase.notes ?? ''} className="rounded border p-2" />
        <input name="formType" defaultValue={trackedCase.formType} className="rounded border p-2" placeholder="Form Type" />
        <input name="formCategory" defaultValue={trackedCase.formCategory ?? ''} className="rounded border p-2" placeholder="Form Category" />
        <label className="flex items-center gap-1"><input name="isActive" type="checkbox" defaultChecked={trackedCase.isActive} /> Active</label>
        <button className="rounded bg-slate-700 px-3 py-2 text-white">Save</button>
      </form>

      <form action={`/api/check/${trackedCase.id}`} method="post" className="mb-6">
        <button className="rounded bg-blue-600 px-3 py-2 text-white">Run Manual Check</button>
      </form>

      <h2 className="mb-2 text-lg font-medium">Status History</h2>
      <div className="overflow-x-auto rounded bg-white">
        <table className="min-w-full text-sm"><thead><tr><th className="p-2 text-left">Checked At</th><th className="p-2 text-left">Status</th><th className="p-2">Success</th></tr></thead>
          <tbody>
            {trackedCase.statusHistory.map((h: { id: string; checkedAt: Date; statusText: string; checkSucceeded: boolean }) => <tr key={h.id} className="border-t"><td className="p-2">{h.checkedAt.toISOString()}</td><td className="p-2">{h.statusText}</td><td className="p-2 text-center">{h.checkSucceeded ? 'Yes' : 'No'}</td></tr>)}
          </tbody>
        </table>
      </div>
    </main>
  );
}
