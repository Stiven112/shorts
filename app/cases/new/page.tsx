import { Nav } from '@/components/nav';
import { requireUser } from '@/lib/auth/session';

export default async function NewCasePage() {
  await requireUser();
  return (
    <main className="mx-auto max-w-2xl p-4">
      <Nav />
      <h1 className="mb-4 text-2xl font-semibold">Create Case</h1>
      <form action="/api/cases" method="post" className="space-y-3 rounded bg-white p-4">
        <input required name="receiptNumber" placeholder="MSC2490123456" className="w-full rounded border p-2" />
        <input required name="clientName" placeholder="Client Name" className="w-full rounded border p-2" />
        <input name="caseType" placeholder="Case Type" className="w-full rounded border p-2" />
        <textarea name="notes" placeholder="Notes" className="w-full rounded border p-2" />
        <input name="formType" placeholder="Form Type (optional override)" className="w-full rounded border p-2" />
        <input name="formCategory" placeholder="Form Category" className="w-full rounded border p-2" />
        <label className="flex items-center gap-2"><input type="checkbox" name="isActive" defaultChecked /> Active</label>
        <button className="rounded bg-blue-600 px-3 py-2 text-white">Create</button>
      </form>
    </main>
  );
}
