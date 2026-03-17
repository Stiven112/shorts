import { Nav } from '@/components/nav';
import { requireUser } from '@/lib/auth/session';

export default async function ImportPage() {
  await requireUser();
  return (
    <main className="mx-auto max-w-2xl p-4">
      <Nav />
      <h1 className="mb-4 text-2xl font-semibold">Import Cases CSV</h1>
      <form action="/api/cases/import" method="post" encType="multipart/form-data" className="space-y-3 rounded bg-white p-4">
        <input type="file" name="file" accept=".csv" required />
        <button className="rounded bg-blue-600 px-3 py-2 text-white">Upload CSV</button>
      </form>
    </main>
  );
}
