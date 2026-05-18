const axios = require("axios");

/**
 * Calls Groq REST API directly via axios (fully compatible with Node 16).
 * Returns the explanation as a markdown string.
 */
const explainCode = async (language, code) => {
  const prompt = `You are a friendly coding tutor helping a complete beginner understand code.

Analyze the following ${language} code and provide:
1. A **line-by-line explanation** — explain what each line does in simple, plain English. Use beginner-friendly terms.
2. An **Overall Summary** at the end — briefly describe what the entire code does as a whole.

Rules:
- Avoid jargon. If you must use a technical term, explain it simply.
- Mention what important built-in methods or functions do (e.g., .map(), console.log).
- Format your response in clean Markdown with headers and bullet points.
- Keep explanations short and clear.

Code (${language}):
\`\`\`${language}
${code}
\`\`\`

Respond only with the explanation. Do not repeat the code.`;

  const { data } = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 1500,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return data.choices[0].message.content;
};

module.exports = { explainCode };
