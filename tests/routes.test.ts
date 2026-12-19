import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET as healthGet } from "../src/app/api/health/route";
import { POST as analyzePost } from "../src/app/api/analyze/route";
import { POST as askPost } from "../src/app/api/ask/route";
import { DEMO_ANALYSIS_FALLBACK, DEMO_ASK_FALLBACK, DEMO_RAW_TEXT } from "../src/lib/seed";

vi.mock("../src/lib/gemini", () => ({
  analyzeWithGemini: vi.fn(async () => ({
    result: DEMO_ANALYSIS_FALLBACK,
    demoMode: false,
  })),
  askWithGemini: vi.fn(async () => ({
    result: DEMO_ASK_FALLBACK,
    demoMode: false,
  })),
}));

describe("API routes", () => {
  it("GET /api/health returns ok", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });

  it("POST /api/analyze validates input and returns structured analysis", async () => {
    const req = new NextRequest("http://localhost/api/analyze", {
      method: "POST",
      body: JSON.stringify({ rawText: DEMO_RAW_TEXT }),
      headers: { "content-type": "application/json" },
    });
    const res = await analyzePost(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.evidence.length).toBeGreaterThan(0);
    expect(data.analysis.insights.length).toBeGreaterThan(0);
  });

  it("POST /api/analyze returns 400 on empty rawText", async () => {
    const req = new NextRequest("http://localhost/api/analyze", {
      method: "POST",
      body: JSON.stringify({ rawText: "" }),
      headers: { "content-type": "application/json" },
    });
    const res = await analyzePost(req);
    expect(res.status).toBe(400);
  });

  it("POST /api/ask returns cited answer", async () => {
    const req = new NextRequest("http://localhost/api/ask", {
      method: "POST",
      body: JSON.stringify({
        question: "Which months drained me?",
        evidence: [{ id: "E4", month: "2026-03", source: "project", text: "Slept 5h", isPrivate: false }],
        currentInsights: [],
      }),
      headers: { "content-type": "application/json" },
    });
    const res = await askPost(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.evidenceIds).toEqual(["E4"]);
  });
});
