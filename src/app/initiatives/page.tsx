import { getAllInitiatives, getAllAgents } from "@/lib/queries";
import "@/lib/seed";
import { actionUpdateInitiativeStatus, actionCreateInitiative } from "@/app/actions";

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    planned: "bg-zinc-800 text-zinc-400",
    in_progress: "bg-blue-900 text-blue-300",
    completed: "bg-emerald-900 text-emerald-300",
    paused: "bg-amber-900 text-amber-300",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[status] || "bg-zinc-800 text-zinc-400"}`}>
      {status}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    critical: "text-red-400",
    high: "text-amber-400",
    medium: "text-zinc-400",
    low: "text-zinc-600",
  };
  return <span className={`text-xs font-medium ${colors[priority] || "text-zinc-500"}`}>{priority}</span>;
}

export default function InitiativesPage() {
  const initiatives = getAllInitiatives();
  const agents = getAllAgents();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Initiatives</h1>

      <div className="space-y-3">
        {initiatives.map((i) => (
          <div key={i.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status={i.status} />
              <PriorityBadge priority={i.priority} />
              <span className="font-semibold">{i.title}</span>
            </div>
            {i.description && <p className="text-zinc-400 text-sm mb-3">{i.description}</p>}
            <div className="flex items-center gap-3">
              <span className="text-zinc-600 text-xs">Owner: {i.owner_agent_id || "unassigned"}</span>
              <div className="flex gap-1">
                {["planned", "in_progress", "completed", "paused"].map((s) => (
                  <form key={s} action={actionUpdateInitiativeStatus}>
                    <input type="hidden" name="id" value={i.id} />
                    <input type="hidden" name="status" value={s} />
                    <button
                      type="submit"
                      disabled={i.status === s}
                      className="px-2 py-0.5 text-xs rounded bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      {s}
                    </button>
                  </form>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">New Initiative</h2>
        <form action={actionCreateInitiative} className="space-y-3">
          <input name="title" placeholder="Title" required className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" />
          <textarea name="description" placeholder="Description" className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" rows={2} />
          <div className="flex gap-3">
            <select name="owner" className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm">
              {agents.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
            <select name="priority" className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm">
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium" selected>Medium</option>
              <option value="low">Low</option>
            </select>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-500 transition-colors">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
