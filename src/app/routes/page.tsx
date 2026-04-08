import { getAllRoutes } from "@/lib/queries";
import "@/lib/seed";

export default function RoutesPage() {
  const routes = getAllRoutes();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Cross-Agent Routes</h1>
      <p className="text-zinc-500 text-sm">
        These define how outputs from one agent trigger work in another. Zeus uses these to route signal across the system.
      </p>

      {routes.length === 0 ? (
        <p className="text-zinc-600 text-sm">No routes defined yet.</p>
      ) : (
        <div className="space-y-3">
          {routes.map((r) => (
            <div key={r.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${r.active ? "bg-emerald-900 text-emerald-300" : "bg-zinc-800 text-zinc-500"}`}>
                  {r.active ? "active" : "inactive"}
                </span>
                <span className="font-medium text-sm">{r.trigger_description}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <span className="bg-zinc-800 px-2 py-0.5 rounded text-xs">{r.source_agent_id}</span>
                <span>→</span>
                <span className="bg-zinc-800 px-2 py-0.5 rounded text-xs">{r.target_agent_id}</span>
              </div>
              <p className="text-zinc-500 text-sm mt-2">{r.action}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
