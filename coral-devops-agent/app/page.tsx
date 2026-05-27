"use client";
import { useState } from "react";
import {
  Search, AlertTriangle, GitBranch,
  MessageSquare, Loader2, Shield,
  Zap, Activity
} from "lucide-react";

interface IncidentData {
  pr_title?: string;
  pr_state?: string;
  error_title?: string;
  error_level?: string;
  slack_text?: string;
}

const PRESET_QUESTIONS = [
  "Why did production break last night?",
  "What errors happened after last deploy?",
  "Show all fatal errors this week",
];

export default function Dashboard() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<IncidentData[]>([]);
  const [analysis, setAnalysis] = useState("");
  const [searched, setSearched] = useState(false);

  async function investigate(q: string) {
    if (!q.trim()) return;
    setLoading(true);
    setSearched(true);
    setAnalysis("");
    setData([]);

    try {
      const queryRes = await fetch("/api/coral-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ queryType: "incidents" }),
      });
      const queryData = await queryRes.json();
      setData(queryData.data || []);

      const analyzeRes = await fetch("/api/ai-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: queryData.data }),
      });
      const analyzeData = await analyzeRes.json();
      setAnalysis(analyzeData.analysis || "");
    } catch {
      setAnalysis("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Top Navigation */}
      <nav className="border-b border-gray-800/50 px-8 py-4 backdrop-blur-sm sticky top-0 bg-[#0a0a0f]/90 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield size={20} />
            </div>
            <div>
              <h1 className="text-base font-bold">DevOps Intelligence Agent</h1>
              <p className="text-xs text-gray-500">Powered by Coral + AI</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 bg-gray-800/80 px-3 py-1.5 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300">GitHub</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-800/80 px-3 py-1.5 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300">Sentry</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-800/80 px-3 py-1.5 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300">Slack</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Hero Section */}
        {!searched && (
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-950/50 border border-blue-800/50 px-4 py-2 rounded-full text-blue-400 text-sm mb-6">
              <Activity size={14} />
              Coral SQL — One query across all sources
            </div>
            <h2 className="text-5xl font-bold mb-4 leading-tight">
              Find Root Cause in{" "}
              <span className="text-blue-400">10 Seconds</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Stop jumping between GitHub, Sentry and Slack.
              Ask one question. Get instant answers.
            </p>
          </div>
        )}

        {/* Search Bar */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && investigate(question)}
            placeholder="Why did production break last night?"
            className="flex-1 bg-gray-900/80 border border-gray-700/50
                       rounded-xl px-6 py-4 text-white text-base
                       focus:outline-none focus:border-blue-500/70
                       placeholder-gray-600 transition-all"
          />
          <button
            onClick={() => investigate(question)}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800
                       px-8 py-4 rounded-xl font-semibold
                       flex items-center gap-2 transition-all
                       disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Search size={18} />
            )}
            {loading ? "Investigating..." : "Investigate"}
          </button>
        </div>

        {/* Preset Questions */}
        <div className="flex gap-2 mb-10 flex-wrap">
          {PRESET_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => { setQuestion(q); investigate(q); }}
              className="bg-gray-900/60 hover:bg-gray-800 border border-gray-700/50
                         px-4 py-2 rounded-lg text-sm text-gray-400
                         hover:text-gray-200 transition-all"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <Loader2 className="animate-spin mx-auto mb-4 text-blue-400" size={40} />
            <p className="text-gray-400 text-lg">Querying GitHub, Sentry and Slack...</p>
            <p className="text-gray-600 text-sm mt-2">Coral SQL JOIN running across 3 sources</p>
          </div>
        )}

        {/* Results */}
        {!loading && analysis && (
          <div className="space-y-6">
            {/* AI Analysis Card */}
            <div className="bg-gradient-to-br from-blue-950/40 to-purple-950/40
                            border border-blue-800/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600/20 p-1.5 rounded-lg">
                  <Zap className="text-blue-400" size={18} />
                </div>
                <h3 className="font-semibold text-blue-300">
                  AI Root Cause Analysis
                </h3>
                <span className="ml-auto text-xs text-gray-600 bg-gray-800/80
                                 px-2 py-1 rounded-full">
                  Coral + AI
                </span>
              </div>
              <div className="space-y-2">
                {analysis.split('\n').filter(Boolean).map((line, i) => (
                  <p key={i} className="text-gray-200 leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-900/60 border border-gray-800/50
                              rounded-xl p-5 text-center">
                <GitBranch className="mx-auto mb-2 text-blue-400" size={22} />
                <p className="text-3xl font-bold text-blue-400">
                  {data.filter(d => d.pr_title).length}
                </p>
                <p className="text-xs text-gray-500 mt-1">PRs Analyzed</p>
              </div>
              <div className="bg-gray-900/60 border border-gray-800/50
                              rounded-xl p-5 text-center">
                <AlertTriangle className="mx-auto mb-2 text-red-400" size={22} />
                <p className="text-3xl font-bold text-red-400">
                  {data.filter(d => d.error_title).length}
                </p>
                <p className="text-xs text-gray-500 mt-1">Errors Found</p>
              </div>
              <div className="bg-gray-900/60 border border-gray-800/50
                              rounded-xl p-5 text-center">
                <MessageSquare className="mx-auto mb-2 text-green-400" size={22} />
                <p className="text-3xl font-bold text-green-400">
                  {data.filter(d => d.slack_text).length}
                </p>
                <p className="text-xs text-gray-500 mt-1">Slack Messages</p>
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-gray-900/60 border border-gray-800/50 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <GitBranch className="text-purple-400" size={18} />
                <h3 className="font-semibold">
                  Coral SQL Results —{" "}
                  <span className="text-purple-400">{data.length} records</span>
                </h3>
              </div>

              {/* SQL Query Display */}
              <div className="bg-gray-950/80 rounded-xl p-4 mb-5
                              font-mono text-xs text-green-400 border
                              border-gray-800/50 overflow-x-auto">
                <span className="text-gray-600">-- Coral cross-source JOIN</span>
                <br />
                SELECT p.title, i.title, i.level
                <br />
                FROM <span className="text-blue-400">github.pulls p</span>
                <br />
                JOIN <span className="text-orange-400">sentry.issues i</span>
                {" "}ON i.org = &apos;coderarmy&apos;
                <br />
                WHERE p.owner = &apos;PayalKumari10&apos; LIMIT 10
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800/50">
                      <th className="text-left py-3 px-4 text-gray-500
                                     text-xs uppercase tracking-wider">
                        GitHub PR
                      </th>
                      <th className="text-left py-3 px-4 text-gray-500
                                     text-xs uppercase tracking-wider">
                        Sentry Error
                      </th>
                      <th className="text-left py-3 px-4 text-gray-500
                                     text-xs uppercase tracking-wider">
                        Level
                      </th>
                      <th className="text-left py-3 px-4 text-gray-500
                                     text-xs uppercase tracking-wider">
                        Slack
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, i) => (
                      <tr key={i}
                        className="border-b border-gray-800/30
                                     hover:bg-gray-800/30 transition-colors">
                        <td className="py-3 px-4 text-blue-300 font-medium">
                          {row.pr_title || "-"}
                        </td>
                        <td className="py-3 px-4 text-red-300">
                          {row.error_title || "-"}
                        </td>
                        <td className="py-3 px-4">
                          <span className="bg-red-900/40 text-red-300
                                           px-2 py-1 rounded-md text-xs
                                           font-medium border border-red-800/30">
                            {row.error_level || "unknown"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400 text-xs">
                          {row.slack_text || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !searched && (
          <div className="grid grid-cols-3 gap-4 mt-4">
            {[
              { icon: GitBranch, color: "blue", title: "GitHub PRs", desc: "Track merged PRs and deployments" },
              { icon: AlertTriangle, color: "red", title: "Sentry Errors", desc: "Monitor production error rates" },
              { icon: MessageSquare, color: "green", title: "Slack Messages", desc: "See team incident discussions" },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title}
                className="bg-gray-900/40 border border-gray-800/40
                              rounded-xl p-6 text-center">
                <Icon className={`mx-auto mb-3 text-${color}-400`} size={28} />
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      <footer className="border-t border-gray-800/50 mt-16 py-6 px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs text-gray-600">
          <div>
            Built with 🪸 Coral + AI for Pirates of the Coral-bean Hackathon
          </div>
          <div>
            © 2026 Payal Kumari — DevOps Intelligence Agent
          </div>
        </div>
      </footer>
    </main>
  );
}