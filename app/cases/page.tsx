import Link from 'next/link';
import { Nav } from '@/components/nav';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';

export default async function CasesPage({ searchParams }: { searchParams: { q?: string; active?: string } }) {
  await requireUser();
  const q = searchParams.q?.trim();
  const activeFilter = searchParams.active;

  const cases = await prisma.case.findMany({
    where: {
      ...(q
        ? { OR: [{ receiptNumber: { contains: q, mode: 'insensitive' } }, { clientName: { contains: q, mode: 'insensitive' } }] }
        : {}),
      ...(activeFilter === 'true' ? { isActive: true } : activeFilter === 'false' ? { isActive: false } : {})
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <main className="mx-auto max-w-6xl p-4">
      <Nav />
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Cases</h1>
        <Link href="/cases/new" className="rounded bg-blue-600 px-3 py-2 text-white">New Case</Link>
      </div>
      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={q} placeholder="Search..." className="rounded border p-2" />
        <select name="active" defaultValue={activeFilter} className="rounded border p-2">
          <option value="">All</option>
          <option value="true">Active</option>
          <option value="false">Paused</option>
        </select>
        <button className="rounded bg-slate-700 px-3 py-2 text-white">Filter</button>
      </form>
      <div className="overflow-x-auto rounded bg-white">
        <table className="min-w-full text-sm">
          <thead><tr><th className="p-2 text-left">Receipt</th><th className="p-2 text-left">Client</th><th className="p-2">Active</th><th className="p-2 text-left">Status</th></tr></thead>
          <tbody>
            {cases.map((c: { id: string; receiptNumber: string; clientName: string; isActive: boolean; currentStatusText: string | null }) => (
              <tr key={c.id} className="border-t">
                <td className="p-2"><Link href={`/cases/${c.id}`} className="text-blue-600">{c.receiptNumber}</Link></td>
                <td className="p-2">{c.clientName}</td>
                <td className="p-2 text-center">{c.isActive ? 'Yes' : 'No'}</td>
                <td className="p-2">{c.currentStatusText ?? 'Unknown'}</td>
              </tr>
            ))}
            {cases.length === 0 && <tr><td colSpan={4} className="p-4">No cases found.</td></tr>}
          </tbody>
        </table>
      </div>
    </main>
  );
}
