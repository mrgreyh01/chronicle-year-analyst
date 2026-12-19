# AGENTS.md

Rules for every agent session in this repo. Read this file fully before acting.

## Mission
Solo PromptWars in-person build: design, build, deploy and pitch a web app for the given problem statement in 3 hours. Stack: Next.js on Google Cloud Run, with Gemini. Scoring: an AI code review (problem alignment, code quality, security, efficiency, testing, accessibility, Google services), then a jury (solution, prompt quality, creativity, live pitch).

## Project Mode (Prototype / Showcase)
- This is a prototype-like project. Do not waste tokens on extra features.
- Build a basic showcase-type app only, with no additional features.
- Following prompts will not request or add extra features beyond the basic showcase.
- Use "ponytail" (available on GitHub) for this project.

## Organizer instructions win
If the organizers' announced rules or submission format differ from anything in this file, follow the organizers' version and note the difference in memory.md.

## Session start
1. Read AGENTS.md, context.md and memory.md. If any is missing, create it from the templates below.
2. Do the task you were given. Do not re-plan approved decisions or redo finished work.

## Phases and gates
1. Strategy, written to context.md sections 0 and 1.
2. Architecture and scaffold, written to sections 2 and 3.
3. Design prototype: design/prototype.html, one self-contained file. STOP and wait for the human to approve it. No production UI code before approval.
4. Build: implement the approved prototype in Next.js exactly. The prototype is the visual source of truth.
5. Harden, deploy and do the final check.
Record the current phase in memory.md.

## Memory files
| File | Holds | Update when |
|---|---|---|
| context.md | Source of truth: problem, strategy, architecture, API contract, design system, live URL | A phase finishes, or an approved decision changes |
| memory.md | Working state: phase, done, next (one action), bugs, gotchas, working commands, later | After every milestone, fix or failed attempt |
| prompts.md | The main prompts, refined, for submission to the judges | After every significant prompt |

Overwrite stale content instead of appending history. Keep both files short.

## prompts.md format (judges read this)
For each main prompt: `## N. Title`, then Goal (1 line), Prompt (a refined, precise rewrite of 2 to 6 lines), Outcome (1 line). Main prompts only. Clear professional English, no emojis, no em dashes, no secrets.

## Build rules
- Scope: MUST features only. New ideas go to memory.md under "Later".
- Order: working core flow, early deploy, hardening, polish.
- AI: Gemini decides and writes; code computes numbers, rankings and facts. Use structured JSON output with a schema, and validate it with zod before use. Keep a cached demo-mode fallback.
- Secrets: GEMINI_API_KEY is server-only (env var or Secret Manager). Never commit it, log it, or expose it to the client. .env* stays in .gitignore.
- Security: zod validation on all input, body size limit, rate limiting, security headers, generic error messages, user text fenced as data in prompts, no raw HTML rendering of AI or user text.
- Efficiency: cache repeat requests; set a timeout and 1 retry on Gemini calls; keep payloads small; use server components by default.
- Testing: vitest. Mock Gemini so tests run offline. Run tests after each meaningful change. Do not move on while tests are failing.
- Accessibility: semantic HTML, labels, keyboard operation, visible focus, aria-live for results, AA contrast, reduced motion.
- Code quality: TypeScript strict, small single-purpose modules, clear names, no dead code, no unused dependencies or files.
- Repo: main branch only, public, well under 1 MB. Never commit node_modules, .next, build output or large assets.
- UI: no emojis, no em or en dashes in visible text, no stock or AI images (inline SVG and CSS only), no lorem ipsum.

## Token and time discipline
- Replies are short: results, decisions and the next step. No restating the plan, no pasting whole files or long logs into chat.
- Read only the files you need. Don't re-read files that haven't changed.
- When there's an error, read the exact message, fix the root cause, and log the cause and fix under "Gotchas".
- If a step takes more than twice its time box, stop, note it in memory.md, and propose the smallest working alternative.
- Never claim something works without running it.

## Templates

### context.md
```
# Context
## 0. Problem statement (verbatim)
## 1. Strategy
## 2. Architecture and Build Plan
## 3. Risks
## 4. Design System
## 5. Deployment
Live URL:
Repo:
```

### memory.md
```
# Memory
## Phase
## Done
## Next
## Bugs
## Gotchas (cause and fix)
## Commands that worked
## Later
```

### prompts.md
```
# Prompts
Tool: Google Antigravity. Model: Gemini 4 Hydrogen.

## 1. Title
Goal:
Prompt:
Outcome:
```
