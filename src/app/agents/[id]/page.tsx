import { getAgent, getTasksByAgent } from "@/lib/queries";
import "@/lib/seed";
import { notFound } from "next/navigation";
import { actionUpdateAgentStatus, actionUpdateTaskStatus } from "@/app/actions";

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    active: "bg-emerald-900 text-emerald-300",
    planned: "bg-zinc-800 text-zinc-400",
    paused: "bg-amber-900 text-amber-300",
    todo: "bg-zinc-800 text-zinc-400",
    in_progress: "bg-blue-900 text-blue-300",
    done: "bg-emerald-900 text-emerald-300",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[status] || "bg-zinc-800 text-zinc-400"}`}>
      {status}
    </span>
  );
}

export default async function AgentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const agent = getAgent(id);
  if (!agent) return notFound();

  const tasks = getTasksByAgent(id);

  const fields = [
    { label: "Role", value: agent.role },
    { label: "Mission", value: agent.mission },
    { label: "Scope", value: agent.scope },
    { label: "Owned Metrics", value: agent.owned_metrics },
    { label: "Inputs", value: agent.inputs },
    { label: "Outputs", value: agent.outputs },
    { label: "Tools", value: agent.tools },
    { label: "Permissions", value: agent.permissions },
    { label: "Budget Ceiling", value: agent.budget_ceiling },
    { label: "Heartbeat Cadence", value: agent.heartbeat_cadence },
    { label: "Escalation Rules", value: agent.escalation_rules },
    { label: "Approval Thresholds", value: agent.approval_thresholds },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">{agent.name}</h1>
          <StatusBadge status={agent.status} />
        </div>
        <p className="text-zinc-500 text-sm mt-1">{agent.role}</p>
      </div>

      <div className="flex gap-2">
        {["active", "planned", "paused"].map((s) => (
          <form key={s} action={actionUpdateAgentStatus}>
            <input type="hidden" name="id" value={agent.id} />
            <input type="hidden" name="status" value={s} />
            <button
              type="submit"
              disabled={agent.status === s}
              className="px-3 py-1 text-xs rounded bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Set {s}
            </button>
          </form>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold">Contract</h2>
        {fields.map(
          (f) =>
            f.value && (
              <div key={f.label}>
                <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">{f.label}</p>
                <p className="text-zinc-300 text-sm">{f.value}</p>
              </div>
            )
        )}
      </div>

      {tasks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Assigned Tasks</h2>
          <div className="space-y-2">
            {tasks.map((t) => (
              <div key={t.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={t.status} />
                    <span className="font-medium text-sm">{t.title}</span>
                  </div>
                  {t.description && <p className="text-zinc-500 text-xs mt-1">{t.description}</p>}
                </div>
                <div className="flex gap-1">
                  {["todo", "in_progress", "done"].map((s) => (
                    <form key={s} action={actionUpdateTaskStatus}>
                      <input type="hidden" name="id" value={t.id} />
                      <input type="hidden" name="status" value={s} />
                      <button
                        type="submit"
                        disabled={t.status === s}
                        className="px-2 py-0.5 text-xs rounded bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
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
      )}
    </div>
  );
}
