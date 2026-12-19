"use client";

import { useState } from "react";
import { DEMO_RAW_TEXT } from "@/lib/seed";
import type { AnalysisResult, AskResponse, EvidenceItem } from "@/lib/types";

type TabName = "insights" | "ask" | "plan";

export default function HomePage() {
  const [rawText, setRawText] = useState("");
  const [evidence, setEvidence] = useState<EvidenceItem[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabName>("insights");

  const [question, setQuestion] = useState("Which months drained me most, and why?");
  const [askResult, setAskResult] = useState<AskResponse | null>(null);
  const [askLoading, setAskLoading] = useState(false);

  async function runAnalyze(textToAnalyze: string, privateIds: string[] = []) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ rawText: textToAnalyze, privateIds }),
      });
      if (!res.ok) throw new Error("Analysis request failed");
      const data = await res.json();
      setEvidence(data.evidence);
      setAnalysis(data.analysis);
      setDemoMode(Boolean(data.demoMode));
    } catch {
      setError("Analysis interrupted. Gemini timed out or returned invalid data.");
    } finally {
      setLoading(false);
    }
  }

  function handleTryExample() {
    setRawText(DEMO_RAW_TEXT);
    runAnalyze(DEMO_RAW_TEXT);
  }

  function togglePrivate(id: string) {
    const updated = evidence.map((item) =>
      item.id === id ? { ...item, isPrivate: !item.isPrivate } : item
    );
    setEvidence(updated);
  }

  async function handleAsk(isChallenge: boolean) {
    if (!analysis || evidence.length === 0) return;
    setAskLoading(true);
    const q = isChallenge
      ? "Challenge: August was travel, not burnout."
      : question;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          question: q,
          evidence,
          currentInsights: analysis.insights,
          isChallenge,
        }),
      });
      if (!res.ok) throw new Error("Ask failed");
      const data: AskResponse = await res.json();
      setAskResult(data);
    } catch {
      setError("Could not answer question right now.");
    } finally {
      setAskLoading(false);
    }
  }

  const privateIds = new Set(evidence.filter((e) => e.isPrivate).map((e) => e.id));
  const filteredChapters =
    analysis?.story.chapters.filter(
      (ch) => !ch.evidenceIds.some((id) => privateIds.has(id))
    ) ?? [];
  const redactedCount =
    (analysis?.story.chapters.length ?? 0) - filteredChapters.length;

  return (
    <>
      <header>
        <div className="container header-inner">
          <div className="brand">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="4" stroke="#3b82f6" strokeWidth="2" />
              <path
                d="M7 15l3-4 3 2 4-5"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h1>Chronicle</h1>
            <span className="badge demo">
              {demoMode ? "Demo Fallback" : analysis ? "Live Analysis" : "Demo Ready"}
            </span>
          </div>
          <button type="button" className="btn btn-primary" onClick={handleTryExample}>
            Try example (Aarav, 2026)
          </button>
        </div>
      </header>

      <main id="main-content" className="container">
        <div className="grid">
          <section className="card" aria-labelledby="input-heading">
            <h2 id="input-heading">1. Year-End Sources</h2>
            <p className="muted">
              Paste journal notes, calendar summaries, or expense CSV lines. Mark sensitive items
              private to strip them from your shareable story.
            </p>

            <div style={{ marginTop: 16 }}>
              <label htmlFor="raw-input">Source logs (YYYY-MM | source | note)</label>
              <textarea
                id="raw-input"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="2026-01 | journal | Shipped v1 in Bengaluru..."
              />
            </div>

            <div className="actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => runAnalyze(rawText || DEMO_RAW_TEXT)}
              >
                Analyze Year
              </button>
            </div>

            <div className="evidence-list" aria-label="Indexed evidence items">
              {evidence.map((item) => (
                <div
                  key={item.id}
                  className={`evidence-item${item.isPrivate ? " is-private" : ""}`}
                >
                  <div>
                    <strong>
                      {item.id} ({item.month}, {item.source}):{" "}
                    </strong>
                    {item.text}
                  </div>
                  <button
                    type="button"
                    className="priv-btn"
                    aria-pressed={item.isPrivate}
                    onClick={() => togglePrivate(item.id)}
                  >
                    {item.isPrivate ? "Private" : "Mark Private"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card" aria-labelledby="output-heading">
            <h2 id="output-heading">2. Honest Reflection &amp; Plan</h2>

            <div className="tabs" role="tablist" aria-label="Analysis views">
              {(["insights", "ask", "plan"] as TabName[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className="tab-btn"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "insights"
                    ? "Insights"
                    : tab === "ask"
                    ? "Ask & Challenge"
                    : "2027 Plan & Story"}
                </button>
              ))}
            </div>

            <div aria-live="polite">
              {error && (
                <div className="error-box">
                  <p>
                    <strong>{error}</strong>
                  </p>
                  <button
                    type="button"
                    className="btn"
                    style={{ marginTop: 12 }}
                    onClick={handleTryExample}
                  >
                    Use Cached Demo Fallback
                  </button>
                </div>
              )}

              {loading && (
                <div aria-label="Loading analysis">
                  <div className="skeleton" />
                  <div className="skeleton" />
                  <div className="skeleton" />
                </div>
              )}

              {!loading && !analysis && !error && (
                <p className="muted">
                  Click &quot;Try example (Aarav, 2026)&quot; above to load realistic Bengaluru logs
                  and run the full analysis.
                </p>
              )}

              {!loading && analysis && activeTab === "insights" && (
                <div role="tabpanel">
                  {analysis.insights.map((ins) => (
                    <div key={ins.id} className="insight-card">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 8,
                          marginBottom: 8,
                        }}
                      >
                        <h3 style={{ fontSize: "1rem" }}>{ins.title}</h3>
                        <span
                          className={`badge ${
                            ins.confidence === "thin" ? "thin" : "high"
                          }`}
                        >
                          {ins.confidence === "thin"
                            ? "Thin Evidence"
                            : ins.type === "turning_point"
                            ? "Turning Point"
                            : "High Confidence"}
                        </span>
                      </div>
                      <p className="muted">{ins.claim}</p>
                      <div className="ev-chips">
                        {ins.evidenceIds.map((id) => (
                          <span key={id} className="ev-chip">
                            {id}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!loading && analysis && activeTab === "ask" && (
                <div role="tabpanel">
                  <label htmlFor="ask-input">Ask anything or challenge a conclusion</label>
                  <input
                    id="ask-input"
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                  />
                  <div className="actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleAsk(false)}
                      disabled={askLoading}
                    >
                      {askLoading ? "Thinking..." : "Ask Analyst"}
                    </button>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => handleAsk(true)}
                      disabled={askLoading}
                    >
                      Challenge: August was travel, not burnout
                    </button>
                  </div>
                  {askResult && (
                    <div className="insight-card" style={{ marginTop: 16 }}>
                      <p className="muted">{askResult.answer}</p>
                      <div className="ev-chips">
                        {askResult.evidenceIds.map((id) => (
                          <span key={id} className="ev-chip">
                            {id}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!loading && analysis && activeTab === "plan" && (
                <div role="tabpanel">
                  {analysis.plan.map((p) => (
                    <div key={p.quarter} className="insight-card">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 8,
                          marginBottom: 8,
                        }}
                      >
                        <h3 style={{ fontSize: "1rem" }}>
                          {p.quarter}: {p.focus}
                        </h3>
                        <span className="badge high">Grounded Plan</span>
                      </div>
                      <p className="muted">{p.action}</p>
                      <div className="ev-chips">
                        {p.groundedIn.map((id) => (
                          <span key={id} className="ev-chip">
                            {id}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="insight-card">
                    <h3 style={{ marginBottom: 8 }}>{analysis.story.headline}</h3>
                    {filteredChapters.map((ch) => (
                      <p key={ch.title} className="muted" style={{ marginBottom: 8 }}>
                        <strong>{ch.title}:</strong> {ch.body}
                      </p>
                    ))}
                    {redactedCount > 0 && (
                      <p className="muted">
                        [{redactedCount} chapter(s) redacted deterministically due to private items]
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
