export default function LoginPage() {
  return (
    <main className="mx-auto mt-24 max-w-md rounded bg-white p-8 shadow">
      <h1 className="mb-4 text-2xl font-semibold">USCIS Tracker Login</h1>
      <form action="/api/auth/login" method="post" className="space-y-3">
        <input name="email" type="email" required className="w-full rounded border p-2" placeholder="Email" />
        <input name="password" type="password" required className="w-full rounded border p-2" placeholder="Password" />
        <button type="submit" className="w-full rounded bg-blue-600 p-2 text-white">Login</button>
      </form>
      <p className="mt-3 text-xs text-slate-500">Demo: admin@example.com / AdminPass123!</p>
    </main>
  );
}
