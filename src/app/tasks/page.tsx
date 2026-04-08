import { getAllTasks, getAllAgents, getAllInitiatives } from "@/lib/queries";
import "@/lib/seed";
import { actionUpdateTaskStatus, actionCreateTask } from "@/app/actions";

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    todo: "bg-zinc-800 text-zinc-400",
    in_progress: "bg-blue-900 text-blue-300",
    done: "bg-emerald-900 text-emerald-300",
    blocked: "bg-red-900 text-red-300",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[status] || "bg-zinc-800 text-zinc-400"}`}>
      {status}
    </span>
  );
}

export default function TasksPage() {
  const tasks = getAllTasks();
  const agents = getAllAgents();
  const initiatives = getAllInitiatives();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>

      {tasks.length === 0 ? (
        <p className="text-zinc-600 text-sm">No tasks yet. Create one below.</p>
      ) : (
        <div className="space-y-2">
          {tasks.map((t) => (
            <div key={t.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={t.status} />
                    <span className="font-medium text-sm">{t.title}</span>
                  </div>
                  {t.description && <p className="text-zinc-500 text-xs">{t.description}</p>}
                  <p className="text-zinc-600 text-xs mt-1">
                    Agent: {t.assigned_agent_id || "unassigned"}
                    {t.initiative_id && ` · Initiative #${t.initiative_id}`}
                  </p>
                </div>
                <div className="flex gap-1">
                  {["todo", "in_progress", "done", "blocked"].map((s) => (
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
            </div>
          ))}
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">New Task</h2>
        <form action={actionCreateTask} className="space-y-3">
          <input name="title" placeholder="Title" required className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" />
          <textarea name="description" placeholder="Description" className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm" rows={2} />
          <div className="flex gap-3 flex-wrap">
            <select name="initiative_id" className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm">
              <option value="">No initiative</option>
              {initiatives.map((i) => (
                <option key={i.id} value={i.id}>{i.title}</option>
              ))}
            </select>
            <select name="assigned_to" className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm">
              <option value="">Unassigned</option>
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
