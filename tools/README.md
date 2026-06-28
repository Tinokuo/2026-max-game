# tools — 課堂互動工具

非遊戲類的課堂即時互動小工具，借用自 [`mathruffian-dot/2026database`](https://github.com/mathruffian-dot/2026database)。

> ⚠️ **後端注意**：這三個工具用的是 **Firebase Firestore**（專案 `teacherstudy-109ef`），
> 與遊戲排行榜走的 **Supabase**（`shared/leaderboard.js`）**不是同一套**。
> 它們各自使用獨立的 Firestore 集合，互不影響；要部署需先用 `firestore.rules` 設定權限。

| 工具 | 路徑 | Firestore 集合 | 用途 |
| --- | --- | --- | --- |
| ☁️ 即時文字雲 | [`tools/wordcloud/`](wordcloud/) | `wordcloud_words` | 學生送詞，即時長出文字雲 |
| 📡 IRS 即時投票 | [`tools/irs/`](irs/) | `irs_responses` | 老師出題、學生選答、即時統計 |
| 📝 形成性評量 | [`tools/formative-quiz/`](formative-quiz/) | `formative_responses` | 即時小測驗作答與回收 |

## Firebase 設定
根目錄的 `firebase.json` / `.firebaserc` / `firestore.rules` 一併借自原 repo，供這些工具部署 Firestore 規則用：
```
npx firebase-tools deploy --only firestore:rules
```
