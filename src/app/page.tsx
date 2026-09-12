export default function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard Overview</h1>
        <p className="mt-2 text-slate-400">
          Welcome back to Flyrank. Here is a high-level view of your system performance and activities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-colors">
          <div className="text-sm font-medium text-slate-400">Total Requests</div>
          <div className="mt-2 text-3xl font-bold text-white">1,248,590</div>
          <div className="mt-2 text-xs text-emerald-400 flex items-center">
            ↑ 12.5% from last week
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-colors">
          <div className="text-sm font-medium text-slate-400">Active Users</div>
          <div className="mt-2 text-3xl font-bold text-white">42,890</div>
          <div className="mt-2 text-xs text-emerald-400 flex items-center">
            ↑ 8.1% from last week
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-colors">
          <div className="text-sm font-medium text-slate-400">Avg. Response Time</div>
          <div className="mt-2 text-3xl font-bold text-white">142 ms</div>
          <div className="mt-2 text-xs text-emerald-400 flex items-center">
            ↓ 4.2ms latency optimization
          </div>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
        <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
        <p className="mt-1 text-sm text-slate-400">System operations and background jobs status.</p>
        <div className="mt-6 space-y-4">
          {[
            { title: "Database Indexing Completed", time: "5 mins ago", status: "Success" },
            { title: "Search Engine Crawl Synced", time: "22 mins ago", status: "Success" },
            { title: "Automated Backup Scheduled", time: "1 hour ago", status: "Completed" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div>
                <p className="text-sm font-medium text-slate-200">{item.title}</p>
                <p className="text-xs text-slate-500">{item.time}</p>
              </div>
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}