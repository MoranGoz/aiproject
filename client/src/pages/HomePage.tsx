import { useHealth } from '../hooks/useHealth';

export function HomePage() {
  const { data, isPending, isError } = useHealth();

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Welcome 🏃</h1>
      <div className="rounded-lg border bg-white p-4 shadow-sm">
        <h2 className="mb-2 font-medium">System status</h2>
        {isPending && <p>Checking…</p>}
        {isError && <p className="text-red-600">API: unreachable</p>}
        {data && (
          <ul className="space-y-1">
            <li>
              API: <StatusBadge ok={data.status === 'ok'} />
            </li>
            <li>
              Database: <StatusBadge ok={data.db === 'up'} />
            </li>
          </ul>
        )}
      </div>
    </section>
  );
}

function StatusBadge({ ok }: { ok: boolean }) {
  return (
    <span
      className={`rounded px-2 py-0.5 text-sm font-medium ${
        ok ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
      }`}
    >
      {ok ? 'up' : 'down'}
    </span>
  );
}
