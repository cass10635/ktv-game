# K-Pop 蒐集戰｜43 組女團完整風格包（2026-12-11 實機修訂版）

本壓縮包維持原有 6 個檔案與資料結構，可直接交給遊戲轉檔程式讀取。

## 檔案清單
1. `themes_43_groups.json` — 全部 43 團完整設定；本次新增選填欄位 `hl`（38 團，強調色，與底色對比 >= 5:1）與 `c1s`（7 團，主色當底放字時的深階底色，對比 >= 4.5:1）。`(G)I-DLE` 保留原 key `g-i-dle` 以維持轉檔相容，顯示字樣已更新為改名後的 `i-dle*`。
2. `themes_43_groups.css` — 全部 43 團專屬樣式表；已移除 `@import` Google Fonts 與預覽器專用 `.compare-box*`，`.panel-box` 全數替換為 `#card-stat-box, #ranking-box, .home-singer-section`，所有共用規則均加上 `body.th` 作用域並補上 `body.th` 底紋背景宣告。
3. `group_logos_43.json` — 全部 43 團純路徑 SVG 團標（無 `<text>`）；本次更新 `4minute`、`twice`、`hearts2hearts`（補齊左右 HEARTS 字母）與 `g-i-dle`（改名後 `i-dle*` 五芒星號官方風格）。
4. `group_icons_all.json` — 全套 24×24 雙色 SVG 小圖示模板（維持 `{{c1}}`、`{{c2}}` 佔位）。
5. `ktv_theme_preview.html` — 離線獨立互動預覽器。
6. `README.md` — 本說明文件。

## 本次實機視覺修正重點
- **IVE 拱門卡片（方案 A）**：`.card-big-img` 同步加上 `border-radius: 118px 118px 14px 14px`，讓照片區本身形成完整拱門鏡框。
- **MEOVV 粉絲稱號小標（`.fan-badge`）**：改為 `#0A0A0C` 黑底搭配 `#E10600` 鮮紅外框與白字。
- **NewJeans `● REC`**：改定位於照片左上角（`top: 24px; left: 24px`），採半透明黑底膠囊搭配 `#FF5C7A` 字色。
