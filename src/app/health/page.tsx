type SystemMetrics = {
  status: string;
  uptime: number;
  timestamp: string;
  nodeVersion: string;
  memoryUsage: {
    rssMb: number;
    heapTotalMb: number;
    heapUsedMb: number;
  };
};

async function fetchSystemMetrics(): Promise<SystemMetrics> {
  // Simulate async system diagnostics / data fetch
  await new Promise((resolve) => setTimeout(resolve, 50));

  const mem = process.memoryUsage();
  return {
    status: "healthy",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
    memoryUsage: {
      rssMb: Math.round(mem.rss / (1024 * 1024)),
      heapTotalMb: Math.round(mem.heapTotal / (1024 * 1024)),
      heapUsedMb: Math.round(mem.heapUsed / (1024 * 1024)),
    },
  };
}

export default async function HealthPage() {
  const metrics = await fetchSystemMetrics();

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
          System Health
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
            {metrics.status}
          </span>
        </h1>
        <p className="mt-2 text-slate-400">
          Real-time async server component system metrics and telemetry data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-sm font-medium text-slate-400">Status</div>
          <div className="mt-2 flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-2xl font-bold text-white capitalize">{metrics.status}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">All services operational</p>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-sm font-medium text-slate-400">System Uptime</div>
          <div className="mt-2 text-2xl font-bold text-white font-mono">
            {formatUptime(metrics.uptime)}
          </div>
          <p className="mt-2 text-xs text-slate-500">Raw: {metrics.uptime} seconds</p>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-sm font-medium text-slate-400">Last Checked</div>
          <div className="mt-2 text-sm font-mono text-white truncate">
            {metrics.timestamp}
          </div>
          <p className="mt-2 text-xs text-slate-500">Server Time (ISO 8601)</p>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
        <h2 className="text-lg font-semibold text-white">Runtime Details</h2>
        <div className="mt-4 divide-y divide-slate-800 border-t border-slate-800 text-sm">
          <div className="py-3 flex justify-between">
            <span className="text-slate-400">Node Environment</span>
            <span className="font-mono text-slate-200">{metrics.nodeVersion}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-400">Memory RSS</span>
            <span className="font-mono text-slate-200">{metrics.memoryUsage.rssMb} MB</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-400">Heap Usage</span>
            <span className="font-mono text-slate-200">
              {metrics.memoryUsage.heapUsedMb} MB / {metrics.memoryUsage.heapTotalMb} MB
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
