# Constitution — 藥袋辨識系統

## 核心原則

1. **隱私優先**：上傳的圖片僅用於辨識，辨識完立即刪除，不持久化存儲
2. **單一職責**：每個 endpoint 只做一件事
3. **錯誤透明**：任何失敗都要回傳有意義的錯誤訊息，不吃掉 exception
4. **Stateless**：Server 不保存任何 session 狀態，每次 request 獨立處理

## 技術選型

- Runtime: Node.js (ESM)
- Framework: Express
- AI: OpenAI GPT-4o Vision
- File Upload: multer (in-memory or temp disk)
- 不使用資料庫（MVP 階段）

## 不可違背的事

- 絕對不能把 API Key 硬寫在程式碼裡
- 上傳檔案處理完必須刪除
- 回傳格式永遠是 JSON
