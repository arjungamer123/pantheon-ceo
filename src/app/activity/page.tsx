import { getRecentActivity } from "@/lib/queries";
import "@/lib/seed";

export default function ActivityPage() {
  const activity = getRecentActivity(100);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Activity Log</h1>

      {activity.length === 0 ? (
        <p className="text-zinc-600 text-sm">No activity yet. Actions taken through the dashboard will appear here.</p>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-wide">
                <th className="text-left px-4 py-3">Time</th>
                <th className="text-left px-4 py-3">Agent</th>
                <th className="text-left px-4 py-3">Action</th>
                <th className="text-left px-4 py-3">Detail</th>
              </tr>
            </thead>
            <tbody>
              {activity.map((a) => (
                <tr key={a.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                  <td className="px-4 py-2 text-zinc-600 text-xs whitespace-nowrap">{a.created_at}</td>
                  <td className="px-4 py-2">
                    <span className="bg-zinc-800 px-2 py-0.5 rounded text-xs">{a.agent_id}</span>
                  </td>
                  <td className="px-4 py-2 text-zinc-300">{a.action}</td>
                  <td className="px-4 py-2 text-zinc-500">{a.detail || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
