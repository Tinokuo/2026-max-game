# 2026 max game

數學遊戲主專案 —— 收納各式各樣跟數學有關的小遊戲。
本 repo 是入口與共用基礎，每款遊戲皆為隸屬此專案的子專案，住在 `games/<遊戲名>/` 底下。

## 🎮 遊戲清單

| 遊戲 | 數學主題 | 路徑 | 狀態 |
| --- | --- | --- | --- |
| 🧮 心算闖關 | 四則運算心算 | [`games/mental-math/`](games/mental-math/) | ✅ 可玩 |
| 🃏 數字記憶翻牌 | 記憶 + 心算配對 | [`games/memory-match/`](games/memory-match/) | ✅ 可玩 |

## 📁 結構

```
2026 max game/
├─ games/            # 每款遊戲一個子資料夾
│  └─ <遊戲名>/       #   ├─ index.html（進入點）
│                    #   └─ README.md（玩法 / 數學主題 / 操作）
├─ shared/           # （待用）跨遊戲共用工具、樣式、元件
├─ CLAUDE.md         # 給 Claude Code 的專案說明書
└─ README.md         # 本檔
```

## ➕ 新增一款遊戲

1. 在 `games/` 底下開資料夾 `games/<遊戲名>/`。
2. 放進入點（如 `index.html`）與該遊戲的 `README.md`。
3. 回到本檔，在上方「遊戲清單」新增一列。

## 🔗 專案三處對照

| 位置 | 連結 / 路徑 |
| --- | --- |
| 💻 本地 | `G:\我的雲端硬碟\2026 max game` |
| 🐙 GitHub | https://github.com/Tinokuo/2026-max-game |
| 🟣 Obsidian | [2026 max game](obsidian://open?vault=Obsidian%20Vault&file=%E5%B0%88%E6%A1%88%2F2026%20max%20game%2F2026%20max%20game) |

> 由「初始化專案」技能於 2026-06-28 自動產生／回填。