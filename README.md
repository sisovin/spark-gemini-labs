# Spark Gemini Labs

Spark Gemini Labs is an AI Agent Builder Platform scaffolded with Next.js + React, Tailwind CSS and Supabase. It provides a designer-first, modern UI and a collection of features you can use to build and run custom AI agents powered by Gemini 2.5 (via the direct Gemini SDK). The platform focuses on real-time streaming chat, an extensible prompt library, token analytics, and an agent creation flow.

Design language: deep purple / blue gradients with cyan accents, smooth animations, and a clean, professional interface.

Status: design & core components scaffold (Landing, Dashboard, Prompt Library, Streaming Chat, Auth + DB, Analytics, Agent Creator).

---

Table of Contents
- About
- Goals
- Key Features
- Tech Stack
- Design System (tokens + Tailwind)
- Data Model (Supabase)
- Local Development
- Environment Variables
- Architecture & Streaming Overview
- How to extend: prompts, modules, analytics
- Security & best practices
- Deployment
- Contributing
- License & Contact

---

About
-----
Spark Gemini Labs is intended as a starting point and opinionated blueprint for building an AI Agent Builder Platform that:
- Lets users create, customize, and run AI Agents (instructions + tooling)
- Provides a library of production-ready prompt modules (16+)
- Supports streaming chat with Gemini 2.5 for low-latency interactive UX
- Tracks token usage & performance metrics in Supabase
- Uses Supabase Auth (Google OAuth) for sign-in
- Uses Tailwind + CSS tokens for a modern purple/blue aesthetic with cyan accents

Goals
-----
- Production-ready patterns for streaming AI (server + client)
- Reusable design system and components (semantic tokens)
- Developer friendly: clear separation between client and server secrets
- A prompt-first UX for building modular agents

Key Features
------------
- Landing page with hero & call-to-action
- Dashboard: list agents, tokens used, active sessions, and stats
- Prompt Library: 16+ productivity modules (email, meeting notes, code, research, summarization, translation, Q&A, data extraction, content generation, PR reviewer, test case writer, unit test generator, SEO, social copy, interview prep, knowledge extraction)
- Agent Creator: UI to create agents with name, description, base instructions, default prompt modules, and connectors
- Streaming Chat: real-time UI for sending & receiving partial responses from Gemini 2.5
- Supabase Auth (Google OAuth) and database for persisting agents, prompts, sessions, and token usage
- Token Analytics: dashboards for usage and performance
- Tailwind CSS-based design system with semantic tokens and gradient styles

Tech Stack
----------
- Next.js (App Router recommended)
- React (components + hooks)
- Tailwind CSS for styling (with custom theme extensions)
- Supabase (Postgres + Auth) as the backend
- Gemini 2.5 models via the direct Gemini SDK (server-side)
- Vercel (recommended) or any Node-hosting for deployment

Design System
-------------
Primary palette / semantic tokens (suggested)
- --color-bg: #0b0728 (very dark indigo)
- --color-surface: linear-gradient(135deg, #22194b 0%, #0e2a6f 100%) (deep purple / blue gradient)
- --color-primary: #6d28d9 (deep purple)
- --color-primary-2: #3b82f6 (blue)
- --color-accent: #06b6d4 (cyan)
- --color-muted: #9ca3af
- --color-text: #e6eef8
- --radius-md: 12px
- --easing: cubic-bezier(.22,.9,.43,1)
- --shadow-lg: 0 10px 30px rgba(2,6,23,0.6)

Example Tailwind extension (tailwind.config.js)
```js
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6d28d9",
          600: "#5b21b6",
        },
        cyan: "#06b6d4",
        surface: {
          50: "#0b0728",
          100: "#22194b",
        },
      },
      boxShadow: {
        'glow': '0 8px 30px rgba(6, 182, 212, 0.08)',
      },
      transitionTimingFunction: {
        'accent': 'cubic-bezier(.22,.9,.43,1)',
      }
    }
  },
  plugins: [],
}
```

Core UI Components (suggestions)
- components/ui/Button.tsx (variant: primary / ghost / outline)
- components/ui/Card.tsx (surface gradient background)
- components/ui/Avatar.tsx
- components/ui/Input.tsx / Textarea.tsx
- components/chat/ChatWindow.tsx (streamed messages rendering)
- components/agent/AgentEditor.tsx
- components/library/PromptCard.tsx
- components/analytics/TokenUsageChart.tsx

Data Model (Supabase)
---------------------
Basic tables to start with:

- users (managed by Supabase Auth)
- agents
  - id (uuid)
  - owner_id (uuid -> auth.users)
  - name
  - description
  - instructions (text)
  - config (jsonb)
  - created_at, updated_at
- prompts
  - id
  - owner_id
  - name
  - description
  - template (text)
  - inputs_schema (jsonb) // fields to render UI
  - category
  - created_at
- sessions
  - id
  - agent_id
  - user_id
  - started_at
  - ended_at
- token_usage
  - id
  - session_id
  - model
  - tokens_in
  - tokens_out
  - cost_estimate
  - recorded_at

Sample SQL (Supabase migration)
```sql
create table agents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id),
  name text not null,
  description text,
  instructions text,
  config jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table prompts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id),
  name text not null,
  description text,
  template text not null,
  inputs_schema jsonb,
  category text,
  created_at timestamptz default now()
);

create table sessions (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid references agents(id),
  user_id uuid references auth.users(id),
  started_at timestamptz default now(),
  ended_at timestamptz
);

create table token_usage (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id),
  model text,
  tokens_in int,
  tokens_out int,
  cost_estimate numeric,
  recorded_at timestamptz default now()
);
```

Authentication (Supabase + Google OAuth)
---------------------------------------
1. In Supabase Dashboard > Authentication > Settings > External OAuth Providers, enable Google sign-in. Configure redirect URIs (e.g., http://localhost:3000/api/auth/callback).
2. Use Supabase client on the client for sign-in:
   - `supabase.auth.signInWithOAuth({ provider: 'google' })`
3. For secure server operations, use the Supabase Service Role key on server-side only (do not expose client side).

Environment Variables
---------------------
Recommended env variables (in .env.local)
```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key  # server-only

# Gemini / Vertex AI (example)
GEMINI_API_KEY=your_gemini_api_key_or_service_key
GEMINI_MODEL=gemini-2.5  # or the exact name provided by SDK

# App
NEXT_PUBLIC_APP_NAME=Spark Gemini Labs
NEXT_PUBLIC_PRIMARY_COLOR=#6d28d9
```

Local Development
-----------------
1. Clone
   - git clone https://github.com/sisovin/spark-gemini-labs.git
2. Install
   - cd spark-gemini-labs
   - npm install (or pnpm / yarn)
3. Add .env.local using variables shown above.
4. Setup Supabase project and run migrations (or create tables manually).
5. Start dev server
   - npm run dev
6. Open http://localhost:3000

Gemini 2.5 Streaming (Architecture & Example)
--------------------------------------------
High-level approach:
- Use the official Gemini / Vertex AI SDK on the server to call the Gemini 2.5 model.
- Use a server endpoint that opens a streaming connection to Gemini and forwards partial tokens/messages to clients via Server-Sent Events (SSE) or WebSockets.
- On the client, render partial content as it arrives (typing effect) and update token counts once the stream completes.

Example: server endpoint (Next.js API route) pseudocode
```ts
// pages/api/stream-gemini.ts
import { NextApiRequest, NextApiResponse } from 'next';
// import official Gemini SDK client - pseudo import
import { GeminiClient } from 'gemini-sdk'; // replace with actual package

const client = new GeminiClient({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // validate user (via supabase token)
  // parse payload: { model, messages, stream: true, sessionId }
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });

  const stream = await client.stream({
    model: process.env.GEMINI_MODEL || 'gemini-2.5',
    input: req.body.messages,
    // other model params...
  });

  try {
    for await (const chunk of stream) {
      // chunk contains partial text or token counts
      res.write(`data: ${JSON.stringify(chunk)}\n\n`);
    }
    res.write('data: [DONE]\n\n');
  } catch (err) {
    res.write(`event: error\ndata: ${JSON.stringify({ message: err.message })}\n\n`);
  } finally {
    res.end();
  }
}
```

Client-side SSE listener (simplified)
```ts
// in a React hook or component
const evtSource = new EventSource('/api/stream-gemini', { /* send session cookies if needed */});
evtSource.onmessage = (e) => {
  if (e.data === '[DONE]') { /* finish */ }
  else {
    const chunk = JSON.parse(e.data);
    // append partial text to chat window
  }
};
evtSource.onerror = () => { evtSource.close(); };
```

Note: replace the pseudo SDK import with the actual Gemini/Vertex AI Node SDK you will use and follow its streaming API.

Prompt Library (16+ starter modules)
-----------------------------------
- Email Reply
- Meeting Notes Summarizer
- Meeting Action Item Extractor
- Code Refactor Suggestor
- PR Review Assistant
- Unit Test Generator
- Research Assistant
- Summarizer (multi-length)
- Q&A (contextual)
- Content Generator (blog)
- Social Copy Creator
- SEO Title/Meta Creator
- Translation
- Data Extractor (tables -> JSON)
- Interview Prep (questions & answers)
- Persona-Based Chat (roleplay)
Each prompt contains:
- Template
- Inputs schema
- Example metadata
- Default token budget

Custom Agent Creation Flow
--------------------------
- UI form: name, description, base instructions, prompt modules to attach, webhook connectors (optional), environment variables for agent
- Store agent in Supabase -> agents table
- Agents have default prompts and a run configuration (e.g., model, temperature, streaming on/off)
- Allow cloning & exporting agents (JSON)

Analytics & Token Tracking
--------------------------
- Track tokens in token_usage table per session
- Aggregate daily / weekly / monthly usage in Dashboard
- Provide cost estimates (user-provided per-token cost or model-based)
- Visualizations:
  - top agents by tokens
  - tokens/day
  - average response latency
  - usage by prompt module

Extending Prompts - Execution Logic
----------------------------------
- Each prompt has an inputs_schema JSON that drives the UI form
- On submit:
  - Fill prompt template with submitted inputs
  - Add to message history / context
  - Call server stream endpoint to run model with context
  - Persist session events & tokens

Examples: inputs_schema
```json
{
  "fields": [
    { "id": "tone", "type": "select", "options": ["formal","casual"], "label": "Tone" },
    { "id": "audience", "type": "text", "label": "Audience" }
  ]
}
```

Security & Best Practices
-------------------------
- Keep Supabase service role key server-side only.
- Use RLS (Row Level Security) in Supabase to restrict data to owners.
- Rate-limit model usage and streaming to avoid runaway costs.
- Sanitize user-provided system instructions where appropriate.
- Store model keys in environment variables and secrets manager (Vercel/Cloud provider).
- Consider adding per-user quotas and billing integration.

Deployment
----------
- Vercel: recommended for Next.js deployments. Add env vars in Vercel dashboard.
- Supabase: deployed & hosted for DB/auth.
- Gemini / Vertex AI: ensure any required GCP project / billing is configured and the SDK is authorized (service account or API key).

CI / CD
-------
- Basic GitHub Actions to run lint, tests, and deploy on push to main.
- Migrations for Supabase via CLI and apply on deploy.

Roadmap / Next steps
--------------------
- Improve prompt marketplace & sharing
- Add connector marketplace (Google Drive, Gmail, Notion)
- Add fine-grained usage billing & payment integration
- Add enterprise features: organization teams, agent sharing, audit logs
- More real-time tools (webhooks, tools integration, retrieval-augmented generation with vector DB)

Contributing
------------
Contributions welcome. Please open issues for features, bugs, or design suggestions. For code contributions:
- Fork the repo
- Create a feature branch
- Add tests where applicable
- Open a PR with a clear description of the change

License
-------
MIT

Contact
-------
Project: sisovin / Spark Gemini Labs  
Author / Maintainer: sisovin (GitHub)  
Issues & PRs: https://github.com/sisovin/spark-gemini-labs

---
Which one should I scaffold next?

