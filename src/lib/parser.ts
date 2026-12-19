import type { AnalysisResult, EvidenceItem, MonthStat } from "./types";

const MONTHS = [
  "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06",
  "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12",
];

/**
 * Parses raw multi-source text/CSV lines into indexed EvidenceItem records.
 * Supports "YYYY-MM | source | text" or falls back to general journal lines.
 */
export function parseRawInput(
  rawText: string,
  privateIds: string[] = []
): EvidenceItem[] {
  const privateSet = new Set(privateIds);
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .slice(0, 200);

  return lines.map((line, idx) => {
    const id = `E${idx + 1}`;
    const parts = line.split("|").map((p) => p.trim());
    let month = "2026-01";
    let source: EvidenceItem["source"] = "journal";
    let text = line;

    if (parts.length >= 3) {
      if (/^\d{4}-\d{2}$/.test(parts[0])) month = parts[0];
      const src = parts[1].toLowerCase();
      if (src === "calendar" || src === "expense" || src === "project" || src === "journal") {
        source = src;
      }
      text = parts.slice(2).join(" | ");
    }

    const autoPrivate = text.includes("[PRIVATE]");
    return {
      id,
      month,
      source,
      text: text.replace("[PRIVATE]", "").trim(),
      isPrivate: autoPrivate || privateSet.has(id),
    };
  });
}

/**
 * Computes deterministic monthly counts and flags months with < 2 entries as thin evidence.
 */
export function computeMonthStats(evidence: EvidenceItem[]): MonthStat[] {
  const counts = new Map<string, number>();
  for (const m of MONTHS) counts.set(m, 0);

  for (const item of evidence) {
    counts.set(item.month, (counts.get(item.month) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .filter(([, count]) => count > 0)
    .map(([month, count]) => ({
      month,
      count,
      thinEvidence: count < 2,
    }));
}

/**
 * Deterministically removes any insight/story references to private evidence IDs.
 */
export function redactPrivateFromStory(
  analysis: AnalysisResult,
  evidence: EvidenceItem[]
): AnalysisResult {
  const privateIds = new Set(evidence.filter((e) => e.isPrivate).map((e) => e.id));
  if (privateIds.size === 0) return analysis;

  return {
    ...analysis,
    story: {
      ...analysis.story,
      chapters: analysis.story.chapters
        .filter((ch) => !ch.evidenceIds.some((id) => privateIds.has(id)))
        .map((ch) => ({
          ...ch,
          evidenceIds: ch.evidenceIds.filter((id) => !privateIds.has(id)),
        })),
    },
  };
}

/**
 * Strips any hallucinated evidenceIds that do not exist in the input evidence list.
 */
export function sanitizeEvidenceIds(
  analysis: AnalysisResult,
  evidence: EvidenceItem[]
): AnalysisResult {
  const validIds = new Set(evidence.map((e) => e.id));
  return {
    ...analysis,
    insights: analysis.insights.map((ins) => ({
      ...ins,
      evidenceIds: ins.evidenceIds.filter((id) => validIds.has(id)),
    })),
    plan: analysis.plan.map((p) => ({
      ...p,
      groundedIn: p.groundedIn.filter((id) => validIds.has(id)),
    })),
    story: {
      ...analysis.story,
      chapters: analysis.story.chapters.map((ch) => ({
        ...ch,
        evidenceIds: ch.evidenceIds.filter((id) => validIds.has(id)),
      })),
    },
  };
}
