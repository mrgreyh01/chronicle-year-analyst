import { NextRequest, NextResponse } from "next/server";
import { AskRequestSchema } from "@/lib/types";
import { askWithGemini } from "@/lib/gemini";
import { checkRateLimit } from "@/lib/security";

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
    const parsed = AskRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request input" }, { status: 400 });
    }

    const { question, evidence, currentInsights, isChallenge } = parsed.data;
    const { result, demoMode } = await askWithGemini(
      question,
      evidence,
      currentInsights,
      isChallenge
    );

    const validIds = new Set(evidence.map((e) => e.id));
    return NextResponse.json({
      answer: result.answer,
      evidenceIds: result.evidenceIds.filter((id) => validIds.has(id)),
      updatedInsight: result.updatedInsight,
      demoMode,
    });
  } catch {
    return NextResponse.json({ error: "Question failed" }, { status: 500 });
  }
}
