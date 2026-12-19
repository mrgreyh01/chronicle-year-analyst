import type { AnalysisResult, AskResponse } from "./types";

export const DEMO_RAW_TEXT = `2026-01 | journal | Started the year energized. Shipped v1 of side project in Bengaluru.
2026-01 | expense | INR 4,200 on books and cloud credits.
2026-02 | calendar | 12 hours of sprint planning.
2026-03 | project | Q1 launch hit 1,200 users; slept 5h/night for two weeks.
2026-03 | expense | INR 18,500 on late-night Swiggy/Zomato orders.
2026-04 | journal | Felt burnt out after Q1 push. Took 4 days off in Coorg.
2026-05 | journal | [PRIVATE] Had a tough conversation about salary and therapy sessions.
2026-06 | calendar | 28 recurring meetings/week; zero deep-work blocks.
2026-07 | project | Automated weekly reports; reclaimed 6 hours/week.
2026-08 | calendar | 3 weeks of back-to-back on-call + client escalations.
2026-08 | expense | INR 22,000 on cab rides and convenience food.
2026-09 | journal | Turning point: dropped 2 side committees and started morning runs.
2026-10 | project | Shipped team mentorship program; 3 juniors promoted.
2026-11 | journal | Quiet month, minimal notes.
2026-12 | journal | Grateful for steady pace in Q4; ready to plan 2027 realistically.`;

export const DEMO_ANALYSIS_FALLBACK: AnalysisResult = {
  summary:
    "2026 was a year of high Q1/Q3 output followed by deliberate recovery in Q4. Your energy dipped sharply whenever meeting load exceeded 20h/week.",
  insights: [
    {
      id: "I1",
      type: "pattern",
      title: "Meeting Overload Drives Convenience Spending",
      claim:
        "During high-meeting and on-call months (Mar, Jun, Aug), late-night food and cab expenses spiked alongside exhaustion.",
      evidenceIds: ["E4", "E5", "E8", "E10", "E11"],
      confidence: "high",
    },
    {
      id: "I2",
      type: "turning_point",
      title: "September Boundary Reset",
      claim:
        "Dropping two side committees and starting morning runs in September marked a clear shift toward sustainable Q4 pace.",
      evidenceIds: ["E12", "E13", "E15"],
      confidence: "high",
    },
    {
      id: "I3",
      type: "blind_spot",
      title: "Thin Evidence in February and November",
      claim:
        "February and November each have only 1 logged entry, so any conclusion about those months would be guesswork.",
      evidenceIds: ["E3", "E14"],
      confidence: "thin",
      thinReason: "Only 1 entry recorded in Feb and 1 in Nov.",
    },
  ],
  plan: [
    {
      quarter: "Q1 2027",
      focus: "Protect Deep Work",
      action: "Cap recurring meetings at 12h/week and block 2-hour morning focus slots.",
      groundedIn: ["E8", "E9"],
    },
    {
      quarter: "Q2 2027",
      focus: "Sustainable Launches",
      action: "Schedule a mandatory 3-day recovery buffer after major releases.",
      groundedIn: ["E4", "E6"],
    },
  ],
  story: {
    headline: "2026: From Burnout Loops to Sustainable Momentum",
    chapters: [
      {
        title: "The High-Output Sprint",
        body: "Q1 started strong with a 1,200-user launch, though late nights took a toll.",
        evidenceIds: ["E1", "E4"],
      },
      {
        title: "The September Reset",
        body: "Cutting non-essential commitments and automating weekly reports restored 6 hours/week and steady Q4 energy.",
        evidenceIds: ["E9", "E12", "E15"],
      },
    ],
  },
};

export const DEMO_ASK_FALLBACK: AskResponse = {
  answer:
    "March and August drained you most. In March, sleeping 5h/night for the Q1 launch led to burnout in April. In August, 3 weeks of on-call escalations spiked your cab and food delivery spend to INR 22,000.",
  evidenceIds: ["E4", "E5", "E6", "E10", "E11"],
};
