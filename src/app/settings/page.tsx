export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">System Settings</h1>
        <p className="mt-2 text-slate-400">
          Configure project preferences, notifications, and integration settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 max-w-4xl">
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold text-white">General Configuration</h2>
          <p className="text-sm text-slate-400 mt-1">Manage global platform attributes.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300">Project Name</label>
              <input
                type="text"
                readOnly
                defaultValue="Flyrank Production"
                className="mt-1 block w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2 text-sm text-slate-200 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300">Environment</label>
              <input
                type="text"
                readOnly
                defaultValue="Production (us-east-1)"
                className="mt-1 block w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2 text-sm text-slate-200 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold text-white">API Keys & Tokens</h2>
          <p className="text-sm text-slate-400 mt-1">Access control and external credentials.</p>
          <div className="mt-4">
            <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-sm">
              <span className="font-mono text-slate-400">fl_live_94817****************</span>
              <span className="text-xs px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
