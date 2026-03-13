# Tasks

## Sprint 1 — MVP

- [x] TASK-001 初始化 package.json，設定 ESM + express + multer + openai (REQ-001)
- [x] TASK-002 建立 POST /analyze endpoint，接受 multipart/form-data (REQ-001)
- [x] TASK-003 實作 GPT-4o Vision 呼叫，prompt 要求回傳結構化 JSON (REQ-002)
- [x] TASK-004 實作 JSON 解析邏輯，處理 markdown 包裹的邊界情況 (REQ-002)
- [x] TASK-005 實作 finally 清理 temp file (REQ-004)
- [x] TASK-006 建立前端上傳介面 + 結果展示 (REQ-003)

## Sprint 2 — 強化（待實作）

- [ ] TASK-007 加入圖片大小驗證 10MB 限制 (REQ-001)
- [ ] TASK-008 加入 rate limiting 防止 API 濫用
- [ ] TASK-009 加入 /health endpoint 給 Docker/k8s 用
- [ ] TASK-010 加入 Jest 測試：mock OpenAI client 測試辨識邏輯
- [ ] TASK-011 支援多張圖片批次辨識
- [ ] TASK-012 輸出結果支援匯出 CSV / JSON 下載
