const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function analyzeIncident(data: any[]): Promise<string> {
  const prompt = `You are a senior DevOps engineer analyzing a production incident.

Here is data from GitHub, Sentry, and Slack:
${JSON.stringify(data, null, 2)}

In 3-4 sentences explain:
1. What caused this incident
2. Which PR triggered it
3. Recommended fix`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );

    const result = await response.json();
    return result.candidates[0].content.parts[0].text;
  } catch {
    return "AI analysis unavailable. Check Gemini API key.";
  }
}
