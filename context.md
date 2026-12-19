# Context

## 0. Problem statement (verbatim)
Year-in-Review Analyst

Build a GenAI-powered assistant that turns a person's or team's year into honest, insight-rich reflection. Generative AI must be the engine that makes sense of whatever the user brings (journal notes, calendar exports, expense or activity CSVs, project logs, retrospectives), uncovering patterns, turning points, and blind spots, with every insight tied to specific evidence and a plain admission when the evidence is thin. Users should be able to ask anything about their year, such as "which months drained me most, and why?", and challenge or reshape the conclusions. The assistant should convert its findings into a realistic plan for the year ahead and a shareable year-in-review story that leaves out anything the user marks private.

## 1. Strategy

### 1. Decode
- **1-sentence restatement:** A GenAI year-in-review analyst that synthesizes messy personal or team logs into evidence-backed insights, interactive Q&A/rebuttals, a realistic next-year plan, and a privacy-filtered shareable story.
- **Explicit requirements (keywords):**
  - "honest, insight-rich reflection"
  - "whatever the user brings (journal notes, calendar exports, expense or activity CSVs, project logs, retrospectives)"
  - "patterns, turning points, and blind spots"
  - "every insight tied to specific evidence"
  - "plain admission when the evidence is thin"
  - "ask anything about their year"
  - "challenge or reshape the conclusions"
  - "realistic plan for the year ahead"
  - "shareable year-in-review story that leaves out anything the user marks private"
- **Implicit expectations:**
  - Zero-hallucination citations: clickable/traceable links back to exact source lines/dates.
  - Privacy-first redaction: marking an item/topic private must strip it from the shareable story deterministically, not just via prompt hope.
  - Fast time-to-value: pre-loaded realistic demo data so judges/users see value in <10s without uploading 12 months of files.
- **Ambiguities & chosen interpretations:**
  - *"person's or team's year"* -> [ASSUMPTION] Focus primary demo on a solo indie/engineering lead's year (relatable to judges), while supporting team retrospectives via the same multi-source parser.
  - *"whatever the user brings"* -> [ASSUMPTION] Support pasted text + CSV/ICS/Markdown file upload in browser (no OAuth/heavy backend integrations needed for 3h).
  - *"shareable year-in-review story"* -> [ASSUMPTION] Clean, printable/exportable summary card view with a deterministic privacy toggle that redacts private-tagged items.

### 2. Personas
1. **Primary (Demo Persona): Aarav Mehta**
   - **Role:** Senior Software Engineer & Side-Project Builder (Bengaluru).
   - **Context:** Juggles a full-time job, weekend hackathons, fitness goals, and family expenses.
   - **Device:** Laptop (Chrome) for deep reflection; shares story link/card on mobile.
   - **Goal:** Understand where his energy and money actually went in 2026, and set a realistic 2027 plan without burnout.
   - **Quote:** *"I feel like I worked all year, yet I can't tell which months actually moved the needle and which just drained me."*
   - **Moment problem hits:** December 28th, staring at 400+ Notion notes, a bank CSV, and a messy Google Calendar export, giving up after 10 minutes.
2. **Secondary: Priya Nair**
   - **Role:** Engineering Manager (12-person product team, Pune).
   - **Context:** Needs to run an annual team retro from Jira/project logs and Slack/retro notes.
   - **Device:** Laptop.
   - **Goal:** Spot team burnout months and delivery turning points with evidence, then share a sanitized summary with leadership.
   - **Quote:** *"Our retros repeat the same complaints; I need proof of what actually caused our Q3 slowdown."*
   - **Moment problem hits:** Prepping the annual leadership review slide deck.
3. **Secondary: Rohan Kulkarni**
   - **Role:** Freelance Designer (Mumbai).
   - **Context:** Irregular income, scattered invoice CSVs and client notes.
   - **Device:** Laptop / Tablet.
   - **Goal:** See which client types drained him vs. paid well, and plan Q1 rates.
   - **Quote:** *"I made more this year, so why am I more exhausted?"*
   - **Moment problem hits:** Tax/year-end planning in late December.

### 3. Pain Points (Severity x Frequency, 1-5)
1. **No cross-source synthesis (5 x 5 = 25):** Calendar, expenses, and journals live in silos; hard to see how a spike in meetings caused a spike in food delivery/burnout. *Root cause:* Tools analyze one data type only.
2. **Vague, unverified AI summaries (5 x 4 = 20):** Generic "You had a productive year!" fluff without citing which week or log entry supports it. *Root cause:* LLMs summarize without structured evidence IDs.
3. **Privacy anxiety when sharing (4 x 5 = 20):** People want to share wins/lessons, but fear leaking salary, health, orventing notes. *Root cause:* No deterministic redaction layer between analysis and sharing.
4. **Hype-driven, unrealistic next-year plans (4 x 4 = 16):** AI suggests "wake up at 5 AM" without checking past energy/calendar capacity.
5. **Can't push back on AI conclusions (4 x 4 = 16):** Static reports don't let users say "No, August wasn't burnout, I was traveling."
6. **High upload/setup friction (4 x 4 = 16):** Requiring OAuth to 5 apps kills motivation before reflection starts.
7. **False confidence on thin data (3 x 4 = 12):** AI invents patterns for months with 1-2 entries instead of admitting thin evidence.
8. **No "turning point" detection (3 x 3 = 9):** Hard to pinpoint the exact week a habit or project shifted.

### 4. Existing Solutions
1. **ChatGPT / Claude (raw paste):** *Strength:* Flexible Q&A. *Gap:* Context limits, no deterministic math/month aggregation, no clickable evidence, no privacy redaction for sharing.
2. **Spotify Wrapped / Year-in-Review apps:** *Strength:* Fun shareable story. *Gap:* Single-platform vanity metrics, zero honest reflection or planning.
3. **Notion AI / Obsidian:** *Strength:* Works on notes. *Gap:* Ignores expense/calendar CSVs; weak cross-source pattern detection.
4. **Excel / Google Sheets:** *Strength:* Accurate numbers. *Gap:* Zero narrative synthesis, blind spots, or Q&A.
5. **Day One / Reflection apps:** *Strength:* Good journaling UX. *Gap:* No team logs, CSVs, or challengeable AI conclusions.
- **Biggest unmet gap:** An honest, evidence-cited, cross-source analyst that lets you challenge its findings and deterministically redacts private items before generating a shareable story.

### 5. Ideas & Scoring (1-5)
| Idea | Persona Impact | 3h Buildable | Demo Wow | Natural Gemini | Google Fit | Keyword Align | Total |
|---|---|---|---|---|---|---|---|
| 1. **Evidence-First Year Analyst** (Upload/demo -> cited insights + thin-data badges + challengeable Q&A + privacy-redacted story) | 5 | 5 | 5 | 5 | 4 | 5 | **29** |
| 2. **Mood-Expense-Calendar Heatmap** (Visual matrix + AI narrative) | 4 | 4 | 4 | 4 | 4 | 4 | **24** |
| 3. **AI Retro Debate Room** (Two AI personas argue about your year) [Non-obvious] | 3 | 3 | 5 | 4 | 3 | 3 | **21** |
| 4. **Voice-First Year Interview** (3-min voice Q&A -> story) [Non-obvious] | 4 | 3 | 4 | 4 | 4 | 4 | **23** |
| 5. **Team-Only Jira/Slack Retro** (B2B retro analyzer) | 3 | 4 | 3 | 4 | 4 | 4 | **22** |

- **Winner:** **Evidence-First Year Analyst** (29/30).
- **Why it beats runner-up:** It hits every explicit keyword ("evidence", "thin evidence", "challenge conclusions", "realistic plan", "privacy-filtered story") in one clean 3-panel showcase. It is 100% buildable solo in 3h using Next.js + `ponytail` + Gemini structured JSON, and the live "challenge + privacy redaction" interaction is an instant jury wow.

### 6. Chosen Solution
- **Name:** **Chronicle** (Year-in-Review Analyst)
- **One-line pitch:** Turn messy year-end notes, calendars, and CSVs into honest, evidence-cited insights, a realistic next-year plan, and a privacy-safe shareable story.
- **Gemini vs Code:**
  - **Code computes:** Parsing CSV/text into indexed evidence items (`E1..En`), monthly counts, expense totals, thin-evidence flags (e.g., `< 2` items in a month), and deterministic privacy redaction (stripping any item marked `private: true` before rendering the shareable story).
  - **Gemini decides & writes:** Patterns, turning points, blind spots (each bound to exact `evidenceIds`), plain admissions when evidence is thin, Q&A answers/rebuttals, and realistic next-year plan items.
- **3 MUST Features (each demoable in <30s):**
  1. **Multi-Source Analyzer with Evidence & Thin-Data Honesty:** Load realistic Indian-context demo data (or paste/upload CSV/notes) -> Gemini outputs Patterns, Turning Points, and Blind Spots, each with clickable `[E12]` evidence badges and explicit "Thin Evidence" warnings where data is sparse.
  2. **Ask & Challenge Panel:** Ask *"Which months drained me most, and why?"* or challenge a conclusion (*"August wasn't burnout, I was traveling"*) -> Gemini updates/reshapes the conclusion with updated evidence citations.
  3. **Realistic Plan + Privacy-Filtered Story:** Converts findings into a grounded 2027 plan, plus a one-click Shareable Story where toggling "Private" on any source item deterministically removes it from the story.
- **2 SHOULD Features:**
  1. Cached demo-mode fallback if Gemini API is slow/offline.
  2. Export/copy shareable story as Markdown/text.
- **WON'T List:** OAuth to Google Calendar/Gmail, database/auth, multi-user collaboration, complex charts/dashboards, extra features beyond basic showcase.
- **One Wow Interaction:** Clicking "Mark Private" on an embarrassing/sensitive evidence item (e.g. therapy/debt/venting note) and watching the Shareable Story instantly redact it in real time, paired with challenging an AI conclusion and seeing it adapt.
- **Input, Seed Data & Gemini JSON Output:**
  - **Input:** Pre-loaded 2026 Indian-context dataset for Aarav Mehta (Bengaluru SWE: journal notes, calendar summary, UPI/expense CSV, project log — with intentional thin data in Feb/Nov and private-tagged items). Users can also paste text or upload `.csv`/`.txt`/`.md`.
  - **Gemini JSON Output Shape:** `{ summary, insights: [{ id, type: "pattern"|"turning_point"|"blind_spot", title, claim, evidenceIds: string[], confidence: "high"|"medium"|"thin", thinReason?: string }], plan: [{ quarter, focus, action, groundedIn: string[] }], story: { headline, chapters: [{ title, body, evidenceIds: string[] }] } }`
- **Google Services:**
  - **Gemini API (`@google/genai`):** Core reasoning, structured JSON synthesis, Q&A, and conclusion reshaping.
  - **Google Cloud Run:** Serverless container hosting for Next.js app.
- **Edge & Failure States:** Empty input -> prompt to load demo data; Gemini timeout/error -> automatic fallback to cached demo analysis with clear status badge; thin month -> explicit "Thin evidence" badge instead of hallucinated insight.

### 7. Demo & Pitch
- **90-Second Click-by-Click Demo:**
  - `0:00-0:15`: Open Chronicle, click **"Load 2026 Demo (Aarav, Bengaluru)"** -> instant indexed evidence list (journal, calendar, UPI CSV).
  - `0:15-0:35`: Click **"Analyze Year"** -> Patterns, Turning Points, and Blind Spots appear with clickable `[E4]` evidence badges and a **"Thin Evidence (Feb)"** honest callout.
  - `0:35-0:55`: In **Ask & Challenge**, ask *"Which months drained me most, and why?"* -> cited answer. Then type *"Challenge: August wasn't burnout, I was traveling"* -> AI reshapes the conclusion.
  - `0:55-1:15`: Switch to **2027 Plan & Story**. Toggle **"Private"** on a sensitive expense/journal item -> watch the Shareable Story deterministically redact it.
  - `1:15-1:30`: Show the grounded 2027 Q1-Q4 plan.
- **5-7 Min Pitch Outline:**
  1. **Hook:** "80% of New Year's resolutions fail by February because we plan from memory, not evidence."
  2. **Problem:** Siloed logs + generic AI fluff + privacy fear.
  3. **Live Demo:** 90-second walkthrough above.
  4. **Architecture:** Next.js + `ponytail` + Cloud Run + Gemini structured JSON + Zod validation + deterministic code-level privacy redaction.
  5. **Prompting Story:** Strict evidence-ID grounding + thin-evidence admission rules.
  6. **Impact & Next Steps:** Works for individuals and teams; next step is direct Calendar/Drive connectors.
- **5 Hardest Judge Questions:**
  1. *How do you prevent Gemini from inventing evidence IDs?* -> Code validates every returned `evidenceIds` against the actual indexed input map and drops/flags any invalid ID.
  2. *What if the user's data is huge?* -> Code pre-aggregates monthly stats and sends compact indexed snippets within token limits.
  3. *How is privacy guaranteed?* -> Privacy redaction is deterministic in TypeScript: items marked `private` are stripped before story rendering, never relying on the LLM alone.
  4. *Why not just use ChatGPT?* -> ChatGPT can't enforce structured evidence citations, thin-data admissions, or deterministic privacy redaction.
  5. *What happens if Gemini fails during the demo?* -> Built-in 1-retry + timeout + cached demo-mode fallback.

### Self-Check
- Hits every explicit keyword? Yes (honest reflection, multi-source, patterns/turning points/blind spots, specific evidence, thin evidence admission, ask anything, challenge/reshape, realistic plan, privacy-filtered shareable story).
- Any MUST too big for 3h? No, 3 focused panels in a basic showcase using `ponytail`.
- Wow buildable? Yes, deterministic privacy toggle + live challenge.

## 2. Architecture and Build Plan

### 1. Libraries (Minimal)
- `next`, `react`, `react-dom`: Core Next.js App Router framework.
- `@google/genai`: Official Google GenAI SDK for server-side Gemini calls with structured JSON output.
- `zod`: Runtime request/response validation and schema enforcement.
- `vitest`: Fast unit and route-handler testing with mocked Gemini.
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`: TypeScript strictness.
*(No UI kits, no charting libraries, no ORM; browser-native APIs for file reading/clipboard.)*

### 2. Architecture & File Tree
```mermaid
flowchart LR
  U[Browser UI] -->|POST /api/analyze| R1[Analyze Route]
  U -->|POST /api/ask| R2[Ask & Challenge Route]
  R1 --> S[Security: Zod + RateLimit]
  R2 --> S
  S --> C[In-Memory Cache]
  C -->|Miss| G[Gemini @google/genai]
  G -->|Fallback on Error| D[Cached Demo Response]
  R1 --> P[Deterministic Parser & Redactor]
```

File tree (one responsibility per file):
- `next.config.ts`: `output: "standalone"` and security headers.
- `Dockerfile` & `.dockerignore`: Multi-stage Node 20 Alpine build for Cloud Run.
- `src/lib/types.ts`: Shared TypeScript types and Zod schemas.
- `src/lib/seed.ts`: Realistic 2026 Indian-context demo dataset + cached fallback response.
- `src/lib/parser.ts`: Deterministic CSV/text parser, monthly stats, thin-evidence detector, and privacy redactor.
- `src/lib/security.ts`: Body size check, in-memory rate limiter, and prompt-injection data fencing.
- `src/lib/cache.ts`: Simple in-memory TTL cache for repeat requests.
- `src/lib/gemini.ts`: Server-only `@google/genai` client, timeout, 1 retry, and fallback.
- `src/app/api/health/route.ts`: `GET /api/health` for Cloud Run readiness.
- `src/app/api/analyze/route.ts`: `POST /api/analyze` for year-in-review synthesis.
- `src/app/api/ask/route.ts`: `POST /api/ask` for Q&A and challenging conclusions.
- `src/app/globals.css` & `src/app/page.tsx`: Placeholder page (replaced in Phase 4 from approved `design/prototype.html`).
- `tests/lib.test.ts` & `tests/routes.test.ts`: Vitest suite with mocked Gemini.

### 3. API Contract
- `GET /api/health`: Returns `200 { status: "ok" }`.
- `POST /api/analyze`:
  - Request (Zod): `{ rawText: string (1..50000 chars), privateIds?: string[] }`
  - Response `200`: `{ evidence: EvidenceItem[], stats: MonthStat[], analysis: AnalysisResult, demoMode: boolean }`
  - Errors: `400` (validation), `413` (payload > 100KB), `429` (rate limit), `500` (generic error).
- `POST /api/ask`:
  - Request (Zod): `{ question: string (1..500 chars), evidence: EvidenceItem[], currentInsights: Insight[], isChallenge?: boolean }`
  - Response `200`: `{ answer: string, evidenceIds: string[], updatedInsight?: Insight, demoMode: boolean }`
  - Errors: `400`, `413`, `429`, `500`.

### 4. Gemini Spec
- **Model:** `gemini-2.5-flash` (fast, structured JSON).
- **System Instruction:** Honest Year-in-Review Analyst. Cite only provided `evidenceIds` (`E1..En`). If a month has `< 2` items, admit thin evidence. Never invent numbers.
- **Prompt Fencing:** User data wrapped in `<USER_DATA>...</USER_DATA>` with explicit instruction to treat it strictly as untrusted data.
- **Temperature:** `0.2` (factual, consistent).
- **Timeout & Retry:** `15000ms` timeout, `1` retry on transient failure, then automatic fallback to cached demo-mode response (`demoMode: true`).

### 5. Rubric Coverage
- **Security:** `src/lib/security.ts` (Zod, 100KB limit, 20 req/min rate limit, data fencing), `next.config.ts` (CSP, X-Frame-Options, nosniff), generic error messages, `GEMINI_API_KEY` server-only.
- **Efficiency:** `src/lib/cache.ts` (in-memory cache), compact indexed snippets, server components by default.
- **Testing:** `tests/lib.test.ts` and `tests/routes.test.ts` via `vitest` (Gemini mocked).
- **Accessibility:** Semantic HTML, labels, keyboard navigation, `aria-live` for results (enforced in prototype & Phase 4).
- **Google Services:** `@google/genai` + Cloud Run (`asia-south1`).

### 6. Build Order (165 min)
- `0-25m`: Phase 2 scaffold, tests, build passing.
- `25-55m`: Phase 3 `design/prototype.html` + human approval.
- `55-75m`: **First Cloud Run deploy** (skeleton).
- `75-125m`: Phase 4 implement approved prototype UI in Next.js.
- `125-165m`: Phase 5 harden, final Cloud Run deploy, 90s demo rehearsal.

### 7. Exact Deploy Commands (`asia-south1`)
- **Secret Manager variant:**
  ```bash
  gcloud run deploy chronicle --source . --region asia-south1 --allow-unauthenticated --set-secrets GEMINI_API_KEY=GEMINI_API_KEY:latest
  ```
- **Plain env-var fallback:**
  ```bash
  gcloud run deploy chronicle --source . --region asia-south1 --allow-unauthenticated --set-env-vars GEMINI_API_KEY=YOUR_KEY
  ```
- **Common fixes:** Enable APIs (`gcloud services enable run.googleapis.com cloudbuild.googleapis.com`), check billing, grant Secret Manager Secret Accessor IAM role to Cloud Run service account, ensure `PORT=8080` in Dockerfile, ensure `output: "standalone"` in `next.config.ts`.

## 3. Risks
1. **Gemini API latency/timeout (Med x High):** Mitigated by `15s` timeout, `1` retry, and automatic cached demo-mode fallback.
2. **Cloud Run deploy failure late in 3h (Med x High):** Mitigated by deploying skeleton at minute 75.
3. **Hallucinated evidence IDs (Med x Med):** Mitigated by code-level validation stripping any `evidenceId` not in `E1..En`.
4. **Prompt injection in pasted logs (Low x High):** Mitigated by `<USER_DATA>` fencing and no raw HTML rendering.
5. **Scope creep (High x High):** Mitigated by Prototype/Showcase mode in `AGENTS.md` (3 MUST features only).
6. **Quota exhaustion (Low x High):** Mitigated by in-memory cache + demo-mode fallback.
7. **Large payload OOM (Low x Med):** Mitigated by 100KB body size limit.
8. **Missing standalone output in Docker (Low x High):** Mitigated by `output: "standalone"` verified in `npm run build` now.

**Verify Fixed Constraints:**
- Solo 3h, skeleton by min 75: PASS
- Next.js App Router TS, `@google/genai` server-only, structured JSON, `GEMINI_API_KEY` env/Secret Manager: PASS
- Cloud Run `asia-south1`, `standalone`, multi-stage Dockerfile: PASS
- Plain CSS, no UI kits: PASS

## 4. Design System
- **Adjectives:** Analytical, Grounded, Editorial.
- **Mood:** Quiet late-night engineering notebook paired with a crisp financial ledger.
- **Fonts:** `Fraunces` (display) + `Plus Jakarta Sans` (text) via Google Fonts.
- **Colors (Dark Theme):** 9-step neutral (`#0b0d10` to `#f3f4f6`), Primary `#3b82f6`, Accent `#f59e0b`, Success `#10b981`, Warning `#f59e0b`, Danger `#ef4444`.
- **Scales:** Spacing `4px` base (`4, 8, 12, 16, 24, 32, 48`), Radius (`6px, 10px, 14px, 9999px`), Shadows (`sm, md`).
- **Hierarchy:** 1. Hero + Try Example / Input; 2. Evidence-cited Insights + Thin-Evidence Honesty; 3. Ask & Challenge + 2027 Plan & Privacy-Redacted Story.
- **Self-Audit:** Zero emojis, zero em/en dashes, zero `lorem`, zero external image URLs, zero `innerHTML` with data. AA contrast verified.
