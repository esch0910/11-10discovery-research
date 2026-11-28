# 美國聯邦民事訴訟證據開示制度（Discovery）與跨學科知識體系 Wiki

以《Federal Rules of Civil Procedure》Rules 1、16、26–37、45、68 及 FRE 502 為成文法核心，整合跨學科法學理論與台灣本土訴訟實務轉化之純原生靜態知識庫網站（HTML5 + CSS + Vanilla JS，0 外部 CDN，支援離線雙擊瀏覽與 GitHub Pages 部署）。

## 知識庫規模與核心內容（Wiki v2.0）
- **9 份權威核心文獻（依 A/B/C 三軌屬性嚴格分流）：**
  1. `sources/regulations/CPRT-119HPRT61922.pdf`：FRCP 官方條文全本（House Judiciary Committee Print, 2025/2026）
  2. `sources/regulations/3-3美國證據開示制度簡介-殷玉龍.pdf`：殷玉龍（2014），制度概述與聯邦刑事證據開示比較
  3. `sources/academic/851701.pdf`：楊佩文（2009），電子儲存資訊（ESI）與保密特權碩士論文
  4. `sources/academic/Hickok_The_Litigation_Calculus.pdf`：Robert L. Hickok（2026），訴訟賽局、動態決策樹與資訊價值（VOI）
  5. `sources/academic/Issacharoff_McKenzie_Managerialism_and_Its_Discontents.pdf`：Issacharoff & McKenzie（2023），管理型法官、演算法管理與 MDL
  6. `sources/academic/Wolff_Managerial_Judging_and_Substantive_Law.pdf`：Tobias B. Wolff（2013），管理型審判與底層實體法政策界限
  7. `sources/academic/Beerdsen_Discovery_Culture.pdf`：Edith Beerdsen（2023），證據開示文化與「無需法律之秩序」十年實證
  8. `sources/practice-guides/Beisner_The_Centre_Cannot_Hold.pdf`：John H. Beisner（2010），美國商會企業抗辯視角與 E-Discovery 改革白皮書
  9. `sources/practice-guides/Tsai_Cheng_Trade_Secrets_and_Discovery.pdf`：蔡志宏、鄭煜賢（2025），營業秘密案件之證據開示與台灣民訴／智審法本土轉化
- **四大跨學科理論支柱、20 項核心規則對照、12 宗美台標竿判例、6 組多來源深度比較與教學簡報版本中心（Presentation Hub）。**

## 開啟與部署方式
1. **本機離線開啟：** 直接以瀏覽器開啟 `docs/index.html`（最新簡報直達入口為 `docs/presentation.html`）。
2. **GitHub Pages 部署：** Repository `Settings` → `Pages` → Branch 選 `main`，Folder 選 `/docs`。

## 專案目錄架構
```text
sources/       原始參考文獻（regulations / academic / practice-guides / cases）
database/      全域結構化索引庫（source-index.md / rule-index.md / case-index.md）
research/      結構化研究專題筆記（overview / procedures / legal-issues / case-analysis）
docs/          GitHub Pages 靜態網站與簡報版本典藏庫（index.html / presentation.html / presentations/）
website/       網站鏡像備份目錄
```
