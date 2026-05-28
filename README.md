# 🔍 DevOps Intelligence Agent

> Find production root cause in 10 seconds using Coral SQL + AI.

![Coral](https://img.shields.io/badge/Powered%20By-Coral-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Hackathon](https://img.shields.io/badge/Pirates%20of%20Coral--bean-2026-orange)

---

## 🚀 Live Demo

[View Live Demo](YOUR_VERCEL_LINK)

## 🎥 Demo Video

[Watch Demo](YOUR_YOUTUBE_LINK)

---

## 🔴 Problem

When production systems fail, engineers waste hours switching between tools:

- GitHub → checking recent PRs
- Sentry → analyzing errors
- Slack → reading incident discussions

This slows down debugging during critical incidents.

---

## ✅ Solution

DevOps Intelligence Agent combines:

- GitHub pull requests
- Sentry production errors
- Slack incident discussions

using **Coral SQL joins** and generates instant AI-powered root cause analysis.

### Workflow

```text
User Question
   ↓
Coral SQL Query Layer
   ↓
GitHub + Sentry + Slack
   ↓
LLM Analysis
   ↓
Root Cause Explanation
```

---

## 🪸 Coral SQL Queries Used

### Query 1 — Working App Query
```sql
SELECT p.title, i.title, i.level
FROM github.pulls p
JOIN sentry.issues i ON i.org = 'coderarmy'
WHERE p.owner = 'PayalKumari10'
LIMIT 10
```

### Query 2 — Full 3-Source JOIN
```sql
SELECT g.title AS pr_title,
  s.title AS error_title,
  s.level,
  sl.text AS slack_message
FROM github.pull_requests g
JOIN sentry.issues s
  ON s.first_seen >= g.merged_at
JOIN slack.messages sl
  ON sl.channel = 'incidents'
WHERE s.level = 'error'
ORDER BY s.first_seen DESC
LIMIT 10
```

Coral automatically handles:

- Authentication
- Pagination
- Schema learning
- Cross-source joins
- Caching

---

## 🏗️ Tech Stack

| Technology                | Purpose                  |
| ------------------------- | ------------------------ |
| Coral                     | Cross-source SQL queries |
| Next.js 14                | Frontend + API routes    |
| Tailwind CSS              | UI styling               |
| Anthropic Claude / Gemini | AI incident analysis     |
| Vercel                    | Deployment               |

---

## ⚡ Features

- Natural language incident investigation
- Cross-source SQL joins
- AI-generated root cause analysis
- Real-time production debugging workflow
- Clean DevOps dashboard UI

---

## 📦 Installation

### 1. Clone Repository

```bash
git clone https://github.com/PayalKumari10/coral-devops-agent.git
cd coral-devops-agent
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Coral

#### Mac/Linux

```bash
curl -fsSL https://withcoral.com/install.sh | sh
```

#### Windows

Download Coral from:
https://github.com/withcoral/coral/releases

---

### 4. Connect Sources

```bash
coral source add --interactive github
coral source add --interactive sentry
coral source add --interactive slack
```

---

### 5. Add Environment Variables

Create `.env.local`

```env
ANTHROPIC_API_KEY=your_api_key
```

---

### 6. Run Development Server

```bash
npm run dev
```

Open:
http://localhost:3000

---

## 🏴‍☠️ Hackathon Submission

Built for:
**Pirates of the Coral-bean Hackathon 2026**

Track:
**Enterprise Agent**

Built by:
**Payal Kumari (Solo Builder)**

---

## 🤖 AI Usage Disclosure

This project used AI tools including ChatGPT and Claude for:

- brainstorming
- architecture planning
- debugging help
- documentation assistance

All implementation, integration, testing, and customization were done by the project author.

---

## 📄 License

MIT License © 2026 Payal Kumari
