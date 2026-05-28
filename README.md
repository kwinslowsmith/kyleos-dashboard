# KyleOS Dashboard — Phase 1: Relational Intelligence System

A pedagogically-designed system for managing relational intelligence across a network of 27 agents and 52 people.

## Project Status

**Current Phase:** Setup & Scaffolding (May 28, 2026)

**What's Ready:**
- ✅ GitHub repository structure
- ✅ Express backend boilerplate
- ✅ React frontend scaffolding
- ✅ Prisma ORM setup
- ✅ Development environment configured

**What's Coming:**
- ⏳ Atlas: Database schema + API specs (expected May 28)
- ⏳ Theia: Wireframes + design system (expected May 28)
- 🔜 Backend implementation (once schema arrives)
- 🔜 React component development (once wireframes arrive)

## Phase 1 Scope

The dashboard tracks:
- **52-Person Directory** — Contact, role, team membership, availability
- **27-Agent Directory** — Specialists, expertise areas, current projects
- **Hierarchical Teams** — Up to 4 levels of team nesting
- **Projects** — Multi-team tagging, task tracking
- **Observations** — Notes with tags, searchable by person/project/team
- **Simple Tasks** — Who, what, when

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ (for local development)
- npm or yarn

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env
# Edit .env with your database URL

# 3. Set up database schema
npm run prisma:migrate

# 4. Start development server
npm run dev
```

The app will run on:
- **Backend:** http://localhost:3001
- **Frontend:** http://localhost:5173 (Vite default)

## File Structure

```
kyleos-dashboard/
├── server/                 # Express backend
│   ├── index.ts           # Main server file
│   └── (routes, services coming)
├── client/                # React frontend
│   └── src/
│       ├── components/    # React components (structure ready)
│       ├── hooks/         # Custom React hooks
│       ├── pages/         # Page components
│       └── styles/        # CSS styles
├── prisma/
│   └── schema.prisma      # Database schema (placeholder)
├── package.json           # Node dependencies
└── .env.example           # Environment variables template
```

## Waiting For

### From Atlas (Systems Architect)
- Prisma schema with all Phase 1 entities
- REST API endpoint specifications
- Database query optimization patterns
- Estimated delivery: **May 28**

### From Theia (Designer)
- Wireframes for all 12 dashboard sections
- Design system (colors, typography, spacing, components)
- Interaction flows and user journeys
- Estimated delivery: **May 28**

## Development Workflow

1. **Receive schema from Atlas** → Update `prisma/schema.prisma` → Run `npm run prisma:migrate`
2. **Receive wireframes from Theia** → Build React components in `client/src/components/`
3. **Implement API routes** → Create endpoints in `server/` matching Atlas's spec
4. **Connect frontend to backend** → Use React hooks to fetch data from APIs
5. **Test integration** → Verify workflows work end-to-end

## Current Contributors

- **Kyle** — Product owner, decision maker
- **Viridian** — Orchestrator, system design
- **Atlas** — Systems architect (schema + API design)
- **Theia** — Product designer (UX + wireframes)
- **Theo** — Frontend engineer (React implementation)

## Next Steps

1. ⏳ Collect schema and wireframes (May 28 morning)
2. 🔨 Implement backend (May 28-29)
3. 🔨 Build React components (May 28-30)
4. ✅ Phase 1 complete (May 30 EOD)

---

**Built with:** Express, React, Prisma, TypeScript  
**Database:** PostgreSQL  
**Deployment target:** Mac Mini (arriving June 17)
