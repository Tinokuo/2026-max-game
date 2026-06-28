# 執行報告 V01 — 借用 2026database 程式碼

- 日期：2026-06-28
- 來源 repo：https://github.com/mathruffian-dot/2026database
- 任務：從來源 repo「借用某些程式碼」進 `2026 max game` 主專案

## 做了什麼

| 項目 | 路徑 | 說明 |
| --- | --- | --- |
| ⚡ 速算闖關（新遊戲） | `games/speed-math/` | 借自來源 `game-leaderboard.html`，套上 hub 深藍紫主題；排行榜改接 **Supabase** 共用模組 |
| 課堂互動工具 ×3 | `tools/wordcloud/`、`tools/irs/`、`tools/formative-quiz/` | 來源檔原樣搬入，移除教學 repo 的 `/nav.js`；後端為 **Firebase**（各自獨立 collection） |
| Firebase 設定 | `firebase.json`、`.firebaserc`、`firestore.rules` | 供上述 tools 部署 Firestore 規則用 |
| README | `README.md` | 遊戲清單新增 speed-math 一列（配合對方加的「線上排行榜」欄） |

## 關鍵決策

1. **排行榜後端 = Supabase（跟進，不用 Firebase）**
   原本交辦是借來源的 Firebase 排行榜，但動工時發現**另一個工作階段（Codex，經 Google 雲端硬碟同步）已先把 hub 排行榜接成 Supabase**（`shared/leaderboard.js`，已接 mental-math / memory-match）。經確認後決定**跟進 Supabase**，把 speed-math 改接 `Leaderboard.submit('speed-math', …)`，全 hub 一致。
2. **tools 維持 Firebase**：三個課堂工具本來就是 Firebase、用獨立 collection，與遊戲排行榜不衝突，故原樣保留。

## 驗證

- `GET /games/speed-math/` → 200；`GET /shared/leaderboard.js` → 200（相對路徑 `../../shared/` 解析正確）
- 頁面確實載入 `supabase-js@2` + 共用模組，`GAME_ID="speed-math"`
- Supabase `game_scores` 表 → 公開讀 HTTP 200（後端存活）

## ⚠️ 注意 / 未完

- **併發**：本 repo 在 Google 雲端硬碟，期間有另一工作階段同時在改（README 連兩次在寫入時被同步蓋掉）。已避免互蓋，但建議協調由單一邊收尾。
- 我**未**把 `tools/` 區段寫進根 README（避免與對方高頻編輯的 README 撞車），僅加了 speed-math 一列。tools 說明在 `tools/README.md`。
- `shared/leaderboard.js`（Supabase 版）為對方所建，本次**未更動**。
