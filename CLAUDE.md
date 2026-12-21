# K-Pop 蒐集戰（ktv-game）

整個遊戲是一支 `index.html`，資料存在 Firebase Realtime Database（`ktv-game` 專案），網頁用 GitHub Pages 從 `main` 的根目錄發布：https://cass10635.github.io/ktv-game/

## 規則

- 擁有者同意：改好、在本機測過，可以直接推 `main`，不用開 PR。推上去約半分鐘網址就更新，等於直接上線。
- commit 作者用 `cass10635 <145196825+cass10635@users.noreply.github.com>`（repo 是 public，不要用公司 email）。
- 本機測試不要連正式資料庫：把 Firebase 的三行 `<script>` 換成假的記憶體版本再開本機伺服器測。
- 新增成員時要放兩張圖：`images/<團名>_<成員>.jpg`（原圖），再跑 `bash tools/make-thumbs.sh`：超過 750×1000 的原圖會縮小（有色彩設定檔的先轉 sRGB），並產生 `images/thumbs/` 的小圖。團名的空白換成 `_`，其他非英數字元拿掉（見 `getCardImage`）。

## 決定與待辦

- 2026-11-20：蒐集冊改用 120x120 小圖 + lazy loading，主畫面不再預先畫蒐集冊（以前一登入就下載全部 34 MB 圖片）。大圖（抽卡、點開卡片）仍用原圖。
- 2026-12-08：注音題拿掉幾乎找不到歌的 ㄧㄞ、ㄧㄛ、ㄉㄟ、ㄓㄨㄞ；注音規則不寫（擁有者決定）。任務改成「唱一首【合唱】的歌」。刪掉 `images/kpop` 雜檔。
- 2026-12-08：修掉「突然好想你」「味道」多的字、王妃／手放開／不得不愛開頭的空白；歌詞猜謎拿掉「寶貝」（只有 2 句），換成「龍捲風」。
- 2026-12-08：修煉愛情、成全、分手快樂、溫柔裡直接有歌名的那句，換成擁有者給的新句子。
- 2026-12-08：歌詞句子裡拆開單字的空白（對面的女孩看過來、挪威的森林、分手快樂、咖啡、阿飛的小蝴蝶）拿掉；句與句之間的空白保留。上網核對歌詞做不到：搜尋工具因為著作權不回傳歌詞內容。
- 2026-12-08：歌詞猜謎改成要輸入歌名、答對才能按「挑戰成功」（不做「看答案」）。答案存在 `currentTask.ans`、答對記 `currentTask.ok`；比對不分大小寫、忽略空白和標點。舊的題目沒有 `ans`，`migrateTask` 用那句歌詞回推。
- 2026-12-08：暱稱輸入框限 50 字（`maxlength` + `initGame` 檢查），對齊資料庫規則。照擁有者用 Gemini 核對的結果修正 10 句歌詞（清單在共用資料夾 `K-Pop蒐集戰_歌詞核對清單_20261208.txt`）。
- 2026-12-08：歌詞猜謎每位玩家抽過的句子不再出現（抽到就算），一首歌 3 句都抽過就不再出那首；全部抽完清空重來。記錄放在 `collectLog.lyric`（沿用 collectLog，不用改資料庫規則；`COLLECT_KEYS` 多了 `lyric`，但它不在 `COLLECT_META`）。改了歌詞句子，舊記錄對不上就當沒抽過。
- 2026-12-08：抽題改成權重（`taskWeight`）：一般 1、歌詞猜謎 2、累積型依那一類用過的答案數 0～9 個 2／10～19 個 1／20 個以上 0.5。最近抽到的 3 題下一次不會抽到（`recent`，只記在本機）。擁有者說先試試看，實際玩起來的感覺之後再調。
- 2026-12-08：改小圖後手機會慢一點（以前登入就把原圖全載好）。現在打開網頁就在背景預載全部小圖（約 1 MB，留在 `thumbCache`），蒐集冊拿掉 lazy；抽卡、點開卡片用 `setCardImage` 先顯示小圖（稍微模糊），原圖下載完再換上。
- 2026-12-09：擁有者從 GitHub 網頁上傳了 A2O LITE（9 人）、BESTie（4 人）的圖，檔名有空白，名單裡也還沒有。檔名改成 `A2O_LITE_<成員>.jpg`、`BESTie_U ji.jpg` 改成 `BESTie_U-ji.jpg`，加進 `GIRL_GROUPS`（A2O LITE 的成員名照上傳的大寫），補了小圖。擁有者都從網頁上傳、不會跑 `make-thumbs.sh`：以後看到新上傳的圖，要檢查檔名、名單、小圖這三樣。
- 2026-12-11：擁有者從網頁上傳了 izna 6 人的圖（檔名有空白、兩張是 `.jpeg`），改成 `izna_<成員>.jpg`（空白換 `_`），加進 `GIRL_GROUPS`（成員名照上傳的大寫），縮圖、補小圖。現在共 43 團；團體專屬風格的草稿（`tools/group-theme/`、`DESIGN-BRIEF.md` 的現況表）還是 42 團，沒有 izna，正式做風格時要補。副檔名也要檢查：遊戲只認 `.jpg`。
- 2026-12-11：(G)I-DLE 改名，顯示成 `i-dle*`（先用 i-dle；風格包第二版的團名有星號，擁有者要全部統一加星號）。只改畫面上的名字：`GROUP_DISPLAY_NAME` + `groupLabel()`（抽卡結果、重複卡小標、蒐集冊團名、點開卡片）；`GIRL_GROUPS` 的 key、圖檔 `GIDLE_*.jpg` 不改，因為玩家存檔的卡片 key 是「團名_成員」，改了卡片會不見。以後有團改名照這個做。這團新上傳的照片檔名一樣要用 `GIDLE_<成員>.jpg`（遊戲用舊名找圖）。風格包那邊 convert.py 會把 `i-dle`／`g-i-dle` 對回 `(G)I-DLE`／`g-g-i-dle`。擁有者已請做風格包的 AI 重新設計這團。
- 2026-12-21：淺色系風格的累積型題目（數字／動物／姓氏／顏色／植物）挑戰頁、結算頁原本還是深色面板，在 `fixes.css` 改淡色（寫死的灰字改成 class：`collect-rule`、`collect-empty`、`collect-preview.empty`）。「我的風格」視窗上面加固定的「返回主畫面」（在挑戰、結算頁打開的是「返回題目」，只關視窗）。挑戰頁加小重骰 `rerollPart`：注音題只換注音、歌詞題只換一句歌詞（答對紀錄清掉），一樣消耗 1 位隨機歌手；累積型不提供（擁有者決定）。預覽網址可加 `&task=<題目文字的一部分>` 指定題目（`view=task`、`view=settle`）。
- 給使用者看圖的白板（Artifact，UIC-GITA 2026-12-09 開）：https://claude.ai/artifact/J2EeTqmd32qsUzrxgbtQxM 。放原圖縮小的畫質對照（原圖／750×1000／600×800）。

- 2026-12-09：手機實測點開卡片會明顯先模糊一段才出現原圖。擁有者選了把原圖縮到 750×1000 以內（對照圖在上面的白板）：216 張縮小，36 MB → 23 MB；Display P3、Adobe RGB 的先轉成 sRGB 再拿掉設定檔。`make-thumbs.sh` 也會縮新上傳的原圖。
- 2026-12-09：`setCardImage` 改成：原圖下載過（`fullCache`）就直接顯示；沒有的話先空白，0.3 秒（`THUMB_DELAY_MS`）內原圖到了就直接顯示，還沒到才放模糊的小圖，小圖貼上緣（`object-position: top center`）讓換成原圖時位置比較接近。蒐集冊的卡片手指一按下（`pointerdown`）就開始下載原圖。

- 2026-12-09：手機再測：不會先模糊了，但點開還是會卡一下才出現原圖。擁有者選了「登入後在背景預載已擁有卡片的原圖」（`preloadOwnedFull`：登入 1.5 秒後開始，一次 3 張，留在 `fullCache`）。另一個選項「蒐集冊捲到哪預載到哪」沒選。流量：只抓已擁有的，全部擁有約 23 MB；圖存在瀏覽器快取，GitHub Pages 固定 `max-age=600`。擁有者手機實測：點開很快，圖片載入這件事結案。

- 外觀風格的白板（Artifact，UIC-GITA 2026-12-09 開）：https://claude.ai/artifact/9npFhuDqw7LZf5HstEKQMY 。三個方向套在真的畫面上的截圖：A 霓虹包廂、B 偶像小卡冊、C 專輯封面。

- 2026-12-11：團體專屬風格正式上線（擁有者同意）。集滿一團解鎖那團風格：按「收進口袋」後剛集滿就跳解鎖視窗（`checkNewUnlocks`，「現在換上／之後再說」）；點右上角 👑 數字開「我的風格」（`openThemeModal`：預設風格在最上面、已解鎖可換、未解鎖灰色寫還差幾張）；蒐集冊集滿的團名旁有「換上風格」／「使用中」。以前就集滿的玩家登入後提示一次去哪換（本機 `themeHint`）。
  - 選的風格只存本機（`lsWrite('theme', 團名)`），不存資料庫：資料庫規則的玩家欄位是白名單、其他欄位 `.validate: false`，加 `theme` 會讓整筆存檔失敗。要跨裝置記得，要擁有者在 Firebase 規則加 `"theme": {".validate": "newData.isString()"}`，再改成存玩家資料。擁有者決定先只存本機（2026-12-11），不改規則。
  - 遊戲載入 `theme/theme.js`（defer；`theme.css` 第一次換上風格才載）。這兩個檔是 `tools/group-theme/build-theme.py` 產生的（themes.css + pack43 的 CSS、fixes.css；icons、themes-data、logos、ui-icons、theme-engine），會順便把 `index.html` 裡的 `?v=` 換成內容雜湊（GitHub Pages 快取 600 秒）。改了 `tools/group-theme/` 底下的東西要重跑再 commit `theme/`。
  - `GroupTheme.apply(團名)`／`clear()` 換風格不用重新整理（登出是 `location.reload()`）；表情符號圖示可以換回（`UIIcons.on/off`）。預設用團名字樣（有 LOGO SVG 的團）。登入比風格檔快時 `initMyTheme` 會等它載完再套。
  - 結算頁的歌手輸入列、輸入框風格包沒設計，淺色系的團在 fixes.css 改成白底。

### 待辦（2026-12-09 更新，下一次從這裡接著做）

- 換外觀風格（2026-12-09 討論中）：方向是「集滿一團解鎖那團的專屬風格」，以 B 偶像小卡冊為共用版型，每團只換主色、副色，主畫面加成員照片橫幅。42 團的預覽在外觀風格白板下半部。草稿：`tools/group-theme/group-colors.json`（每團 c1／c2、依據：官方／應援／推測）、`tools/group-theme/theme-group-draft.css`（用 CSS 變數 `--g1`、`--g2`）。還沒進 `index.html`。
  - 只換顏色，擁有者覺得「大同小異沒什麼特殊性」。改成每團有自己的版型、字型、背景圖案、飄動小圖案、粉絲名稱號，先做了 4 團樣品（aespa 科幻金屬、BLACKPINK 黑色專輯、TWICE 糖果小卡、MAMAMOO 蘿蔔趣味），在白板最下面。草稿：`tools/group-theme/samples-4groups.css`、`samples-4groups.js`（body 加 `th-<團>` class）。等擁有者看樣品。
  - 擁有者看了 4 團樣品說有趣，要每團參考自己的作品（例：NewJeans 用兔子），團名字型參考專輯或 LOGO 的字體感覺。做法：每團查了粉絲名、作品裡的代表物、LOGO 字體風格（`tools/group-theme/research/`），團名用感覺接近的 Google Fonts（不照抄 LOGO 字形），圖案自己畫（`icons.js`，71 個）。42 團分到 8 種版型（`themes.css`：cyber／album／candy／sticker／dreamy／y2k／street／retro），每團設定在 `themes-data.js`（`why` 寫參考了哪些作品），`theme-engine.js` 套用。測試頁網址參數 `?gt=<團名>`。2026-12-09：42 團截圖放在外觀風格白板最下面（e107～e192），等擁有者看。擁有者接著要表情符號圖示和主畫面歌手外框也換：`ui-icons.js` 把 🎤📕☁️🃏♻️📊👑🎲✨ 換成自己畫的圖示（剪影用 CSS mask，顏色、效果由各版型決定），歌手名冊外框保留男藍／女粉／團體綠三色、造型跟著版型（`themes.css` 最後兩段）。白板上 42 團的圖已換新版，8 種版型放大對照在最下面（e193～e196）。
  - 本機預覽：先跑 `python3 tools/group-theme/build-theme.py`（打包成遊戲用的 `theme/`），再 `bash tools/group-theme/preview/make-preview.sh <資料夾>` 建測試頁（換成假的 Firebase、用 repo 的 `theme/`），開 `python3 -m http.server 8765 --bind 127.0.0.1 --directory <資料夾>`，網址 `?view=home|book|card|task|settle|draw|themes|unlock&gt=<團名>`（`&logo=0` 不用字樣；`&check=clear` 測換回預設有沒有清乾淨、`&check=newunlock` 測集滿跳解鎖視窗，結果在 body 的 `data-check`）。43 團截圖：`VIEWS="home book card task settle draw" bash <資料夾>/shotall.sh`。
  - 換風格入口：照 2026-12-09 的提案做了（見上面 2026-12-11 正式上線那條）。擁有者不要在沒集滿的團名旁加「集滿解鎖」提示（2026-12-11）。
  - 預覽截圖用無頭 Chromium：`--virtual-time-budget`（不要用 `--timeout`，它會中斷載入），每次用新的 `--user-data-dir`（不然會讀到上次的本機紀錄、跳出還原提示）。
  - 團體 LOGO：已說明風險（商標與著作權，跟成員照片同一類；最可能的後果是權利人向 GitHub 檢舉、要求下架）。要放的話由擁有者自己找檔案、上傳到 `images/logos/`，有 LOGO 就顯示，沒有就顯示團名。Claude 不自己上網下載 LOGO。
  - 2026-12-10：擁有者要請別的 AI 設計各團風格，寫了給 AI 的設計說明 `tools/group-theme/DESIGN-BRIEF.md`（遊戲背景、可改的選擇器、8 種版型、限制、交回格式、42 團現況表）。交回的「風格包」= JSON 設定（同 `themes-data.js` 欄位）＋選填的新圖示 SVG、團名字樣 SVG、專屬 CSS（以 `body.g-<代號>` 開頭）。`theme-engine.js` 已會加 `g-<代號>` class；SVG 裡的 `{c1}`／`{c2}` 色彩代換、團名字樣 SVG 還沒接，收到第一份風格包時再做。改了版型、選擇器或欄位，要同步改這份說明。擁有者要求說明裡不提版權、授權（2026-12-10），之後改這份說明不要加回去；LOGO、字型的風險擁有者已經知道。
  - 2026-12-11：別的 AI 交回 43 團風格包（共用資料夾 `kpop_ktv_43_themes_pack.zip`，含 izna），原檔放 `tools/group-theme/pack43/original/`。它沒照 DESIGN-BRIEF 的 8 種版型，是每團一整套 CSS，所以接法是：`pack43/convert.py` 轉成 `themes-data.js`（base 一律 `pack`＝不套共用版型）、`themes-43.css`（沒加範圍的選擇器補 `body.th`、`.panel-box` 換成遊戲的區塊）、`icons.js`、`logos.js`；接進遊戲才出現的問題修在 `pack43/fixes.css`（convert.py 不會蓋掉）。convert.py 也替每團算對比夠的強調色 `hl`、按鈕底色 `c1s`、淺／深底（`bg-light`／`bg-dark`），`theme-engine.js` 會套。預覽見上面「本機預覽」，網址加 `&audit=1` 跑文字對比檢查（結果寫在 body 的 `data-audit`）。43 團截圖在外觀風格白板 e197～e291，字樣模式在最下面。字樣品質落差大（4minute、FIFTY FIFTY、Girls' Generation、MAMAMOO、Hearts2Hearts、(G)I-DLE 等約 10 團看不出或畫錯），建議預設用文字、好的再開。風格包裡的成員名單是舊的，沒用到。2026-12-11 已做進 `index.html`（見「決定與待辦」2026-12-11 正式上線那條）。擁有者要請那個 AI 修改：問題和我們的修正寫成 `pack43/FEEDBACK-20261211.md`（同一份放共用資料夾 `K-Pop蒐集戰_風格包修改清單_20261211.md`），請它保持檔案格式、JSON 可選填 `hl`、`c1s`（convert.py 有給就照用）、字樣可用 `{{c1}}`／`{{c2}}`（theme-engine.js 會換）。新版交回後：放進 `original/`、跑 convert.py、重拍截圖，對照清單檢查。2026-12-11 15:00 第二版交回、已換上：CSS 格式、`hl`／`c1s`、IVE 拱門照片、MEOVV 稱號外框、NewJeans REC 都改好（fixes.css 拿掉 NewJeans 那條）；字樣只重畫 Hearts2Hearts、i-dle（README 說 4minute、TWICE 也改了，但檔案沒變），其他 7 團沒動；i-dle 的 `display` 是 `i-dle*`，擁有者決定遊戲裡全部用 `i-dle*`。4minute、TWICE 字樣模式在 fixes.css 把字樣框加高到 92px（頭貼不縮小）。其他 7 團字樣（FIFTY FIFTY、Girls' Generation、MAMAMOO、NMIXX、LE SSERAFIM、KISS OF LIFE、NewJeans）擁有者覺得有特色、看得懂，不改（2026-12-11）。截圖在外觀風格白板 e292～e300。

- 團體風格上線後還沒做（2026-12-11，擁有者說下次再做）：
  - 用手機實際玩一次：換上風格會不會卡、耗電（飄動小圖案、每 0.3 秒檢查字樣大小），字型會不會先閃成別的字，集滿時解鎖視窗有沒有跳出來。
  - i-dle* 等另一個 AI 重新設計，交回後放進 `pack43/original/`、跑 convert.py、build-theme.py、重拍截圖。
  - 診斷視窗（`diag-modal`）在風格底下沒截圖檢查。
  - `DESIGN-BRIEF.md` 還寫 42 團、沒有 izna，要再請 AI 做新團前先更新。
  - 早期草稿（`group-colors.json`、`theme-group-draft.css`、`samples-4groups.*`、8 種版型的 `themes.css`／`themes-data.js` 舊版）遊戲沒用到，刪不刪等擁有者決定。（注意 `themes.css` 還被 build-theme.py 打包進去，刪前先確認。）
- 抽題權重試用中：擁有者玩過之後看哪種題目太多或太少再調（`LYRIC_WEIGHT`、`taskWeight` 的 10／20 門檻、`RECENT_TASK_COUNT`）。
- 歌詞核對：擁有者用共用資料夾的清單問 Gemini，結果放共用資料夾，Claude 照著改。清單裡 10 句（Gemini 修正過的）是舊的，要新版再產生。
- 先放著（擁有者 2026-12-08 決定）：身分只靠暱稱＋房號，資料庫規則讓任何匿名登入者都能寫任何玩家。要改 Firebase 規則和登入方式。
- 不做（擁有者決定）：「歌名字數」題配冷門注音很難答，抽到算衰。
- 2026-12-11：擁有者決定拿掉標題的版本號（分頁標題、登入頁大標題原本是「V74」）。本機存檔 key 的 `v73_`／`v70_` 不是版本號顯示，不能改（改了讀不到舊存檔）。
