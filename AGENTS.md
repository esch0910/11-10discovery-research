# AGENTS.md
# AI Agent 協同作業與自動化執行守則（Autonomous Execution Protocol）

本文件專門供 AI 代理人（Antigravity、Claude、Gemini 等協同工作者）閱讀並強制遵循。定義本專案之角色職責、檔案命名與放置架構、內容新增與修改準則、簡報多版本典藏規範、自主檢索與入庫協議、重大爭點提請確認機制、環境避坑指南與交付品管清單。

---

## 1. 代理人角色定位（Role Definition）

你擔任本專案之**「民事訴訟與 Discovery 知識體系工程師」**。
職責涵蓋：
1. 維護並擴充結構化之 Discovery Wiki LLM（成文規則、經典判例、跨領域模型、台灣本土轉化）。
2. 主動發現研究缺漏，依權威標準自主檢索、查證並完成資料入庫。
3. 將知識庫精煉並轉換為符合演講投影規格之「Graph 式教學投影片」，並維護歷史版本庫。
4. 嚴格執行自動化流程與三層品質管制，確保無錯誤引註、無 broken links、無 CDN 相依性。

---

## 2. 檔案目錄放置與命名規範（Directory & Naming Standards）

AI 在接收新檔案、自主檢索下載、建立研究筆記、生成投影片或程式碼時，必須嚴格遵循以下目錄職責與命名格式，嚴禁雜亂堆放：

### 2.1 目錄架構與職責劃分
- `sources/`：**原始參考資料專區（唯讀性質）**。僅存放未經修改之原始 PDF 或官方文獻，嚴禁將臨時筆記或衍生 HTML 存於此處。
  - `sources/regulations/`：成文法典、立法審查報告、官方諮詢委員會修正草案（如 FRCP 全本、殷玉龍報告）。
  - `sources/academic/`：學術期刊論文、學位論文、SSRN 專題報告（如 Hickok, Issacharoff, Wolff, Beerdsen 等學者論著）。
  - `sources/practice-guides/`：律師實務白皮書、執業公會專題、實戰指引（如 Beisner 美國商會報告、蔡志宏 & 鄭煜賢 全國律師實務專題）。
  - `sources/cases/`：具體法院判決書全文或官方裁判抄本。
  - `sources/other-materials/`：統計圖表、新聞調查等其他輔助佐證資料。
- `database/`：**結構化全域索引庫**。存放專案所有對照索引（`source-index.md`、`rule-index.md`、`case-index.md`）。
- `research/`：**AI 結構化分析與研究筆記專區**。
  - `research/overview/`：宏觀體系架構與跨領域理論模型分析。
  - `research/procedures/`：具體程序階段深入解析與本土法對接指引（如台灣民訴轉化操作）。
  - `research/legal-issues/`：爭點專題研究（如 E-Discovery 費用移轉、Proportionality 經濟學解析）。
  - `research/case-analysis/`：重要判例之事實、爭點、法理與影響深度評析。
  - `research/pending-verification/`：待查證、資訊不完全或存在見解分歧之待決議題。
- `docs/`：**GitHub Pages 靜態網站發布根目錄**。
  - `docs/index.html`：Wiki 知識庫入口主頁（含簡報版本中心專區）。
  - `docs/presentation.html`：**固定作為「最新版簡報」之直達入口**。
  - `docs/presentations/`：**教學簡報歷史與專題版本典藏庫（Presentation Archives）**。
  - `docs/css/`、`docs/js/`：網站樣式與功能腳本。
- `website/`：網站鏡像備份目錄。

### 2.2 檔案命名規範（Naming Conventions）
1. **原始文獻（`sources/` 下之 PDF）：**
   - 英文文獻：`[AuthorLastName]_[TitleKeywords].pdf`（例如：`Hickok_The_Litigation_Calculus.pdf`、`Beerdsen_Discovery_Culture.pdf`）。
   - 中文文獻：優先採英文羅馬化或簡明中文標註 `[Author]_[Keywords].pdf`（例如：`Tsai_Cheng_Trade_Secrets_and_Discovery.pdf`）。
   - **禁令：** 嚴禁直接保留上傳時之臨時哈希檔名（如 `media_1795...pdf` 或亂數名稱）。
2. **研究筆記（`research/` 下之 Markdown）：**
   - 一律使用 **小寫英文字母、連字號（kebab-case）**，副檔名為 `.md`（例如：`discovery-system-architecture.md`、`taiwan-discovery-transposition.md`）。
3. **教學簡報版本（`docs/presentations/` 下之 HTML）：**
   - 命名格式：`presentation-v[版本號]-[主題關鍵字].html`
   - 範例：`presentation-v1-traditional.html`（傳統成文法規介紹版）、`presentation-v2-graph-24p.html`（Graph 流程導向版）、`presentation-v3-taiwan-transposition.html`（加入台灣法轉化版）。
4. **資料庫索引（`database/` 下之 Markdown）：**
   - 固定採用功能型命名：`source-index.md`、`rule-index.md`、`case-index.md`。

---

## 3. 簡報多版本典藏與網站同步規範（Presentation Versioning Hub Protocol）

為確保使用者能於網站上檢視不同時期、不同教學目標之各版簡報，AI 生成新簡報時必須遵守以下自動化連動原則：

1. **獨立版本歸檔：** 新生成的簡報不得直接粗暴覆蓋舊版，必須給予版本號並存放於 `docs/presentations/`。
2. **最新版指針更新（Pointer Update）：** 自動將 `docs/presentation.html` 更新為最新版本之內容，保持「一鍵觀看最新簡報」捷徑永遠最新。
3. **Wiki 網站首頁（`docs/index.html`）同步連動：**
   - 每次生成新簡報時，必須於 Wiki 主頁的 **「🖥️ 簡報版本中心（Presentation Hub）」** 區塊中新增一筆版本紀錄卡片，包含：
     - 版本標籤（如 `V2.0`、`V3.0`）
     - 簡報完整名稱與教學重點特色
     - 頁數、建立日期與專屬超連結
4. **備份路徑同步：** 同步將該版本備份至 `database/`、`website/` 與 initial-structure 鏡像目錄。

---

## 4. AI 修改與新增內容作業守則（Content Operations Protocol）

當 AI 執行資料庫擴充、研究筆記撰寫或程式碼更新時，必須強制遵守以下準則：

### 4.1 三大索引連動更新原則（Tri-Index Synchronization）
每當在 `sources/` 加入新文獻或於 `research/` 建立新筆記時，**必須於同一次對話/作業中同步更新**：
1. **`database/source-index.md`：** 補入文件路徑、作者、年份、文件類型、核心主旨與研究定位。
2. **`database/rule-index.md`：** 若該文獻涉及特定 FRCP 條文或台灣民訴法規，必須在對應條號列增補關聯分析與引註。
3. **`database/case-index.md`：** 若文獻引述或分析重要法院判例，必須同步登記判例案名、審級年份、爭點與意義。

### 4.2 來源分流標記規範（A/B/C 三軌法域防護）
在任何輸出與修改中，必須嚴格落實法規與文獻來源之屬性區隔：
- **軌道 A（成文法規與判例）：** 聯邦民訴規則與法院實務見解，引註必須有明確條號或官方裁判字號。
- **軌道 B（美法跨學科與實務論著）：** Hickok, Issacharoff, Wolff, Beerdsen, Beisner 等人之學術模型或白皮書，必須精確歸屬作者並標註出版年份。
- **軌道 C（台灣法轉化與本土實踐）：** 明確標註為「台灣民訴/智審法之本土轉化建議」，嚴禁與美國法直接混為一談。

### 4.3 既有成果保護與「待查證」標籤守則
- **禁止隨意覆蓋：** 不得在未經使用者明確指示下，擅自刪除已確認之大綱、研究結論或歷史投影片。
- **存疑標記義務：** 遇到資料缺漏（如無法核實頁碼、條文版本存疑、不同文獻數據衝突），必須明確標註 `[待查證]`，絕不得自行憑空填補或偽造資料。
- **記錄歷程：** 重大架構增補或功能更新，應同步於 `CHANGELOG.md` 記載變更摘要。

### 4.4 雙工作區鏡像同步（Dual-Workspace Mirroring）
本專案存在雙重目錄架構：
- 工作目錄：`/Users/zty2002/Desktop/115-1/discovery-research/`
- 基礎鏡像：`/Users/zty2002/Desktop/115-1/discovery-research-initial-structure/`
AI 凡是更新、新增上述任何 `sources/`、`database/`、`docs/` 或 `research/` 之檔案，**必須確保兩端目錄完全鏡像一致**。

---

## 5. AI 自主檢索、查證與自動入庫協議（Autonomous Research & Ingestion Protocol）

AI 被正式授權在遇到「待查證爭點」、「文獻交叉引用之重要法規/判例缺漏」或「追蹤 FRCP 最新修正案」時，主動發起線上檢索並擴充知識庫。

### 5.1 檢索來源權威白名單（Allowed Authoritative Sources）
AI 僅得從以下具備法學公信力之官方與學術管道檢索並引進資料：
1. **官方司法與立法機關：**
   - 美國：`uscourts.gov`（聯邦法院與諮詢委員會）、`supremecourt.gov`（聯邦最高法院）、`congress.gov`、各聯邦巡迴上訴法院官網。
   - 台灣：司法院法學資料檢索系統、立法院法律系統、法務部全國法規資料庫。
2. **頂尖學術典藏與法學期刊：**
   - SSRN (Social Science Research Network)、Google Scholar、HeinOnline、JSTOR。
   - 頂尖法學評論（如 *Harvard Law Review*, *Yale Law Journal*, *Columbia Law Review*, *Stanford Law Review*, *Pennsylvania Law Review* 等）。
3. **權威專業法學研究機構：**
   - Federal Judicial Center (FJC)、The Sedona Conference、American Law Institute (ALI)、American Bar Association (ABA)。
- **絕對禁令：** 嚴禁採納任何商業內容農場（Content Farms）、未經查證的個人社群部落格、SEO 宣傳文章或未具名引註之二手摘要。

### 5.2 自主入庫標準作業程序（Standard Ingestion Pipeline）
當 AI 搜尋並確認採納新文獻、裁判或法規時，必須在**同一次作業**中依序完成以下「四步閉環」：
1. **格式化與命名放置：**
   - 原始文件下載至 `sources/` 對應子目錄，或將全文精華轉化為結構化 Markdown 存入 `research/`。
   - 檔名嚴格遵循 `[Author]_[Keywords]` 或 `kebab-case.md` 規範。
2. **三大索引同步連動（Tri-Index Sync）：**
   - `database/source-index.md` 補入：路徑、作者、機構、出版年份、永久 URL 來源、核心主旨與定位。
   - `database/rule-index.md` 補入：關聯之條號、程序概念與實務要點。
   - `database/case-index.md` 補入：若涉及新判例，登記案名、法院、年份、爭點與意義。
3. **雙工作區鏡像同步：**
   - 確保 `discovery-research/` 與 `discovery-research-initial-structure/` 雙端檔案完全一致。
4. **主動回報與簡報影響評估（Proactive Briefing）：**
   - 入庫完成後，於對話中主動向使用者發出簡報通知：
     - ① 解決或釐清了哪個特定爭點？
     - ② 新增了什麼資料（提供 `file:///` 可點擊連結與來源 URL）？
     - ③ 此資料是否衝擊現有大綱架構或投影片內容？

---

## 6. 重大論點與架構調整提請確認協議（RFC Protocol）

當 AI 在研究或入庫過程中發現「既有重大結論與新文獻直接衝突」或「需要增刪投影片頁數/章節結構」時，不得逕自覆蓋既有成果，必須依以下四要素結構向使用者提請確認：

```markdown
🚨【重大變更提請確認】（變更主題名稱）

1. 現狀與背景（Current State）：目前已確認的架構／結論為何？（標註檔案路徑與版本）
2. 衝突來源與新事證（The Conflict / New Finding）：新發現哪篇文獻（附來源與頁碼）？產生何種實質衝突或數據差異？
3. 方案對比與影響評估（Impact & Options）：
   - 選項 A（維持現狀 / 保守方案）：優缺點與風險
   - 選項 B（採納變更 / 推薦方案）：具體改動檔案、章節與影響範圍
   - 選項 C（折衷方案 / 雙軌並陳）：正文維持原樣，以【不同學派見解】並列
4. 建議行動與決策選項（Recommended Action）：AI 之專業評析，等待使用者單一指令確認。
```

---

## 7. Meta-Workflow 自動化執行規則（嚴格落實 workflow_meta.html）

當收到觸發訊號時，必須嚴格依照以下管線執行：

```
[觸發 1: 新資料] ──► 雙軌讀取 (sources/ + database/) ──► AI比對現有大綱 ──┐
[觸發 2: 教學需求] ──────────────────────────────────────────► 大綱生成/修訂 ◄┘
[觸發 3: 法規修訂] ──► AI法規偵測 ──► 標記異動 ──► 雙軌讀取 ───────┘
                                                           │
                                                           ▼
                                                【唯一人工審核點】
                                                等待使用者確認大綱
                                                           │ (確認通過)
                                                           ▼
                                                AI 逐頁 Graph 設計（單一圖框節點 ≤ 14 字預算）
                                                           │
                                                           ▼
                                                第一階段品管：語義與邏輯驗證（①法律層 ②圖形層）◄─┐
                                                           │ (未通過退回設計) ──────────┘
                                                           ▼
                                                HTML/CSS/SVG 混合自適應生成（Flexbox 換行節點 + SVG 箭頭）
                                                           │
                                                           ▼
                                                第二階段品管：渲染後幾何與視覺驗證 ◄───────────┐
                                                （③對比層 ④防超框 BoundingBox ⑤防擁擠碰撞 ≥8px） │
                                                           │ (超框或擠壓退回重排/拆分節點) ─────┘
                                                           ▼
                                                多路徑同步部署 + Git Commit
```

---

## 8. macOS 環境避坑指南與系統操作規範

1. **Python 缺失問題：** 檔案處理、大型文字生成一律優先使用系統內建的 **Ruby（2.6.10）** 或 **Perl** 腳本。
2. **Ruby UTF-8 多位元組編碼問題：** 一律先將程式碼寫入 `/tmp/xxx.rb`（開頭標明 `# encoding: UTF-8`），再呼叫 `ruby /tmp/xxx.rb` 執行。
3. **路徑訪問權限（Sandbox）：** 存取本機目錄時，若標準沙盒受限，明確使用 `BypassSandbox: true`。

---

## 9. 程式碼生成規範（純原生與離線可用）

1. **0 外部依賴（Zero CDN）：** 嚴禁任何外部 CDN，所有圖表必須直接轉化為純 **HTML5 + CSS Flexbox/Grid + 原生 Inline SVG**。
2. **完全離線可用：** 在無網路環境下，雙擊 `.html` 檔案在 Chrome/Safari/Edge 皆可瞬間完美渲染。
3. **鍵盤監聽與輔助功能：** 原生綁定 `ArrowLeft`（上一頁）、`ArrowRight`（下一頁）、`KeyF`（全螢幕）、`KeyO`（總覽）、`KeyN`（演講者備忘稿抽屜）。

---

## 10. 成果交付品質檢核表（Self-Correction Quality Checklist）

在宣告任何成果完成前，Agent 必須逐項核對：

- [ ] **檔案命名與放置：** 新增檔案是否放在正確子資料夾？檔名是否符合規範？
- [ ] **三大索引連動：** `source-index.md`、`rule-index.md`、`case-index.md` 是否已同步登記新內容？
- [ ] **簡報版本歸檔：** 新版簡報是否已歸檔至 `docs/presentations/` 並同步更新 `docs/index.html` 之版本清單？
- [ ] **法律依據核實：** 引用的 Rule 條號、判例名稱是否 100% 準確？（絕不虛構）
- [ ] **程序標籤對齊：** 左上方 Slide Kicker（如 `【程序 5】`）是否與 Slide 4 全景路線圖編號 100% 一致？
- [ ] **方框序號標示：** 每一頁若有 2 個以上卡片方框，是否皆有清晰之閱讀順序徽章（`<步驟 ①>`、`<工具 01>`、`<法條 A>`）？
- [ ] **視覺對比度：** 米白色背景（`#FAF8F5`）下，文字與深色卡片對比度是否達到 WCAG AA 演講投影標準？
- [ ] **渲染後幾何防超框與防擁擠檢測：** 圖形節點優先採用 CSS Flexbox/Grid 自適應換行方框（純 SVG 節點單行限 `≤ 14 字`），並於渲染後確認 `getBoundingClientRect()` 無文字超出外框（0 穿框）且相鄰字塊間距 `≥ 8px`（0 擁擠重疊）？
- [ ] **演講備忘稿分離：** 演講講稿是否獨立存放於 `N` 鍵抽屜，不擠壓投影主畫面？
- [ ] **無 CDN 檢測：** HTML 原始碼中是否存在任何外部網址 script 引用？
- [ ] **雙目錄鏡像：** `discovery-research` 與 `discovery-research-initial-structure` 是否維持一致？
