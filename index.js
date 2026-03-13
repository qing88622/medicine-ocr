import express from "express";
import multer from "multer";
import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const upload = multer({ dest: "uploads/" });

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ── Serve the frontend ──────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "public")));

// ── POST /analyze ────────────────────────────────────────────────────
app.post("/analyze", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "請上傳藥袋圖片" });
  }

  const filePath = req.file.path;

  try {
    const imageData = fs.readFileSync(filePath);
    const base64Image = imageData.toString("base64");
    const mimeType = req.file.mimetype || "image/jpeg";

    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
                detail: "high",
              },
            },
            {
              type: "text",
              text: `你是一位藥師助理，請仔細辨識這張藥袋圖片中的資訊。
請以 JSON 格式回傳以下欄位，不要加任何 Markdown 格式：

{
  "medicines": [
    {
      "name": "藥品名稱（中文或英文，如有兩者都填）",
      "dosage": "劑量與單位（例如：500mg、1顆）",
      "frequency": "每天幾次（例如：每天3次、每天2次）",
      "timing": "服藥時機（例如：飯後、飯前、睡前，若無則填 null）",
      "days": "總共幾天份（若無則填 null）",
      "notes": "特殊注意事項（若無則填 null）"
    }
  ],
  "patient_name": "病患姓名（若有）",
  "hospital": "醫院或診所名稱（若有）",
  "doctor": "醫師姓名（若有）",
  "date": "日期（若有）",
  "raw_text": "藥袋上所有能辨識到的原始文字（整段）"
}

若圖片不是藥袋或無法辨識，請回傳：{"error": "無法辨識藥袋資訊"}`,
            },
          ],
        },
      ],
      max_tokens: 1500,
    });

    const content = response.choices[0].message.content.trim();

    let result;
    try {
      result = JSON.parse(content);
    } catch {
      // GPT sometimes wraps in markdown, strip it
      const cleaned = content.replace(/```json|```/g, "").trim();
      result = JSON.parse(cleaned);
    }

    res.json({ success: true, data: result });
  } catch (err) {
    console.error("OpenAI error:", err.message);
    res.status(500).json({ error: "辨識失敗：" + err.message });
  } finally {
    // Clean up uploaded file
    fs.unlink(filePath, () => {});
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ 藥袋辨識服務啟動：http://localhost:${PORT}`);
});
