const { explainCode } = require("../services/openaiService");
const Explanation = require("../models/Explanation");

const SUPPORTED_LANGUAGES = ["javascript", "python", "java", "c++", "typescript"];

const explain = async (req, res) => {
  const { language, code } = req.body;

  // --- Input validation ---
  if (!language || !code) {
    return res.status(400).json({ error: "Both 'language' and 'code' are required." });
  }
  if (!SUPPORTED_LANGUAGES.includes(language.toLowerCase())) {
    return res.status(400).json({ error: `Unsupported language. Choose from: ${SUPPORTED_LANGUAGES.join(", ")}` });
  }
  if (code.trim().length < 2) {
    return res.status(400).json({ error: "Code is too short to explain." });
  }

  try {
    const explanation = await explainCode(language, code);

    // Optionally save to MongoDB (won't crash if DB is not connected)
    try {
      await Explanation.create({ language, code, explanation });
    } catch (_) {
      // Silently skip DB save if MongoDB is not available
    }

    return res.json({ explanation });
  } catch (err) {
    console.error("OpenAI error:", err.message);
    return res.status(500).json({ error: "Failed to get explanation from AI. Check your API key." });
  }
};

module.exports = { explain };
