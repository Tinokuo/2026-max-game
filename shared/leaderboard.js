/*
 * shared/leaderboard.js — 2026 max game 跨遊戲共用排行榜模組
 * ------------------------------------------------------------
 * 後端：Supabase（Tinokuo Project）
 * 資料表：public.game_scores（game / name / seat / score / detail / created_at）
 *
 * 用法（在遊戲的 index.html 內）：
 *   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
 *   <script src="../../shared/leaderboard.js"></script>
 *   ...
 *   await Leaderboard.submit("mental-math", { name, seat, score, detail:{ level, correct } });
 *   const rows = await Leaderboard.top("mental-math", 10);
 *
 * 注意：這裡用的是 publishable（anon）key，本來就設計成可公開放在前端，
 *       資料表已開 RLS：只允許「公開讀」與「公開新增」，不允許改 / 刪。
 */
(function (global) {
  "use strict";

  var SUPABASE_URL = "https://vzyymzxfkwamprytmnic.supabase.co";
  var SUPABASE_KEY = "sb_publishable_br4kFsHV1K8HhtKDnBM_rw_jVKuYoUu";
  var TABLE = "game_scores";

  var _client = null;
  function client() {
    if (_client) return _client;
    if (!global.supabase || !global.supabase.createClient) {
      throw new Error(
        "[Leaderboard] 找不到 supabase-js，請先載入 " +
          "<script src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'></script>"
      );
    }
    _client = global.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    return _client;
  }

  /**
   * 上傳一筆成績。
   * @param {string} game  遊戲代號，例如 "mental-math"
   * @param {{name:string, seat?:string, score:number, detail?:object}} entry
   * @returns {Promise<object>} 寫入後的那筆資料
   */
  async function submit(game, entry) {
    if (!game) throw new Error("[Leaderboard] submit 需要 game 代號");
    var name = (entry && entry.name ? String(entry.name) : "").trim().slice(0, 20);
    if (!name) throw new Error("[Leaderboard] 請填姓名");
    var seat = entry && entry.seat ? String(entry.seat).trim().slice(0, 10) : null;
    var score = Math.max(0, Math.round(Number(entry && entry.score) || 0));

    var row = {
      game: String(game).slice(0, 40),
      name: name,
      seat: seat || null,
      score: score,
      detail: (entry && entry.detail) || {},
    };

    var res = await client().from(TABLE).insert([row]).select().single();
    if (res.error) throw res.error;
    return res.data;
  }

  /**
   * 取某款遊戲的排行榜（分數由高到低）。
   * @param {string} game   遊戲代號
   * @param {number} [limit=10]
   * @returns {Promise<Array>} 成績陣列
   */
  async function top(game, limit) {
    if (!game) throw new Error("[Leaderboard] top 需要 game 代號");
    var res = await client()
      .from(TABLE)
      .select("name, seat, score, detail, created_at")
      .eq("game", game)
      .order("score", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(limit || 10);
    if (res.error) throw res.error;
    return res.data || [];
  }

  /**
   * 算某分數在某遊戲中的名次（1 = 第一名）。
   * @param {string} game
   * @param {number} score
   * @returns {Promise<number>} 名次
   */
  async function rankOf(game, score) {
    var res = await client()
      .from(TABLE)
      .select("id", { count: "exact", head: true })
      .eq("game", game)
      .gt("score", score);
    if (res.error) throw res.error;
    return (res.count || 0) + 1;
  }

  global.Leaderboard = { submit: submit, top: top, rankOf: rankOf, _client: client };
})(typeof window !== "undefined" ? window : this);
