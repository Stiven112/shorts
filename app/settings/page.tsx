import { Nav } from '@/components/nav';
import { requireAdmin } from '@/lib/auth/session';

export default async function SettingsPage() {
  await requireAdmin();
  return (
    <main className="mx-auto max-w-3xl p-4">
      <Nav />
      <h1 className="mb-4 text-2xl font-semibold">Admin Settings</h1>
      <div className="rounded bg-white p-4">
        <p><strong>Case provider:</strong> {process.env.CASE_STATUS_PROVIDER ?? 'mock'}</p>
        <p><strong>USCIS API configured:</strong> {process.env.USCIS_API_KEY ? 'Yes' : 'No'}</p>
        <p><strong>Mail mode:</strong> console</p>
        <p><strong>Cron endpoint:</strong> POST /api/check/daily</p>
      </div>
    </main>
  );
}
