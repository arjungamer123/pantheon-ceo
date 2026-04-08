import { getAllDecisions } from "@/lib/queries";
import "@/lib/seed";
import { actionCreateDecision, actionApproveDecision, actionRejectDecision } from "@/app/actions";

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    proposed: "bg-amber-900 text-amber-300",
    approved: "bg-emerald-900 text-emerald-300",
    rejected: "bg-red-900 text-red-300",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[status] || "bg-zinc-800 text-zinc-400"}`}>
      {status}
    </span>
  );
}

export default function DecisionsPage() {
  const decisions = getAllDecisions();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Decision Log</h1>

      <div className="space-y-3">
        {decisions.map((d) => (
          <div key={d.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status={d.status} />
              {d.requires_approval === 1 && (
                <span className="text-xs text-amber-500">requires approval</span>
              )}
              <span className="font-semibold">{d.title}</span>
            </div>
            {d.rationale && <p className="text-zinc-400 text-sm mb-3">{d.rationale}</p>}
            <div className="flex items-center gap-4 text-xs text-zinc-600">
              <span>By: {d.decided_by}</span>
              <span>{d.created_at}</span>
              {d.approved_by && <span>Reviewed by: {d.approved_by} at {d.approved_at}</span>}
            </div>
            {d.status === "proposed" && d.requires_approval === 1 && (
              <div className="flex gap-2 mt-3">
                <form action={actionApproveDecision}>
                  <input type="hidden" name="id" value={d.id} />
                  <input type="hidden" name="approved_by" value="arjun" />
                  <button type="submit" className="px-3 py-1 text-xs rounded bg-emerald-800 text-emerald-200 hover:bg-emerald-700 transition-colors">
                    Approve
                  </button>
                </form>
                <form action={actionRejectDecision}>
                  <input type="hidden" name="id" value={d.id} />
                  <input type="hidden" name="approved_by" value="arjun" />
                  <button type="submit" className="px-3 py-1 text-xs rounded bg-red-900 text-red-200 hover:bg-red-800 transition-colors">
                    Reject
                  </button>
                </form>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">New Decision</h2>
        <form action={actionCreateDecision} className="space-y-3">
          <input name="title" placeholder="Decision title" required className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" />
          <textarea name="rationale" placeholder="Rationale" className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" rows={2} />
          <div className="flex gap-3">
            <input name="decided_by" placeholder="Decided by" defaultValue="zeus" className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" />
            <label className="flex items-center gap-2 text-sm text-zinc-400">
              <input type="checkbox" name="requires_approval" value="1" className="rounded" />
              Requires Arjun approval
            </label>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-500 transition-colors">
              Propose
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
