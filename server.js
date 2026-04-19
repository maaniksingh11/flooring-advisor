require("dotenv").config();
const express = require("express");
const multer = require("multer");
const Anthropic = require("@anthropic-ai/sdk");
const path = require("path");

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
});

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(express.static(path.join(__dirname, "public")));

app.post("/api/analyze-room", upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image provided" });
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: "ANTHROPIC_API_KEY not configured in .env" });
  }

  const base64 = req.file.buffer.toString("base64");
  const mediaType = req.file.mimetype;

  const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  if (!validTypes.includes(mediaType)) {
    return res.status(400).json({ error: "Unsupported image type. Use JPEG, PNG, GIF, or WebP." });
  }

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 512,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data: base64 },
            },
            {
              type: "text",
              text: `Analyze this room photo for flooring recommendations. Return ONLY a valid JSON object — no explanation, no markdown — with these exact fields:
{
  "roomType": "living" | "bedroom" | "kitchen" | "bathroom" | "dining" | "basement",
  "style": "modern" | "rustic" | "traditional" | "minimalist",
  "pets": "none" | "yes",
  "kids": "none" | "yes",
  "traffic": "low" | "medium" | "high",
  "climate_hint": "dry" | "cold" | "humid" | "mixed",
  "notes": "1-2 sentence observation about the room that would help with flooring choice"
}`,
            },
          ],
        },
      ],
    });

    const raw = response.content[0].text.trim();
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found in response");
    const parsed = JSON.parse(match[0]);
    res.json(parsed);
  } catch (err) {
    console.error("Analysis error:", err.message);
    res.status(500).json({ error: "Room analysis failed. Please try again or use the quiz." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🏠 Flooring Advisor running at http://localhost:${PORT}\n`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn("⚠️  ANTHROPIC_API_KEY is not set — camera analysis will not work.");
    console.warn("   Copy .env.example to .env and add your key.\n");
  }
});
