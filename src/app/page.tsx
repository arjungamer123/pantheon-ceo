import { getAllAgents, getAllInitiatives, getAllDecisions, getRecentActivity } from "@/lib/queries";
import "@/lib/seed";
import Link from "next/link";

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    active: "bg-emerald-900 text-emerald-300",
    planned: "bg-zinc-800 text-zinc-400",
    in_progress: "bg-blue-900 text-blue-300",
    completed: "bg-emerald-900 text-emerald-300",
    proposed: "bg-amber-900 text-amber-300",
    approved: "bg-emerald-900 text-emerald-300",
    rejected: "bg-red-900 text-red-300",
    paused: "bg-zinc-800 text-zinc-400",
    todo: "bg-zinc-800 text-zinc-400",
    done: "bg-emerald-900 text-emerald-300",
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

export default function Dashboard() {
  const agents = getAllAgents();
  const initiatives = getAllInitiatives();
  const decisions = getAllDecisions();
  const activity = getRecentActivity(8);
  const pendingApprovals = decisions.filter((d) => d.requires_approval && d.status === "proposed");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">⚡ CEO Dashboard</h1>
        <p className="text-zinc-500 text-sm mt-1">Pantheon control plane — Zeus operating surface</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard label="Agents" value={agents.length} sub={`${agents.filter((a) => a.status === "active").length} active`} />
        <SummaryCard label="Initiatives" value={initiatives.length} sub={`${initiatives.filter((i) => i.status === "in_progress").length} in progress`} />
        <SummaryCard label="Decisions" value={decisions.length} sub={`${pendingApprovals.length} pending approval`} />
        <SummaryCard label="Activity" value={activity.length} sub="recent entries" />
      </div>

      {/* Pending approvals */}
      {pendingApprovals.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-3 text-amber-400">⏳ Pending Approvals</h2>
          <div className="space-y-2">
            {pendingApprovals.map((d) => (
              <div key={d.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <StatusBadge status={d.status} />
                  <span className="font-medium">{d.title}</span>
                </div>
                {d.rationale && <p className="text-zinc-500 text-sm mt-1">{d.rationale}</p>}
                <p className="text-zinc-600 text-xs mt-2">Proposed by {d.decided_by} · <Link href="/decisions" className="text-blue-400 hover:underline">Review →</Link></p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Agents overview */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Agents</h2>
          <Link href="/agents" className="text-sm text-blue-400 hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {agents.map((a) => (
            <Link key={a.id} href={`/agents/${a.id}`} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium">{a.name}</span>
                <StatusBadge status={a.status} />
              </div>
              <p className="text-zinc-500 text-sm">{a.role}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Initiatives */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Initiatives</h2>
          <Link href="/initiatives" className="text-sm text-blue-400 hover:underline">View all →</Link>
        </div>
        <div className="space-y-2">
          {initiatives.map((i) => (
            <div key={i.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <StatusBadge status={i.status} />
                <PriorityBadge priority={i.priority} />
                <span className="font-medium">{i.title}</span>
              </div>
              {i.description && <p className="text-zinc-500 text-sm mt-1">{i.description}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <Link href="/activity" className="text-sm text-blue-400 hover:underline">View all →</Link>
        </div>
        {activity.length === 0 ? (
          <p className="text-zinc-600 text-sm">No activity yet.</p>
        ) : (
          <div className="space-y-1">
            {activity.map((a) => (
              <div key={a.id} className="text-sm flex gap-3">
                <span className="text-zinc-600 shrink-0">{a.created_at}</span>
                <span className="text-zinc-400">{a.agent_id}</span>
                <span>{a.action}</span>
                {a.detail && <span className="text-zinc-500">{a.detail}</span>}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function SummaryCard({ label, value, sub }: { label: string; value: number; sub: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
      <p className="text-zinc-500 text-xs uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      <p className="text-zinc-600 text-xs mt-1">{sub}</p>
    </div>
  );
}
