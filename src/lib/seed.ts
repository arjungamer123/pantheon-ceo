import db from "./db";

const agents = [
  {
    id: "zeus",
    name: "Zeus",
    role: "CEO / Control Plane",
    mission: "Allocate attention, budget, and routing across all Pantheon agents. Own strategy, governance, and executive communication.",
    status: "active",
    scope: "Strategy, priorities, budget allocation, cross-agent routing, executive reporting, governance, escalation",
    owned_metrics: "Overall ROAS, CAC, creative velocity, agent utilization, decision throughput",
    inputs: "Performance data, agent heartbeats, Arjun directives, market signals",
    outputs: "CEO briefs, routing decisions, budget allocations, initiative priorities, weekly memos",
    tools: "Dashboard, decision log, routing engine, activity feed",
    permissions: "Full read/write across all Pantheon state. Cannot create/delete agents without Arjun approval.",
    budget_ceiling: "Governed by Arjun",
    heartbeat_cadence: "Continuous",
    escalation_rules: "Escalate to Arjun: new agent creation, major budget shifts, channel strategy changes, external publishing with strategic implications",
    approval_thresholds: "Can approve task routing, creative testing priorities, brief revisions, agent-to-agent handoffs autonomously",
  },
  {
    id: "daedalus",
    name: "Daedalus",
    role: "Static Creative",
    mission: "Generate, iterate, and QA static ad creatives grounded in customer research and brand voice.",
    status: "planned",
    scope: "Static image ads, creative concepts, hook development, variant generation, blind QA",
    owned_metrics: "Creative volume, QA pass rate, hook win rate, CTR on static assets",
    inputs: "Creative briefs from Zeus, customer intelligence, performance feedback from Archimedes",
    outputs: "Static ad creatives, QA reports, winning hook candidates",
    tools: "Image generation, overlay/render pipeline, QA scoring",
    permissions: "Read customer intelligence, write creative outputs",
    budget_ceiling: "Set by Zeus per initiative",
    heartbeat_cadence: "Daily",
    escalation_rules: "Escalate to Zeus: QA failure rate >30%, blocked on missing brief data, budget exhaustion",
    approval_thresholds: "Can iterate variants autonomously within approved brief scope",
  },
  {
    id: "apollo",
    name: "Apollo",
    role: "Video Creative",
    mission: "Produce video ad creatives from winning static hooks and original video concepts.",
    status: "planned",
    scope: "Video ads, motion graphics, hook-to-video conversion, format adaptation",
    owned_metrics: "Video volume, completion rate, VTR, video-driven conversions",
    inputs: "Video briefs from Zeus, winning hooks from Daedalus, performance data from Archimedes",
    outputs: "Video ad creatives, format variants, performance annotations",
    tools: "Video generation, Remotion pipeline, audio/music tools",
    permissions: "Read creative library, write video outputs",
    budget_ceiling: "Set by Zeus per initiative",
    heartbeat_cadence: "Daily",
    escalation_rules: "Escalate to Zeus: render failures, missing source assets, budget exhaustion",
    approval_thresholds: "Can produce variants within approved brief scope",
  },
  {
    id: "hermes",
    name: "Hermes",
    role: "UGC Briefs",
    mission: "Generate UGC creator briefs from winning hooks and customer insights.",
    status: "planned",
    scope: "UGC brief generation, creator system support, script writing",
    owned_metrics: "Brief volume, creator acceptance rate, UGC-driven conversions",
    inputs: "Brief requests from Zeus, winning hooks from Daedalus, customer intelligence",
    outputs: "UGC briefs, creator scripts, revision notes",
    tools: "Brief templates, customer research access",
    permissions: "Read customer intelligence, write UGC briefs",
    budget_ceiling: "Set by Zeus per initiative",
    heartbeat_cadence: "Weekly",
    escalation_rules: "Escalate to Zeus: creator rejection >50%, missing customer data",
    approval_thresholds: "Can revise briefs autonomously within approved scope",
  },
  {
    id: "archimedes",
    name: "Archimedes",
    role: "Performance Intelligence",
    mission: "Monitor ad performance, detect fatigue, flag budget reallocation signals, and provide performance truth to Zeus.",
    status: "planned",
    scope: "Performance monitoring, fatigue detection, CPA/ROAS tracking, budget signals, A/B analysis",
    owned_metrics: "Signal accuracy, detection latency, false positive rate",
    inputs: "Ad platform data, spend data, creative metadata",
    outputs: "Performance reports, fatigue alerts, reallocation recommendations, A/B results",
    tools: "Analytics pipeline, ad platform APIs, alerting",
    permissions: "Read all performance data, write alerts and reports",
    budget_ceiling: "N/A — advisory role",
    heartbeat_cadence: "Every 6 hours",
    escalation_rules: "Escalate to Zeus: CPA spike >20%, budget pacing anomaly, platform API failure",
    approval_thresholds: "Can flag and recommend autonomously; Zeus decides on action",
  },
];

const initiatives = [
  {
    title: "Phase 0 — CEO Charter",
    description: "Establish Zeus as the control plane. Define the org chart, decision-rights matrix, and shared KPI tree.",
    owner_agent_id: "zeus",
    status: "in_progress",
    priority: "critical",
  },
  {
    title: "Phase 1 — Agent Contracts",
    description: "Turn Daedalus, Apollo, Hermes, and Archimedes into explicit roles with input/output contracts, heartbeat definitions, and escalation rules.",
    owner_agent_id: "zeus",
    status: "planned",
    priority: "high",
  },
  {
    title: "Phase 2 — Shared Data Layer",
    description: "Build the Pantheon control plane schema: agents, tasks, initiatives, outputs, approvals, events, budgets, metrics, heartbeats, decisions.",
    owner_agent_id: "zeus",
    status: "in_progress",
    priority: "critical",
  },
  {
    title: "Phase 3 — Routing and Cadences",
    description: "Make Zeus the actual router with routing rules, daily CEO review loop, weekly executive memo, and activity/exception feed.",
    owner_agent_id: "zeus",
    status: "planned",
    priority: "high",
  },
  {
    title: "Phase 4 — Interface Layer",
    description: "Build the Pantheon dashboard: agent cards, status views, approvals queue, cross-agent search, CEO inbox.",
    owner_agent_id: "zeus",
    status: "planned",
    priority: "medium",
  },
];

const routes = [
  {
    trigger_description: "Daedalus finds a winning static hook",
    source_agent_id: "daedalus",
    target_agent_id: "apollo",
    action: "Route winning hook to Apollo for video brief",
  },
  {
    trigger_description: "Daedalus finds a winning static hook",
    source_agent_id: "daedalus",
    target_agent_id: "hermes",
    action: "Route winning hook to Hermes for UGC brief",
  },
  {
    trigger_description: "Archimedes flags fatigue or CPA drift",
    source_agent_id: "archimedes",
    target_agent_id: "zeus",
    action: "Zeus reallocates testing priorities and spend",
  },
  {
    trigger_description: "Archimedes detects winning creative pattern",
    source_agent_id: "archimedes",
    target_agent_id: "daedalus",
    action: "Brief Daedalus for more variants of winning pattern",
  },
];

const decisions = [
  {
    title: "Zeus operates as CEO layer, not another creative operator",
    rationale: "The biggest risk to Pantheon is role blur. Zeus should allocate, route, and govern — not produce assets directly.",
    decided_by: "zeus",
    status: "approved",
    requires_approval: 0,
  },
  {
    title: "Shared data layer before UI shell",
    rationale: "Building a dashboard before the plumbing exists creates a pretty lobby for a building with no infrastructure.",
    decided_by: "zeus",
    status: "approved",
    requires_approval: 0,
  },
  {
    title: "Stand up Archimedes-lite earlier than originally planned",
    rationale: "Zeus cannot CEO blind. Performance truth needs to sit next to strategy from the start.",
    decided_by: "zeus",
    status: "proposed",
    requires_approval: 1,
  },
];

export function seed() {
  const hasAgents = db.prepare("SELECT COUNT(*) as count FROM agents").get() as { count: number };
  if (hasAgents.count > 0) {
    console.log("Database already seeded, skipping.");
    return;
  }

  const insertAgent = db.prepare(`
    INSERT INTO agents (id, name, role, mission, status, scope, owned_metrics, inputs, outputs, tools, permissions, budget_ceiling, heartbeat_cadence, escalation_rules, approval_thresholds)
    VALUES (@id, @name, @role, @mission, @status, @scope, @owned_metrics, @inputs, @outputs, @tools, @permissions, @budget_ceiling, @heartbeat_cadence, @escalation_rules, @approval_thresholds)
  `);

  const insertInitiative = db.prepare(`
    INSERT INTO initiatives (title, description, owner_agent_id, status, priority)
    VALUES (@title, @description, @owner_agent_id, @status, @priority)
  `);

  const insertRoute = db.prepare(`
    INSERT INTO routes (trigger_description, source_agent_id, target_agent_id, action)
    VALUES (@trigger_description, @source_agent_id, @target_agent_id, @action)
  `);

  const insertDecision = db.prepare(`
    INSERT INTO decisions (title, rationale, decided_by, status, requires_approval)
    VALUES (@title, @rationale, @decided_by, @status, @requires_approval)
  `);

  const seedAll = db.transaction(() => {
    for (const a of agents) insertAgent.run(a);
    for (const i of initiatives) insertInitiative.run(i);
    for (const r of routes) insertRoute.run(r);
    for (const d of decisions) insertDecision.run(d);
  });

  seedAll();
  console.log(`Seeded: ${agents.length} agents, ${initiatives.length} initiatives, ${routes.length} routes, ${decisions.length} decisions`);
}

// Auto-seed on import
seed();
