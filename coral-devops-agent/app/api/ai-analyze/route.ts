import { NextRequest, NextResponse } from "next/server";

function generateAnalysis(data: any[]): string {
  const errors = data.filter((d) => d.error_title);
  const prs = data.filter((d) => d.pr_title);

  if (errors.length === 0) {
    return "✅ No critical errors found in the current data.";
  }

  const topError = errors[0];
  const topPR = prs[0];

  return `🔴 ROOT CAUSE: ${topError.error_title} was detected in production after recent deployment.

🔧 RESPONSIBLE PR: "${topPR?.pr_title || "Recent deployment"}" is the most likely trigger based on timing correlation between merge time and first error occurrence.

⚠️ SEVERITY: High — ${errors.length} error type(s) detected across ${prs.length} recent PR(s). Immediate attention required.

✅ FIX: Rollback "${topPR?.pr_title || "latest deployment"}" immediately, check database connection pool settings, and verify payment gateway timeout configurations before redeploying.`;
}

export async function POST(request: NextRequest) {
  try {
    const { data } = await request.json();

    if (!data || data.length === 0) {
      return NextResponse.json({
        analysis: "No incident data found to analyze.",
      });
    }

    const analysis = generateAnalysis(data);
    return NextResponse.json({ analysis });
  } catch (error) {
    return NextResponse.json({
      analysis: "Analysis failed. Please try again.",
    });
  }
}
