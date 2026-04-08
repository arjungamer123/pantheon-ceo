import db from "./db";

export interface Agent {
  id: string;
  name: string;
  role: string;
  mission: string;
  status: string;
  scope: string | null;
  owned_metrics: string | null;
  inputs: string | null;
  outputs: string | null;
  tools: string | null;
  permissions: string | null;
  budget_ceiling: string | null;
  heartbeat_cadence: string | null;
  escalation_rules: string | null;
  approval_thresholds: string | null;
  created_at: string;
  updated_at: string;
}

export interface Initiative {
  id: number;
  title: string;
  description: string | null;
  owner_agent_id: string | null;
  status: string;
  priority: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: number;
  initiative_id: number | null;
  assigned_agent_id: string | null;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Decision {
  id: number;
  title: string;
  rationale: string | null;
  decided_by: string;
  status: string;
  requires_approval: number;
  approved_by: string | null;
  approved_at: string | null;
  created_at: string;
}

export interface Route {
  id: number;
  trigger_description: string;
  source_agent_id: string | null;
  target_agent_id: string | null;
  action: string;
  active: number;
  created_at: string;
}

export interface ActivityEntry {
  id: number;
  agent_id: string | null;
  action: string;
  detail: string | null;
  created_at: string;
}

// Agents
export function getAllAgents(): Agent[] {
  return db.prepare("SELECT * FROM agents ORDER BY name").all() as Agent[];
}

export function getAgent(id: string): Agent | undefined {
  return db.prepare("SELECT * FROM agents WHERE id = ?").get(id) as Agent | undefined;
}

export function updateAgentStatus(id: string, status: string) {
  db.prepare("UPDATE agents SET status = ?, updated_at = datetime('now') WHERE id = ?").run(status, id);
}

// Initiatives
export function getAllInitiatives(): Initiative[] {
  return db.prepare("SELECT * FROM initiatives ORDER BY priority DESC, created_at DESC").all() as Initiative[];
}

export function updateInitiativeStatus(id: number, status: string) {
  db.prepare("UPDATE initiatives SET status = ?, updated_at = datetime('now') WHERE id = ?").run(status, id);
}

export function createInitiative(title: string, description: string, owner: string, priority: string): Initiative {
  const result = db.prepare(
    "INSERT INTO initiatives (title, description, owner_agent_id, priority) VALUES (?, ?, ?, ?)"
  ).run(title, description, owner, priority);
  return db.prepare("SELECT * FROM initiatives WHERE id = ?").get(result.lastInsertRowid) as Initiative;
}

// Tasks
export function getTasksByInitiative(initiativeId: number): Task[] {
  return db.prepare("SELECT * FROM tasks WHERE initiative_id = ? ORDER BY priority DESC, created_at DESC").all(initiativeId) as Task[];
}

export function getTasksByAgent(agentId: string): Task[] {
  return db.prepare("SELECT * FROM tasks WHERE assigned_agent_id = ? ORDER BY priority DESC, created_at DESC").all(agentId) as Task[];
}

export function getAllTasks(): Task[] {
  return db.prepare("SELECT * FROM tasks ORDER BY priority DESC, created_at DESC").all() as Task[];
}

export function createTask(
  title: string,
  description: string,
  initiativeId: number | null,
  assignedTo: string | null,
  priority: string
): Task {
  const result = db.prepare(
    "INSERT INTO tasks (title, description, initiative_id, assigned_agent_id, priority) VALUES (?, ?, ?, ?, ?)"
  ).run(title, description, initiativeId, assignedTo, priority);
  return db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid) as Task;
}

export function updateTaskStatus(id: number, status: string) {
  db.prepare("UPDATE tasks SET status = ?, updated_at = datetime('now') WHERE id = ?").run(status, id);
}

// Decisions
export function getAllDecisions(): Decision[] {
  return db.prepare("SELECT * FROM decisions ORDER BY created_at DESC").all() as Decision[];
}

export function createDecision(title: string, rationale: string, decidedBy: string, requiresApproval: boolean): Decision {
  const result = db.prepare(
    "INSERT INTO decisions (title, rationale, decided_by, requires_approval) VALUES (?, ?, ?, ?)"
  ).run(title, rationale, decidedBy, requiresApproval ? 1 : 0);
  return db.prepare("SELECT * FROM decisions WHERE id = ?").get(result.lastInsertRowid) as Decision;
}

export function approveDecision(id: number, approvedBy: string) {
  db.prepare(
    "UPDATE decisions SET status = 'approved', approved_by = ?, approved_at = datetime('now') WHERE id = ?"
  ).run(approvedBy, id);
}

export function rejectDecision(id: number, approvedBy: string) {
  db.prepare(
    "UPDATE decisions SET status = 'rejected', approved_by = ?, approved_at = datetime('now') WHERE id = ?"
  ).run(approvedBy, id);
}

// Routes
export function getAllRoutes(): Route[] {
  return db.prepare("SELECT * FROM routes ORDER BY created_at DESC").all() as Route[];
}

// Activity
export function logActivity(agentId: string, action: string, detail?: string) {
  db.prepare("INSERT INTO activity_log (agent_id, action, detail) VALUES (?, ?, ?)").run(agentId, action, detail || null);
}

export function getRecentActivity(limit: number = 50): ActivityEntry[] {
  return db.prepare("SELECT * FROM activity_log ORDER BY created_at DESC LIMIT ?").all(limit) as ActivityEntry[];
}

// Dashboard summary
export function getDashboardSummary() {
  const agents = db.prepare("SELECT status, COUNT(*) as count FROM agents GROUP BY status").all() as { status: string; count: number }[];
  const initiatives = db.prepare("SELECT status, COUNT(*) as count FROM initiatives GROUP BY status").all() as { status: string; count: number }[];
  const tasks = db.prepare("SELECT status, COUNT(*) as count FROM tasks GROUP BY status").all() as { status: string; count: number }[];
  const decisions = db.prepare("SELECT status, COUNT(*) as count FROM decisions GROUP BY status").all() as { status: string; count: number }[];
  const pendingApprovals = db.prepare("SELECT * FROM decisions WHERE requires_approval = 1 AND status = 'proposed'").all() as Decision[];
  const recentActivity = getRecentActivity(10);

  return { agents, initiatives, tasks, decisions, pendingApprovals, recentActivity };
}
