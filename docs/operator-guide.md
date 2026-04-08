# Pantheon Operator Guide

How to use the CEO Control Plane effectively.

## Quick start

```bash
cd pantheon
npm install
npm run dev
# Open http://localhost:3000
```

The database seeds itself on first run. You'll see the dashboard immediately.

## Daily workflow

### 1. Check the dashboard

Open `/` (the CEO Dashboard). It shows:

- **Summary cards** — how many agents, initiatives, pending approvals, recent activity
- **Pending approvals** — decisions that need your sign-off (amber highlight)
- **Agent status** — which agents are active, planned, or paused
- **Initiatives** — what's in progress
- **Recent activity** — what changed since you last looked

Start here every session.

### 2. Review and act on pending approvals

Go to `/decisions` to see the full decision log.

- **Proposed** decisions with "requires approval" need your action
- Click **Approve** or **Reject** on each one
- Every action is logged in the activity trail

This is how Zeus proposes things and you govern. Zeus can decide some things alone (task routing, brief revisions). Others require your approval (new agents, budget shifts, strategy changes).

### 3. Manage agents

Go to `/agents` to see all agents with their full contracts.

Each agent card shows:
- Role, mission, scope
- Owned metrics
- Inputs and outputs
- Heartbeat cadence
- Escalation rules
- Approval thresholds

You can change agent status: **active**, **planned**, or **paused**.

Click an agent's name to see their full detail page with assigned tasks.

### 4. Track initiatives

Go to `/initiatives` to see all strategic initiatives.

You can:
- Change status: planned → in_progress → completed → paused
- Create new initiatives with a title, description, owner, and priority

### 5. Track tasks

Go to `/tasks` to see all work items.

You can:
- Change status: todo → in_progress → done → blocked
- Create new tasks assigned to specific agents, linked to initiatives

### 6. Review routing rules

Go to `/routes` to see cross-agent routing.

These define the loops:
- Daedalus winning hook → Apollo video brief
- Daedalus winning hook → Hermes UGC brief
- Archimedes fatigue signal → Zeus reallocation
- Archimedes winning pattern → Daedalus variant brief

Right now these are reference. Future versions will make routing executable.

### 7. Check activity

Go to `/activity` for the full audit trail.

Every status change, creation, and approval is logged with timestamp, agent, action, and detail.

## Decision rights

### Zeus can decide alone
- Task routing
- Creative testing priorities within budget
- Agent-to-agent handoffs
- Brief revisions
- Dashboard/reporting structure

### Arjun approval required
- Creating or deleting an agent
- Major budget shifts
- Channel strategy changes
- Material workflow changes
- External publishing with strategic implications

## What's next

This is the Phase 0–2 control plane. Future phases will add:

- **Phase 3**: Executable routing (Zeus actually dispatches work to agents)
- **Phase 4**: Live dashboard with real-time data from ad platforms
- **Phase 5**: Expansion agents (Argus, Socrates, Calliope, Echo, etc.)

## Tips

- **Start with decisions and initiatives.** The decision log is where governance lives. Use it.
- **Don't skip approvals.** If Zeus proposes something that requires your sign-off, review it.
- **Track everything as tasks.** If work is happening, it should be a task assigned to an agent.
- **Review activity regularly.** The audit trail shows what's actually happening vs. what was planned.
- **Keep agent contracts updated.** As roles evolve, update the contract in the agents table.

## API access

For programmatic access:

```bash
# Health check
curl http://localhost:3000/api/health

# Dashboard summary
curl http://localhost:3000/api/dashboard
```

Both return JSON. Useful for integrating with Zeus's automated monitoring.
