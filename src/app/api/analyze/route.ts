import { NextRequest, NextResponse } from "next/server";
import { AnalyzeRequestSchema } from "@/lib/types";
import {
  parseRawInput,
  computeMonthStats,
  sanitizeEvidenceIds,
  redactPrivateFromStory,
} from "@/lib/parser";
import { analyzeWithGemini } from "@/lib/gemini";
import { checkRateLimit } from "@/lib/security";
import { getCached, setCached } from "@/lib/cache";

const MAX_BODY_BYTES = 100_000;

export async function POST(req: NextRequest) {
  const clientIp = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  try {
    const body = await req.json();
    const parsed = AnalyzeRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request input" }, { status: 400 });
    }

    const { rawText, privateIds = [] } = parsed.data;
    const cacheKey = `analyze:${rawText}:${privateIds.join(",")}`;
    const cached = getCached<Record<string, unknown>>(cacheKey);
    if (cached) {
      return NextResponse.json(cached);
    }

    const evidence = parseRawInput(rawText, privateIds);
    const stats = computeMonthStats(evidence);
    const { result, demoMode } = await analyzeWithGemini(evidence, stats);

    const sanitized = sanitizeEvidenceIds(result, evidence);
    const analysis = redactPrivateFromStory(sanitized, evidence);

    const payload = { evidence, stats, analysis, demoMode };
    setCached(cacheKey, payload);
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
