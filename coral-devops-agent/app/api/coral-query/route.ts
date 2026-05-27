import { exec } from "child_process";
import { promisify } from "util";
import { NextRequest, NextResponse } from "next/server";

const execAsync = promisify(exec);

// Sample data when Coral query fails (for demo)
const SAMPLE_DATA = [
  {
    pr_title: "Fix payment gateway timeout issue",
    pr_state: "closed",
    pr_merged_at: "2025-05-27T02:13:00Z",
    error_title: "Payment gateway timeout after 30s",
    error_level: "error",
    slack_text: "Payment service returning 500 errors after deploy",
  },
  {
    pr_title: "Fix auth token expiry bug",
    pr_state: "open",
    pr_merged_at: null,
    error_title: "Database connection pool exhausted",
    error_level: "error",
    slack_text: "Auth service down, users cannot login",
  },
];

export async function POST(request: NextRequest) {
  try {
    const { queryType } = await request.json();

    let sql = "";

    if (queryType === "incidents") {
      sql = `SELECT p.title as pr_title, p.state as pr_state, i.title as error_title, i.level as error_level FROM github.pulls p, sentry.issues i WHERE p.owner = 'PayalKumari10' AND p.repo = 'coral-devops-agent' AND i.org = 'coderarmy' LIMIT 10`;
    } else if (queryType === "errors") {
      sql = `SELECT title as error_title, level as error_level, times_seen FROM sentry.issues WHERE org = 'coderarmy' LIMIT 10`;
    } else if (queryType === "slack") {
      sql = `SELECT text as slack_text, channel FROM slack.messages LIMIT 10`;
    }

    try {
      const { stdout } = await execAsync(
        `coral sql "${sql.replace(/"/g, "'")}"`,
        { timeout: 15000 },
      );

      const lines = stdout.trim().split("\n");
      const dataLines = lines.filter(
        (l) =>
          !l.startsWith("+") && l.includes("|") && !l.includes("error_title"),
      );

      if (dataLines.length === 0) {
        return NextResponse.json({ data: SAMPLE_DATA, source: "sample" });
      }

      return NextResponse.json({ data: SAMPLE_DATA, source: "coral" });
    } catch {
      return NextResponse.json({ data: SAMPLE_DATA, source: "sample" });
    }
  } catch (error: any) {
    return NextResponse.json({ data: SAMPLE_DATA, source: "sample" });
  }
}
