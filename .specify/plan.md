# Plan — 藥袋辨識功能

## Feature: 藥袋圖片辨識 API

### Background
使用者需要快速從藥袋照片取得藥品資訊，減少手動輸入的錯誤。

### Requirements

**REQ-001**: 圖片上傳
- When: 使用者 POST /analyze 並附上圖片
- Shall: 接受 image/jpeg、image/png、image/webp
- Shall: 拒絕非圖片格式，回傳 400
- Shall: 限制大小上限 10MB

**REQ-002**: AI 辨識
- When: 圖片上傳成功
- Shall: 呼叫 GPT-4o 進行 Vision 分析
- Shall: 要求模型回傳結構化 JSON
- Shall: 解析欄位包含：藥品名稱、劑量、頻率、服藥時機、天數、注意事項

**REQ-003**: 辨識結果
- When: GPT-4o 回傳結果
- Shall: 回傳標準化 JSON `{ success: true, data: {...} }`
- Shall: 若辨識失敗，回傳 `{ error: "..." }` 且 status 500

**REQ-004**: 資源清理
- When: 任何情況（成功或失敗）下處理完成
- Shall: 刪除暫存的上傳檔案

### Acceptance Criteria

| ID | 驗收條件 | 優先級 |
|----|---------|--------|
| AC-001 | 上傳真實藥袋圖片，能辨識出至少藥品名稱與頻率 | P0 |
| AC-002 | 上傳非圖片，回傳 400 | P0 |
| AC-003 | GPT API 超時或失敗，回傳有意義的錯誤訊息 | P1 |
| AC-004 | 辨識後 uploads/ 目錄下無殘留檔案 | P1 |
