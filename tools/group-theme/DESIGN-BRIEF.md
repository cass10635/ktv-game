# K-Pop 蒐集戰：團體專屬風格設計說明（給 AI 設計師）

> 這份是給 AI 讀的設計需求。請照「交回格式」一次交一個團的「風格包」，交回來的東西會由另一個 AI 接進遊戲、在手機畫面測過才上線。
> 遊戲網址：https://cass10635.github.io/ktv-game/ 　程式（public）：https://github.com/cass10635/ktv-game ，風格草稿在 `tools/group-theme/`。

## 1. 這是什麼遊戲

- 朋友在 KTV 玩的網頁遊戲，全部是繁體中文。玩家抽「唱歌挑戰任務」（例：唱一首合唱的歌、歌詞猜歌名），完成就抽一張女團成員的小卡。
- 共 42 個 K-Pop 女團（名單在第 9 節）。**集滿一團所有成員，就解鎖那一團的專屬風格**：整個遊戲換成那團的配色、字型、背景圖案、飄動的小圖示，主畫面上方多一條那團的橫幅。玩家可以在已解鎖的風格之間切換，也可以換回預設風格。
- 所以風格是**獎勵**：要讓那團的粉絲一看就知道「這是我們家的」，而且跟別團看起來明顯不一樣。只換顏色不夠（擁有者看過、覺得大同小異），要有版型、字型、圖案上的個性。
- 玩家幾乎都用**手機直式**，畫面寬約 360–430px。設計以手機為準。

## 2. 畫面上有什麼（CSS 能改的地方）

不能改 HTML 結構、不能改文字、不能加功能；只能用下面的 class／id 加 CSS。原本的樣式有很多行內 `style`，所以覆蓋時要加 `!important`。

**主畫面 `#page-home`**

| 選擇器 | 是什麼 |
|---|---|
| `.header` | 最上面一條：玩家暱稱 `#display-name`、集滿團數 `.score-display`（例「3 👑」） |
| `.sb`、`.sb-label`、`.sb-name`、`.sb-faces img` | 專屬橫幅（風格開了才有）：上面一行小字標語、團名大字、成員小頭像（最多 12 張，38×38） |
| `.fan-badge` | 暱稱後面的粉絲名稱號（例「BLINK」） |
| `.home-singer-section`、`.tag-display.m / .f / .g` | 歌手名冊：唱過的歌手標籤。**男歌手藍、女歌手粉、團體綠，這三色的分別一定要保留**（可以換造型，顏色用變數 `--tc`） |
| `.btn-singer-ex` | 「兌換歌手」按鈕（會閃動提示） |
| `#card-stat-box` | 卡片統計 |
| `.btn-task` | 主要按鈕「🎤 抽取挑戰任務」 |
| `.btn-book` | 「📕 開啟成員蒐集冊」 |
| `.btn-sec` | 次要按鈕（備份到雲端、回到目前題目） |
| `#ranking-box` | 排行榜 |

**挑戰畫面 `#page-challenge`**：`.task-box`（題目框）、`.btn-main`（挑戰成功）、`.btn-sec`。

**蒐集冊 `#page-book`**：`#book-summary`（總進度）、`.group-section`（一團一區，集滿的多一個 `.group-complete`）、`.group-name`（團名）、`.member-card`（成員小卡格子，擁有的多一個 `.owned`）、`.card-thumb`（小卡圖）。

**點開卡片／抽到卡片**：`.card-view-content`（放大的卡片框）、`.card-big-img`、`.card-big-name`（成員名）、`.card-big-group`（團名）、`.draw-card-wrap`（抽卡結果，新卡多 `.is-new`）。

**介面圖示**：按鈕上的表情符號（🎤📕☁️🃏♻️📊👑🎲✨）會換成單色剪影圖示 `.ti`，顏色由 `--ti-fill` 決定（可以是純色或漸層）。

## 3. 風格怎麼套上去（技術方式）

開了某團的風格時，`<body>` 會加上這些 class 和 CSS 變數：

- `th`（有開風格）、`b-<版型>`（8 種版型之一，見第 4 節）、`fx-<動畫>`、`g-<團的代號>`（代號見第 9 節表格）。
- 變數：`--c1` 主色、`--c2` 副色、`--c1-ink` / `--c2-ink`（放在主色／副色上的文字色，程式依亮度自動算黑或白）、`--c1-deep` / `--c2-deep`（深一階）、`--bg` 底色、`--ink` 文字色、`--nf` 團名字型、`--motif` 背景圖案（SVG 磚）。
- 團名字型只用在 `.sb-name`、`.group-name`、`.card-big-name`；其他中文字一律 Noto Sans TC（`sticker` 版型另用霞鶩文楷 LXGW WenKai TC、`retro` 另用 Noto Serif TC）。
- 飄動小圖案：在畫面最底層放 N 個小圖示，依 `fxAnim` 動：`fall` 往下掉並旋轉、`rise` 往上飄、`drift` 原地晃、`twinkle` 閃爍。
- 背景圖案：同一個圖示斜放兩個、做成 96×96 的磚鋪滿背景，透明度 `moOp`（預設 0.14）。

## 4. 現有的 8 種版型

每團先選一個最接近的版型，再用自己的 CSS 加個性（第 6 節的 4）。

| `base` | 感覺 | 底色 | 特徵 |
|---|---|---|---|
| `cyber` | 科幻、金屬 | 深色 | 霓虹光暈、切角按鈕、漸層邊框、銀色金屬字 |
| `album` | 黑色專輯 | 黑底 | 直角、粗色條、錯位色塊陰影、頭像黑白 |
| `candy` | 糖果 | 淺色 | 圓角、膠囊按鈕、按鈕下方有一層色塊 |
| `sticker` | 貼紙、手帳 | 奶油底 | 粗黑框、微微歪斜、手寫感中文字 |
| `dreamy` | 夢幻 | 粉彩漸層 | 霧面玻璃、柔光、細框 |
| `y2k` | Y2K | 格線底 | 亮面泡泡按鈕、全像漸層、黑細框 |
| `street` | 街頭 | 深色 | 膠帶、斜切、硬陰影 |
| `retro` | 復古 | 紙張 | 雙線框、襯線字、懷舊色調 |

要做完全不同的版型也可以：選一個最接近的當底，其他全部用專屬 CSS 蓋掉。

## 5. 一定要遵守

1. **手機看得清楚**：文字和底色的對比至少 4.5:1（大字 3:1），按鈕上的字也算。圖案、飄動小圖示不能蓋到文字、讓字看不清楚。
2. **功能元件不能藏起來**：不要對按鈕、名冊、卡片用 `display:none`、`visibility:hidden`、`opacity:0`，也不要讓它們被擋住點不到。
3. **歌手名冊三色**：男藍（`.tag-display.m`）、女粉（`.f`）、團體綠（`.g`），一眼要分得出來。用 `var(--tc)` 拿到那一類的顏色。
4. **CSS 一律以 `body.g-<代號>` 開頭**，不能影響其他團和預設風格。不要改 `.fx-layer` 的 `pointer-events:none`。
5. **手機效能**：飄動圖案最多 20 個；動畫只動 `transform`、`opacity`；`backdrop-filter`、大範圍 `filter: blur()` 少用（最多一兩個區塊）。
6. **字型**：只能用 Google Fonts 上有的字型（寫字型名稱就好，例 `Bagel Fat One`），或 SIL OFL 這類允許放上網站的免費字型（附下載網址和授權名稱）。付費字型、授權不明的字型不行。中文字要用有繁體中文的字型。
7. **不連外部網址**：圖案一律用 SVG 程式碼交回，不要 `<image href="http…">`、不要 `@import` 其他網址（Google Fonts 除外，由程式自己載）。
8. **不用照片**：成員照片遊戲裡已經有，風格包裡不要放照片或 AI 生成的人像。
9. **LOGO 和版權**：團名字樣可以參考那團 LOGO 或專輯字體的「感覺」自己設計；像到什麼程度由擁有者決定。**不要直接交官方 LOGO 原檔或描出來的 LOGO**：要放官方 LOGO 的話，擁有者會自己上傳。圖案參考那團的作品（MV 道具、應援棒、粉絲名的由來），但要自己畫，不要用官方插圖。
10. **SVG 規則**：小圖示 `viewBox="0 0 24 24"`，扁平、2–3 個色塊、每個 2 KB 以內；不要有 `<text>`（手機上不一定有那個字型）、不要有 `<script>`、事件屬性或外部連結。顏色可以寫 `{c1}`、`{c2}`，會自動換成主色、副色。

## 6. 交回格式（一個團一份）

請照下面的格式交，每一段用一個 code block 包起來，方便複製。

### 1）設定（JSON）

```json
{
  "group": "NewJeans",
  "base": "y2k",
  "c1": "#3B5BA9",
  "c2": "#F6B8C8",
  "font": "Bagel Fat One",
  "fw": "",
  "display": "",
  "fan": "Bunnies",
  "tagline": "兔子們的 Ditto",
  "fx": "bunny",
  "fxAnim": "drift",
  "fxN": 12,
  "fxSize": [16, 30],
  "fxA": "#8FB4E8",
  "fxB": "#F6B8C8",
  "motif": "camcorder",
  "moA": "",
  "moOp": 0.14,
  "why": "兔子（粉絲名、應援棒）、Ditto 的攝影機、牛仔藍"
}
```

| 欄位 | 必填 | 說明 |
|---|---|---|
| `group` | 是 | 團名，要跟第 9 節表格的團名一字不差 |
| `base` | 是 | 8 種版型之一 |
| `c1`、`c2` | 是 | 主色、副色（`#RRGGBB`） |
| `font` | 是 | 團名用的 Google Fonts 字型名稱 |
| `fw` |  | 字重，例 `700`、`900`；空白用預設 |
| `display` |  | 橫幅上要顯示的團名寫法跟 `group` 不同時才填（例 BabyMonster 顯示成 `BABYMONSTER`） |
| `fan` | 是 | 粉絲名，顯示成暱稱後面的稱號。查不到就寫「粉絲」 |
| `tagline` | 是 | 橫幅上的一句標語，繁體中文 15 字以內，可以夾英文歌名 |
| `fx` | 是 | 飄動小圖案：第 8 節現有圖示的名稱，或第 2）段新畫的圖示名稱 |
| `fxAnim` | 是 | `fall`／`rise`／`drift`／`twinkle` |
| `fxN`、`fxSize` |  | 個數（最多 20）、大小範圍（px），預設 12 個、16–30 |
| `fxA`、`fxB` |  | 飄動圖案的兩個顏色，預設用 `c1`、`c2` |
| `motif` | 是 | 背景圖案的圖示名稱（同 `fx` 的規則） |
| `moA`、`moOp` |  | 背景圖案的顏色、透明度（0.05–0.2） |
| `why` | 是 | 參考了哪些作品（MV、專輯、應援棒、粉絲名由來），一行 |

### 2）新圖示（SVG，選填）

第 8 節沒有合適的圖示才畫。名稱用英文小寫，例：

```svg
<!-- name: carrot -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="…" fill="{c1}"/>
  <path d="…" fill="{c2}"/>
</svg>
```

### 3）團名字樣（SVG，選填）

不想用 Google Fonts、想要特別設計的團名字樣時才交。規則：

- 文字全部轉成路徑（不能有 `<text>`），30 KB 以內。
- 寬高比大約 4:1 到 8:1；橫幅上會顯示成高約 46px、寬最多約 330px。
- 會放在 `.sb` 橫幅上，請說明橫幅底色是什麼，確定看得清楚。需要的話交一深一淺兩個版本（`logo-light`、`logo-dark`）。
- 顏色可以用 `{c1}`、`{c2}`。

### 4）專屬 CSS（選填，建議要有）

讓這團跟同版型的其他團不一樣的地方。每一行都要以 `body.g-<代號>` 開頭：

```css
body.g-newjeans .sb { border-radius: 24px !important; background: linear-gradient(135deg, var(--c1), var(--c2)) !important; }
body.g-newjeans .member-card.owned { box-shadow: 0 0 0 2px var(--c1), 4px 4px 0 var(--c2) !important; }
body.g-newjeans .btn-task { border-radius: 999px !important; }
```

可以用：第 3 節的變數、`color-mix()`、`@keyframes`（名稱要加團的代號當前綴，例 `@keyframes newjeans-bounce`）、`::before`／`::after` 裝飾。

### 5）設計說明（文字）

3–5 行：整體概念、參考了哪些作品、主畫面／蒐集冊／卡片各自哪裡最有特色。

## 7. 好的風格長什麼樣

- 粉絲認得出來：用那團的代表物（應援棒造型、MV 道具、粉絲名由來），不是隨便放星星愛心。例：NewJeans 用兔子和 Ditto 的攝影機、aespa 用 Supernova 爆炸星和 Black Mamba 的蛇、BLACKPINK 用愛心槌。
- 跟別團分得開：同版型的兩團，靠字型、圖案、專屬 CSS 拉開差距。
- 不要太吵：飄動圖案是點綴，主角還是按鈕和卡片。背景圖案要淡。
- 卡片是重點：點開卡片（`.card-view-content`）和蒐集冊集滿的格子（`.member-card.owned`），是最值得做出特色的地方。

## 8. 現有的小圖示（可以直接用名稱）

star, sparkle, heart, candy, radish, bunny, snake, bell, hammer, drop, discoball, ring, sneaker, cake, hat, flame, gem, qcard, lion, whale, wave, dice, horns, baseball, chain, teddy, bubble, panda, lips, blossom, cat, wings, cupid, halo, card, crown, lollipop, stopwatch, mirror, volume, drum, gradcap, butterfly, umbrella, cassette, prism, bolt, magnet, tooth, supernova, pixel, camcorder, cookie, icecream, popsicle, note, moon, piano, clover, rose, cloud, shell, key, bow, planet, leaf, snowflake, mic, sun, letter, cherry

## 9. 42 團與目前的草稿

目前每團都有一份草稿（下表），可以在這個基礎上改，也可以整個重新設計。「代號」是專屬 CSS 要用的 class。

| 團名（`group`） | 代號 | 粉絲名 | 版型 | 主色 / 副色 | 團名字型 | 飄動 / 背景圖案 | 參考 |
|---|---|---|---|---|---|---|---|
| BLACKPINK | `g-blackpink` | BLINK | album（黑色專輯） | #F7A7C0 / #ffffff | Anton | hammer / heart | 愛心槌（應援棒）、粉黑配色、粗體窄字 |
| aespa | `g-aespa` | MY | cyber（科幻） | #8E5CFF / #5CE1E6 | Audiowide | supernova / snake | Supernova 爆炸星、Black Mamba 的蛇、未來感幾何字 |
| IVE | `g-ive` | DIVE | dreamy（夢幻） | #D6336C / #C9A0DC | Playfair Display | drop / discoball | LOVE DIVE 水滴、After LIKE 迪斯可球、優雅襯線字 |
| NewJeans | `g-newjeans` | Bunnies | y2k（Y2K） | #3B5BA9 / #F6B8C8 | Bagel Fat One | bunny / camcorder | 兔子（粉絲名、應援棒）、Ditto 的攝影機、牛仔藍 |
| ITZY | `g-itzy` | MIDZY | street（街頭） | #FF2D95 / #FFE600 | Rubik Mono One | ring / sneaker | 光環應援棒、SNEAKERS 球鞋、霓虹粉黃 |
| LE SSERAFIM | `g-le-sserafim` | FEARNOT | album（黑色專輯） | #7BA4DB / #ffffff | Syncopate | gem / hat | 官方 Fearless Blue、UNFORGIVEN 牛仔帽、寶石（應援棒）、寬字距 |
| (G)I-DLE | `g-g-i-dle` | Neverland | street（街頭） | #FF1F4B / #9B5FDF | Poppins | qcard / lion | 官方霓虹紅＋紫、Queencard 皇后牌、LION 獅子 |
| NMIXX | `g-nmixx` | NSWER | sticker（貼紙） | #4AA8F0 / #0A2A5E | Unbounded | whale / wave | 鯨魚（應援棒）、AD MARE 海浪、DICE 骰子 |
| BabyMonster | `g-babymonster` | MONSTIEZ | street（街頭） | #E10600 / #39FF88 | Dela Gothic One | horns / chain | 惡魔角（應援棒）、WE GO UP 鎖鏈、紅黑＋螢光綠 |
| TWICE | `g-twice` | ONCE | candy（糖果） | #FF5FA2 / #FCC89B | Fredoka | candy / lollipop | 官方杏桃＋霓虹洋紅、糖果棒應援棒、CANDY POP |
| ILLIT | `g-illit` | GLLIT | dreamy（夢幻） | #F27BB0 / #B79CFF | DynaPuff | magnet / cat | Magnetic 磁鐵、借來的貓、魔法少女粉紫 |
| Red Velvet | `g-red-velvet` | ReVeluv | candy（糖果） | #C8102E / #F6A5B8 | Cherry Bomb One | icecream / cherry | Ice Cream Cake、杯子蛋糕應援棒、紅絲絨 |
| MEOVV | `g-meovv` | PAWMPAWM | album（黑色專輯） | #ffffff / #E10600 | Archivo Black | cat / cat | MEOW 黑貓、MY EYES OPEN VVIDE、黑白配色 |
| QWER | `g-qwer` | BAWIGE | sticker（貼紙） | #FF8FB1 / #6EC6FF | Lilita One | blossom / note | 樂團（音符）、Algorithm's Blossom 櫻花、鍵盤方塊字 |
| IZ*ONE | `g-iz-one` | WIZ*ONE | dreamy（夢幻） | #E0457B / #A99BD8 | Montserrat Alternates | rose / sparkle | La Vie en Rose 玫瑰、Violeta 紫、幾何字 |
| Gfriend | `g-gfriend` | Buddy | retro（復古） | #00ABC0 / #5F4B8B | Quicksand | butterfly / moon | 官方 Scuba Blue＋Ultra Violet、Navillera 蝴蝶、月夜 |
| EXID | `g-exid` | LEGGO | retro（復古） | #C94C82 / #7474C1 | Bebas Neue | moon / lips | 官方 Eclipse 色組（月蝕）、Hot Pink 唇印、粗體窄字 |
| Girls' Generation | `g-girls-generation` | SONE | retro（復古） | #E88AA3 / #D4AF37 | DM Serif Display | heart / crown | 粉絲色珍珠粉、愛心應援棒、國民女團的皇冠、經典襯線字 |
| tripleS | `g-triples` | WAV | cyber（科幻） | #1E90FF / #FF5BAC | Space Grotesk | heart / card | Objekt 數位小卡、heartS 應援棒、成員色 |
| fromis_9 | `g-fromis-9` | flover | candy（糖果） | #4FC39A / #F7C6C7 | Nunito | bubble / blossom | 粉絲色薄荷＋腮紅粉、flover 花、LIKE YOU BETTER 汽水泡泡 |
| FIFTY FIFTY | `g-fifty-fifty` | TWENY | dreamy（夢幻） | #EE7FAA / #A88FD6 | Fredoka | cupid / star | Cupid 愛心箭、Starry Night 星星、粉色 |
| KISS OF LIFE | `g-kiss-of-life` | KISSY | album（黑色專輯） | #E0115F / #D4AF37 | Shrikhand | lips / sparkle | 唇印、Midas Touch 金色、黑色愛心應援棒 |
| STAYC | `g-stayc` | SWITH | candy（糖果） | #FF5CA8 / #A98BFF | Rubik Bubbles | star / teddy | 星星應援棒、Teddy Bear 小熊、Bubble 泡泡字 |
| APINK | `g-apink` | Pink Panda | sticker（貼紙） | #FF4F8B / #ffffff | Dancing Script | panda / blossom | 熊貓（粉絲名、應援棒）、Pink Blossom 花、草莓粉 |
| MAMAMOO | `g-mamamoo` | MOOMOO | sticker（貼紙） | #6CC24A / #E8B23A | Righteous | radish / piano | 蘿蔔應援棒、Piano Man 琴鍵、復古粗體字 |
| CLC | `g-clc` | Cheshire | album（黑色專輯） | #FFC901 / #800B47 | Cinzel | cat / horns | 柴郡貓（粉絲名）、Hobgoblin 角、Black Dress、優雅大寫 |
| AOA | `g-aoa` | Elvis | dreamy（夢幻） | #C9A25A / #EE9AAE | Cinzel Decorative | wings / halo | Ace of Angels 天使翅膀、光環、Heart Attack 粉 |
| 2NE1 | `g-2ne1` | Blackjack | street（街頭） | #FF1A8C / #F5C400 | Bungee | crown / card | Blackjack 撲克牌、I Am the Best 皇冠、熱粉＋黑 |
| 4minute | `g-4minute` | 4NIA | cyber（科幻） | #9B6FC8 / #E0E0EA | Russo One | stopwatch / volume | 官方珍珠紫、4 分鐘碼錶、Volume Up 音量格 |
| After School | `g-after-school` | Play Girlz | retro（復古） | #1F2A5A / #C9A44C | Oswald | drum / gradcap | Bang! 鼓號隊（藍金）、畢業制度學士帽 |
| I.O.I | `g-i-o-i` | ANGDUNGI | y2k（Y2K） | #FF7DB0 / #7FD6E8 | Baloo 2 | butterfly / umbrella | Chrysalis 蝴蝶、Downpour 雨傘、Produce 101 粉 |
| f(x) | `g-f-x` | MeU | y2k（Y2K） | #6E7FBF / #F7A8C4 | Major Mono Display | bolt / cassette | Pink Tape 卡帶、Electric Shock 閃電、粉絲色長春花藍、數學式等寬字 |
| KARA | `g-kara` | Kamilia | y2k（Y2K） | #E9846F / #F7C6A3 | Baloo 2 | star / sneaker | 官方珍珠桃、Jumping 星星、STEP 球鞋 |
| Miss A | `g-miss-a` | Say A | album（黑色專輯） | #D7263D / #C9A227 | Bebas Neue | lips / heart | Bad Girl Good Girl 黑白紅、Hush 唇、Touch 愛心 |
| SISTAR | `g-sistar` | STAR1 | candy（糖果） | #E0218A / #2EC4E6 | Pacifico | star / sun | 官方珍珠紫紅、夏天太陽海水、STAR1 星星、夏日手寫字 |
| T-ara | `g-t-ara` | Queen's | retro（復古） | #B8922E / #F6D32D | Cinzel | crown / discoball | Tiara 皇冠、Roly-Poly 迪斯可球、珍珠象牙＋金 |
| RESCENE | `g-rescene` | REMINE | dreamy（夢幻） | #D98BA6 / #B9A6D9 | Italiana | blossom / rose | 每張專輯一種香氣（花、莓果）、細長優雅字 |
| H1-KEY | `g-h1-key` | M1-KEY | street（街頭） | #E8304A / #F7A8C4 | Teko | rose / key | Rose Blossom 水泥縫玫瑰、鑰匙（粉絲名）、運動感字 |
| Hearts2Hearts | `g-hearts2hearts` | S2U | candy（糖果） | #4FAEDD / #FFE45C | Varela Round | clover / heart | 官方天空藍、幸運草應援燈、Lemon Tang 檸檬黃 |
| KiiiKiii | `g-kiiikiii` | TiiiKiii | y2k（Y2K） | #FF8FC7 / #2BC4C4 | Rubik Bubbles | gem / pixel | UNCUT GEM 原石、404 像素、Y2K 粉＋湖水綠 |
| A2O LITE | `g-a2o-lite` | 粉絲 | cyber（科幻） | #2F6BFF / #00F0FF | Orbitron | planet / bolt | NEON 霓虹藍白、ACE 宇宙的星球（粉絲名還沒公布） |
| BESTie | `g-bestie` | 粉絲 | sticker（貼紙） | #FF5A9E / #7FE3C4 | Lilita One | heart / letter | Pitapat 心跳、Thank U Very Much 信封（粉絲名查不到確定的） |
