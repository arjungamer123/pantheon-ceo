# Pantheon — CEO Control Plane

Zeus's operating surface for the multi-agent marketing platform.

## What is this?

Pantheon is the shared control plane for Rosebud's multi-agent marketing system. Instead of running agents as disconnected tools, Pantheon provides:

- **Agent contracts** — explicit roles, scopes, inputs, outputs, metrics, escalation rules
- **Initiatives and tasks** — structured work tracked across agents
- **Decision log** — every strategic decision with rationale, approval gates, and audit trail
- **Cross-agent routing** — rules for how one agent's output triggers another's work
- **Activity log** — system-wide audit trail of all actions
- **CEO dashboard** — Zeus's operating surface for prioritization, governance, and reporting

## Architecture

- **Next.js 16** (App Router, React Server Components, Server Actions)
- **SQLite** via better-sqlite3 (file-based, zero-config)
- **Tailwind CSS v4** for styling
- No external API dependencies. Runs entirely locally.

## Getting started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

The database auto-initializes with seed data on first run:
- 5 agents (Zeus, Daedalus, Apollo, Hermes, Archimedes)
- 5 initiatives (Phase 0–4)
- 4 cross-agent routing rules
- 3 foundational decisions

## Pages

| Page | What it does |
|------|-------------|
| `/` | CEO Dashboard — summary cards, pending approvals, agent overview, initiatives, recent activity |
| `/agents` | All agents with contracts, status controls |
| `/agents/[id]` | Individual agent detail with full contract and assigned tasks |
| `/initiatives` | Initiatives list with status controls and create form |
| `/tasks` | Tasks list with status controls and create form |
| `/decisions` | Decision log with approve/reject controls and create form |
| `/routes` | Cross-agent routing rules |
| `/activity` | Full activity audit trail |

## API

| Endpoint | Method | What it returns |
|----------|--------|----------------|
| `/api/health` | GET | System health check with agent count |
| `/api/dashboard` | GET | Full dashboard summary as JSON |

## Database

SQLite database stored at `data/pantheon.db`. Auto-created on first run. Schema:

- `agents` — agent contracts and status
- `initiatives` — strategic initiatives
- `tasks` — work items assigned to agents
- `decisions` — decision log with approval workflow
- `routes` — cross-agent routing rules
- `activity_log` — system-wide audit trail
- `heartbeats` — agent health signals

## Philosophy

Start with the control plane, not with more creative production. Zeus should be the allocator of attention, budget, and routing — not another operator making assets.

See `docs/operator-guide.md` for how to use Pantheon effectively.
