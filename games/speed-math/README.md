# 速算闖關（speed-math）

10 題計時心算挑戰，附 **即時排行榜**。借用並改寫自 [`mathruffian-dot/2026database`](https://github.com/mathruffian-dot/2026database) 的 `game-leaderboard.html`。

## 玩法
- 共 **10 題**加減乘除，限時 **60 秒**。
- 每題答對得 **10 分**，答錯不扣分，作答後自動進下一題。
- 越早完成，**速度加成**越高（最多 +30）：`加成 = floor((60 − 用時) / 60 × 30)`。
- 最終分數 = `答對題數 × 10 + 速度加成`。

## 即時排行榜
- 結算後填姓名（座號選填）即可上傳，全班即時看到排名（前 10 名 + 獎牌）。
- 後端走專案共用模組 [`shared/leaderboard.js`](../../shared/leaderboard.js)（**Supabase**），以 `game = "speed-math"` 區分本遊戲成績，與 `mental-math`、`memory-match` 共用同一張表。
- 連不到後端時自動進入「離線模式」，遊戲照常可玩，只是不上傳。

## 數學主題
四則運算心算（加、減、乘、除；除法保證整除）。

## 操作
- 輸入框打答案，按 **Enter** 或 **✓** 送出；手機會跳出數字鍵盤。

## 技術
單檔 `index.html`（HTML / CSS / JavaScript），排行榜額外載入 `@supabase/supabase-js` 與共用模組。

## 本地預覽
排行榜用到相對路徑 `../../shared/leaderboard.js`，請從 **repo 根目錄** 起伺服器（不要在本資料夾起）：
```
# 在 G:\我的雲端硬碟\2026 max game 底下
python -m http.server
```
再開瀏覽器 `http://localhost:8000/games/speed-math/`。
（只想試遊戲、不需排行榜時，直接雙擊 `index.html` 也能玩，會顯示離線模式。）
