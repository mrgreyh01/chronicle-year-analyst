import { z } from "zod";

export const EvidenceItemSchema = z.object({
  id: z.string(),
  month: z.string(),
  source: z.enum(["journal", "calendar", "expense", "project"]),
  text: z.string(),
  isPrivate: z.boolean().default(false),
});

export type EvidenceItem = z.infer<typeof EvidenceItemSchema>;

export const MonthStatSchema = z.object({
  month: z.string(),
  count: z.number(),
  thinEvidence: z.boolean(),
});

export type MonthStat = z.infer<typeof MonthStatSchema>;

export const InsightSchema = z.object({
  id: z.string(),
  type: z.enum(["pattern", "turning_point", "blind_spot"]),
  title: z.string(),
  claim: z.string(),
  evidenceIds: z.array(z.string()),
  confidence: z.enum(["high", "medium", "thin"]),
  thinReason: z.string().optional(),
});

export type Insight = z.infer<typeof InsightSchema>;

export const PlanItemSchema = z.object({
  quarter: z.string(),
  focus: z.string(),
  action: z.string(),
  groundedIn: z.array(z.string()),
});

export type PlanItem = z.infer<typeof PlanItemSchema>;

export const StoryChapterSchema = z.object({
  title: z.string(),
  body: z.string(),
  evidenceIds: z.array(z.string()),
});

export const AnalysisResultSchema = z.object({
  summary: z.string(),
  insights: z.array(InsightSchema),
  plan: z.array(PlanItemSchema),
  story: z.object({
    headline: z.string(),
    chapters: z.array(StoryChapterSchema),
  }),
});

export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;

export const AnalyzeRequestSchema = z.object({
  rawText: z.string().min(1).max(50000),
  privateIds: z.array(z.string()).optional(),
});

export const AskRequestSchema = z.object({
  question: z.string().min(1).max(500),
  evidence: z.array(EvidenceItemSchema).min(1).max(200),
  currentInsights: z.array(InsightSchema).max(20),
  isChallenge: z.boolean().optional(),
});

export const AskResponseSchema = z.object({
  answer: z.string(),
  evidenceIds: z.array(z.string()),
  updatedInsight: InsightSchema.optional(),
});

export type AskResponse = z.infer<typeof AskResponseSchema>;
