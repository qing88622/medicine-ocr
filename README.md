# 藥袋辨識系統

上傳藥袋圖片，自動辨識藥品名稱、劑量、頻率、服藥時機。

## 快速啟動
```bash
npm install
cp .env.example .env   # 填入你的 OPENAI_API_KEY
node --env-file=.env index.js
```

開啟 http://localhost:3000

## API

### POST /analyze

上傳藥袋圖片進行辨識。

**Request**
```
Content-Type: multipart/form-data
Body: image (file)
```

**Response (成功)**
```json
{
  "success": true,
  "data": {
    "medicines": [
      {
        "name": "阿莫西林 Amoxicillin",
        "dosage": "500mg，1顆",
        "frequency": "每天3次",
        "timing": "飯後",
        "days": "7天",
        "notes": null
      }
    ],
    "patient_name": "王小明",
    "hospital": "台北市立醫院",
    "doctor": "李醫師",
    "date": "2025-12-01",
    "raw_text": "..."
  }
}
```

**Response 失敗**
```json
{ "error": "辨識失敗：..." }
```

## 專案結構

```
medicine-ocr/
├── .specify/         # SDD 規格文件
│   ├── constitution.md
│   ├── plan.md
│   └── tasks.md
├── public/
│   └── index.html    # 前端介面
├── uploads/          # 暫存（自動清理）
├── index.js          # 主程式
├── package.json
└── .env.example
```

## 環境變數

| 變數 | 說明 |
|------|------|
| `OPENAI_API_KEY` | OpenAI API 金鑰 |
| `PORT` | 服務 Port，預設 3000 |