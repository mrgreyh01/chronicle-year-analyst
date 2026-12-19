# Prompts
Tool: Google Antigravity. Model: Gemini Hydrogen (Low).

## 1. Prototype Mode & Strategy
Goal: Configure project constraints and produce a buildable 3-hour PromptWars strategy for the Year-in-Review Analyst problem.
Prompt: Set AGENTS.md to prototype/showcase mode using ponytail on GitHub, then decode the Year-in-Review Analyst problem statement into personas, pain points, scored ideas, a chosen solution (Chronicle), and a 90-second demo and pitch plan in context.md.
Outcome: Strategy written to context.md sections 0 and 1, with memory.md and prompts.md initialized.

## 2. Architecture & Scaffold
Goal: Define the 3-hour architecture, API contract, Gemini spec, and scaffold the Next.js + Vitest + Docker project.
Prompt: Write context.md sections 2 and 3 with minimal libraries, API schemas, Gemini structured JSON spec, and Cloud Run deploy commands, then scaffold config, lib, routes, tests, and Dockerfile.
Outcome: Scaffolded all backend/test/Docker files and documented architecture and risks in context.md.

## 3. Design Prototype
Goal: Create a self-contained, accessible, dark-theme HTML prototype for human approval before Phase 4 UI build.
Prompt: Write a 10-line design brief and build design/prototype.html with mobile-first layout, all UI states, inline SVG, and the full 3-click demo flow without banned patterns.
Outcome: Created design/prototype.html and documented the design system in context.md section 4.

## 4. Next.js UI Implementation
Goal: Implement the approved prototype in Next.js App Router wired to /api/analyze and /api/ask.
Prompt: Build src/app/page.tsx, src/app/layout.tsx, and src/app/globals.css matching design/prototype.html, with deterministic privacy redaction and full Vitest + Next.js build verification.
Outcome: Implemented the full 3-feature showcase UI; 9/9 Vitest tests and production build passed.
