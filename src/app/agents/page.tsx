import { getAllAgents } from "@/lib/queries";
import "@/lib/seed";
import Link from "next/link";
import { actionUpdateAgentStatus } from "@/app/actions";

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    active: "bg-emerald-900 text-emerald-300",
    planned: "bg-zinc-800 text-zinc-400",
    paused: "bg-amber-900 text-amber-300",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[status] || "bg-zinc-800 text-zinc-400"}`}>
      {status}
    </span>
  );
}

export default function AgentsPage() {
  const agents = getAllAgents();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Agents</h1>

      <div className="space-y-4">
        {agents.map((a) => (
          <div key={a.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <Link href={`/agents/${a.id}`} className="text-lg font-semibold hover:text-blue-400 transition-colors">
                {a.name}
              </Link>
              <StatusBadge status={a.status} />
              <span className="text-zinc-500 text-sm">{a.role}</span>
            </div>

            <p className="text-zinc-300 text-sm mb-4">{a.mission}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {a.scope && (
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Scope</p>
                  <p className="text-zinc-300">{a.scope}</p>
                </div>
              )}
              {a.owned_metrics && (
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Owned Metrics</p>
                  <p className="text-zinc-300">{a.owned_metrics}</p>
                </div>
              )}
              {a.inputs && (
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Inputs</p>
                  <p className="text-zinc-300">{a.inputs}</p>
                </div>
              )}
              {a.outputs && (
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Outputs</p>
                  <p className="text-zinc-300">{a.outputs}</p>
                </div>
              )}
              {a.heartbeat_cadence && (
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Heartbeat</p>
                  <p className="text-zinc-300">{a.heartbeat_cadence}</p>
                </div>
              )}
              {a.escalation_rules && (
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Escalation Rules</p>
                  <p className="text-zinc-300">{a.escalation_rules}</p>
                </div>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              {["active", "planned", "paused"].map((s) => (
                <form key={s} action={actionUpdateAgentStatus}>
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="status" value={s} />
                  <button
                    type="submit"
                    disabled={a.status === s}
                    className="px-3 py-1 text-xs rounded bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    {s}
                  </button>
                </form>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
