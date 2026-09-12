export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Analytics</h1>
        <p className="mt-2 text-slate-400">
          Detailed metrics, query analytics, and performance insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold text-white">Traffic Volume</h2>
          <p className="text-sm text-slate-400">Requests handled over the last 24 hours.</p>
          <div className="mt-6 h-48 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-center text-sm text-slate-500">
            [ Interactive Chart Placeholder ]
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold text-white">Latency Distribution</h2>
          <p className="text-sm text-slate-400">P95 and P99 latency breakdowns across regions.</p>
          <div className="mt-6 h-48 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-center text-sm text-slate-500">
            [ Latency Distribution Chart Placeholder ]
          </div>
        </div>
      </div>
    </div>
  );
}
