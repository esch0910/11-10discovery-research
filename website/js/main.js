(function(){
'use strict';

// 0. 九大核心文獻主索引（同時驅動首頁速覽與底部完整檔案庫）
var allSources=[
  {
    num:'文獻 01',
    cat:'一、法律規範與比較報告（sources/regulations/）',
    track:'track-a',
    trackLabel:'軌道 A｜美國成文法典',
    shortTitle:'FRCP 聯邦民事訴訟規則官方條文全本',
    title:'Federal Rules of Civil Procedure (Committee Print No. 4, 119th Cong., 1st Sess.)',
    author:'U.S. House Committee on the Judiciary (2025-12-01 生效 / 2026 印行)',
    path:'sources/regulations/CPRT-119HPRT61922.pdf',
    desc:'美國聯邦民事訴訟規則官方條文全本，涵蓋 Rule 1（目的）、Rule 16（審前排程與管理）、Title V Rules 26–37（證據開示與制裁）、Rule 45（第三人傳票）與 Rule 68（判決要約）。',
    usage:'制度建構之第一手權威成文法基準（檔案頁碼 PDF p. = 規則印刷頁 + 19）。'
  },
  {
    num:'文獻 02',
    cat:'一、法律規範與比較報告（sources/regulations/）',
    track:'track-c',
    trackLabel:'軌道 C｜比較法背景',
    shortTitle:'殷玉龍：美國證據開示制度簡介',
    title:'〈美國證據開示制度簡介〉，《日新司法年刊》（p.71–84）',
    author:'殷玉龍（2014）',
    path:'sources/regulations/3-3美國證據開示制度簡介-殷玉龍.pdf',
    desc:'國內官方實務報告，梳理美國證據開示基本架構，並深入探討聯邦刑事證據開示（Brady / Bagley 原則、Fed. R. Crim. P. 16、檢方自行審查與認罪協商開示時點）。',
    usage:'提供刑事開示與民事對等開示制度差異之重要比較法背景。'
  },
  {
    num:'文獻 03',
    cat:'二、跨學科學術期刊與學位論文（sources/academic/）',
    track:'track-b',
    trackLabel:'軌道 B｜ESI 與特權專論',
    shortTitle:'楊佩文：電子儲存資訊（ESI）與保密特權研究',
    title:'《美國聯邦民事訴訟程序法有關證據開示程序之研究——以電子化儲存資訊為中心》',
    author:'楊佩文（碩士論文，2009）',
    path:'sources/academic/851701.pdf',
    desc:'系統剖析 2006 年 FRCP 電子證據修法、Rule 26(b)(2)(B)「無法合理取得」二階段審查、Zubulake 費用移轉七要素、Litigation Hold 訴訟保留義務及 Rule 26(b)(5) / FRE 502 保密特權誤交救濟。',
    usage:'中文法學界針對 E-Discovery 技術負擔與保密特權體系之深度學術分析。'
  },
  {
    num:'文獻 04',
    cat:'二、跨學科學術期刊與學位論文（sources/academic/）',
    track:'track-b',
    trackLabel:'軌道 B｜賽局與經濟學',
    shortTitle:'Hickok：訴訟微積分與資訊價值（VOI）決策模型',
    title:'The Litigation Calculus: A Cross-Disciplinary Framework for Optimizing Strategy in Federal Civil Litigation',
    author:'Robert L. Hickok（Harvard J.D. / M.A. Econ., SSRN Working Draft v19, 2026, 49 pp.）',
    path:'sources/academic/Hickok_The_Litigation_Calculus.pdf',
    desc:'將聯邦民事訴訟建模為「不完全資訊動態博弈」，整合決策樹回推（Rollback）、實質選擇權（Real Options）、資訊價值（VOI）、揭露成本（Revelation Cost）與代理人費用結構，並以 Meridian 案貫穿示範。',
    usage:'為 Rule 26(b)(1) 比例原則、Rule 68 和解槓桿與開示取捨提供嚴謹量化決策骨幹。'
  },
  {
    num:'文獻 05',
    cat:'二、跨學科學術期刊與學位論文（sources/academic/）',
    track:'track-b',
    trackLabel:'軌道 B｜司法管理主義',
    shortTitle:'Issacharoff & McKenzie：管理主義及其不滿',
    title:'Managerialism and Its Discontents',
    author:'Samuel Issacharoff & Troy A. McKenzie（NYU School of Law, SSRN 4412552, 2023, 17 pp.）',
    path:'sources/academic/Issacharoff_McKenzie_Managerialism_and_Its_Discontents.pdf',
    desc:'回顧 Judith Resnik 提出「管理型法官」40 年來之演變，區分形式管理（Rule 16）、演算法管理（TAR / AI 輔助審前篩選）與結構管理（MDL 多區合併訴訟與破產重整交錯，如 3M 與 LTL 案）。',
    usage:'剖析現代聯邦法院從「消極仲裁者」轉向「積極案件管理者」之制度動力與憲政隱憂。'
  },
  {
    num:'文獻 06',
    cat:'二、跨學科學術期刊與學位論文（sources/academic/）',
    track:'track-b',
    trackLabel:'軌道 B｜程序與實體法互動',
    shortTitle:'Wolff：管理型審判與實體法政策界限',
    title:'Managerial Judging and Substantive Law, 90 Wash. U. L. Rev. 1027',
    author:'Tobias Barrington Wolff（University of Pennsylvania Law School, 2013, 44 pp.）',
    path:'sources/academic/Wolff_Managerial_Judging_and_Substantive_Law.pdf',
    desc:'檢視跨實體法程序規則（Trans-substantive procedure）與底層實體責任政策之張力，透過 Wal-Mart v. Dukes、9/11 救災人員訴訟與 BitTorrent 早期傳票案，闡明審前管理裁量受實體法與《規則授權法》之拘束與賦權。',
    usage:'確立「審前開示與案件管理不得架空實體法權利或抗辯」之核心法理判準。'
  },
  {
    num:'文獻 07',
    cat:'二、跨學科學術期刊與學位論文（sources/academic/）',
    track:'track-b',
    trackLabel:'軌道 B｜法社會學實證',
    shortTitle:'Beerdsen：證據開示文化（Discovery Culture）',
    title:'Discovery Culture, 57 Ga. L. Rev. 981',
    author:'Edith Beerdsen（Temple University Beasley School of Law, 2023, 90 pp.）',
    path:'sources/academic/Beerdsen_Discovery_Culture.pdf',
    desc:'引入 Ellickson「無需法律之秩序（Order Without Law）」，針對麻州、明尼蘇達、內華達三地聯邦地院 2011–2020 年 PACER 卷證與 Rule 30(a) 筆錄裁定進行實證研究，證實日常開示高度依賴律師群體非正式常規（Norms）而非成文條文。',
    usage:'揭示 Law in Books 與 Law in Action 之巨大落差，剖析內外行律師不對等與透明度流失。'
  },
  {
    num:'文獻 08',
    cat:'三、律師實務白皮書與台灣本土轉化（sources/practice-guides/）',
    track:'track-b',
    trackLabel:'軌道 B｜企業抗辯白皮書',
    shortTitle:'Beisner：美國民事開示制度改革白皮書',
    title:'“The Centre Cannot Hold” — The Need for Effective Reform of the U.S. Civil Discovery Process',
    author:'John H. Beisner（Skadden / U.S. Chamber Institute for Legal Reform, 2010, 36 pp.）',
    path:'sources/practice-guides/Beisner_The_Centre_Cannot_Hold.pdf',
    desc:'從企業與被告端實務視角批判民事 Discovery 成本失控與武器化（逼迫無過失被告和解），檢討 2000/2006 修法侷限，提出費用移轉法典化、駁回聲請期間暫停開示與限縮毀損制裁等改革主張。',
    usage:'平衡原告取證觀點，提供大型商務訴訟抗辯端之成本數據與制度批判視角。'
  },
  {
    num:'文獻 09',
    cat:'三、律師實務白皮書與台灣本土轉化（sources/practice-guides/）',
    track:'track-c',
    trackLabel:'軌道 C｜台灣法本土轉化',
    shortTitle:'蔡志宏、鄭煜賢：營業秘密案件之證據開示本土運用',
    title:'〈營業秘密與真實發現：談證據開示於營業秘密案件之運用〉，《全國律師》2025 年 6 月號',
    author:'蔡志宏（前法官、德勤合夥律師）、鄭煜賢（德勤律師）（2025，7 頁）',
    path:'sources/practice-guides/Tsai_Cheng_Trade_Secrets_and_Discovery.pdf',
    desc:'針對營業秘密無體性與證據偏在困境，對照美國 FRCP Rules 30–36，提出以我國現行民訴法第 305 條第 2 項（公證陳述）、第 342–345 條（文書提出命令）、第 195/199/268 條（書狀先行與闡明）及智審法第 35、36 條達成實質開示功能之具體攻防清單。',
    usage:'連結美國 Discovery 制度與台灣民事／智慧財產訴訟實戰操作之關鍵轉化橋樑。'
  }
];

// 1. 跨學科四大研究專題矩陣
var pillars=[
  {
    seq:'支柱 ①',
    track:'track-b',
    trackLabel:'軌道 B｜賽局與經濟模型',
    name:'訴訟賽局、資訊價值（VOI）與動態決策樹',
    author:'Robert L. Hickok (2026) × John H. Beisner (2010)',
    desc:'將聯邦民事訴訟重構為「不完全資訊動態博弈」：訴訟策略並非靜態計畫，而是隨開示資訊更新貝氏信念之決策政策（Policy）。透過決策樹回推（Rollback）計算資訊價值（VOI），唯有當預期資訊改變決策之淨效益大於取證直接成本與底牌曝光成本（Revelation Cost）時，開示方符合 Rule 26(b)(1) 比例原則；同時呼應 Beisner 對不對稱取證成本逼迫和解之經濟批判。',
    tags:['Game Theory','Value of Information (VOI)','Proportionality 經濟學','Real Options','Rule 68 槓桿']
  },
  {
    seq:'支柱 ②',
    track:'track-b',
    trackLabel:'軌道 B｜司法管理與憲政界限',
    name:'管理型司法、演算法排程與實體法政策張力',
    author:'Samuel Issacharoff & Troy A. McKenzie (2023) × Tobias B. Wolff (2013)',
    desc:'追蹤聯邦法官自消極仲裁者轉向積極案件管理者之三階段演進：形式管理（Rule 16 時程控制）、演算法管理（TAR 預測編碼與 AI 輔助審前篩選）與結構管理（MDL 多區訴訟與破產交錯）。Wolff 進一步揭示：跨實體法程序規則並非真空運作，法官行使審前與開示裁量時，既受《規則授權法》（28 U.S.C. § 2072(b)）不得侵害實體抗辯權之拘束（如 Dukes 案），亦可能獲特定實體立法政策賦權（如 9/11 ATSSSA 法案）。',
    tags:['Managerial Judging','Algorithmic Management','MDL 結構管理','Rules Enabling Act','Substantive Law']
  },
  {
    seq:'支柱 ③',
    track:'track-b',
    trackLabel:'軌道 B｜法社會學與實證研究',
    name:'開示文化（Discovery Culture）與無需法律之秩序',
    author:'Edith Beerdsen (2023)',
    desc:'借鏡 Ellickson「無需法律之秩序（Order Without Law）」，透過麻州、明尼蘇達、內華達三地聯邦法院 10 年（2011–2020）PACER 卷證與口頭證言裁定之實證研究，揭示日常 Discovery 極少交由法官裁判，而是由律師社群透過 Rule 29 合意與非正式執業常規（如自行突破 10 人詢問上限、類別化特權清單）運作。雖提升效率，卻也衍生內外行律師（Insiders vs. Outsiders）資訊落差與成文改革失靈之隱憂。',
    tags:['Order Without Law','非正式常規 (Norms)','PACER 十年實證','Meet & Confer','內外行落差']
  },
  {
    seq:'支柱 ④',
    track:'track-c',
    trackLabel:'軌道 C｜台灣民事與智財實務轉化',
    name:'台灣民事訴訟法與營業秘密案件之本土轉化操作',
    author:'蔡志宏、鄭煜賢 (2025) × 楊佩文 (2009)',
    desc:'我國雖無美國式全面庭外證據開示，但在營業秘密與專利等高度「證據偏在」案件中，可活化現行法達成近似功能：(1) 以民訴第 305 條第 2 項公證人前作成證人陳述書狀轉化 Deposition；(2) 寬認民訴第 344 條第 1 項第 5 款文書提出命令並結合第 345 條擬制真實制裁轉化 Rule 34/37；(3) 交叉運用民訴第 195 條真實陳述、第 199 條闡明權與第 268 條書狀先行落實質詢與自認；(4) 搭配智審法第 35 條事證解明義務與第 36 條秘密保持命令兼顧真實發現與機密保護。',
    tags:['民訴第 305 條','民訴第 344/345 條','民訴第 195/199/268 條','智審法第 35/36 條','營業秘密四大要件']
  }
];

// 2. 審前七大程序路線圖
var stages=[
  {
    seq:'程序 1',
    name:'開示前協商與規劃',
    sub:'Rule 26(f)、Rule 29',
    rules:['26(f)','29'],
    pts:[
      '【軌道 A｜成文規範】當事人須於排程會議或 Rule 16(b) 排程命令到期前至少 21 天舉行 26(f) conference，商議開示範圍、ESI 保存與格式、特權主張時程與方法，並於會後 14 天內提交書面 discovery plan。（Rule 26(f)(1)–(3)，PDF p.64–65）',
      '【軌道 B｜跨學科洞見】Beerdsen (2023) 指出 26(f) 與 Rule 29 合意是「開示文化」的核心場域，多數案件在此以律師非正式常規取代法定預設上限；Hickok (2026) 則視此階段為設定動態博弈議程與鎖定 ESI 成本邊界之關鍵起點。',
      '【軌道 C｜台灣法轉化】對應我國爭點整理前之兩造書狀交換與協議程序（民訴第 268、270-1 條）。'
    ]
  },
  {
    seq:'程序 2',
    name:'審前排程與司法管理',
    sub:'Rule 1、Rule 16(b)',
    rules:['1','16'],
    pts:[
      '【軌道 A｜成文規範】法官原則上應於被告送達後 90 天內或被告出庭後 60 天內（取較早者）核發 scheduling order，明確限定追加當事人、修正書狀、完成 discovery 與提出審前聲請之期限；非有 good cause 不得變更。（Rule 16(b)(2)–(4)，PDF p.44–45）',
      '【軌道 B｜跨學科洞見】Issacharoff & McKenzie (2023) 指出 Rule 16 是管理型法官控制訴訟節奏的核心槓桿；Wolff (2013) 提醒排程與合併管理裁量必須尊重底層實體法政策，不得變相剝奪實體抗辯權。',
      '【軌道 C｜台灣法轉化】對應我國民訴法第 199 條闡明權與審理計畫／爭點整理時程控管。'
    ]
  },
  {
    seq:'程序 3',
    name:'強制初始揭露',
    sub:'Rule 26(a)(1)',
    rules:['26(a)','26(g)'],
    pts:[
      '【軌道 A｜成文規範】不待對造請求，各方須於 26(f) 會議時或會後 14 天內主動揭露：(i) 可能支持己方主張或抗辯之證人姓名聯絡方式、(ii) 相關文書與 ESI 副本或類別位置、(iii) 損害賠償計算及依據、(iv) 保險契約。（Rule 26(a)(1)(A)、(C)，PDF p.58–59）',
      '【軌道 B｜跨學科洞見】Beisner (2010) 觀察實務上常出現形式化籠統揭露；Rule 26(g) 則透過律師簽署誠信認證義務作為內部把關機制。',
      '【軌道 C｜台灣法轉化】蔡志宏、鄭煜賢 (2025) 建議善用民訴第 195 條真實完全陳述義務及智審法第 35 條事證解明義務，促使對造早期具體特定事實。'
    ]
  },
  {
    seq:'程序 4',
    name:'開示範圍與六大工具',
    sub:'Rule 26(b)、Rules 27–36、45',
    rules:['26(b)','30','31','33','34','35','36','45'],
    pts:[
      '【軌道 A｜成文規範】範圍限於非特權、與任一方主張或抗辯相關，且符合六大因素「比例原則（proportional to the needs of the case）」之事項（Rule 26(b)(1)，PDF p.60–61）。六大工具涵蓋口頭／書面證言錄取（Rules 30–31）、書面質詢（Rule 33，上限 25 題）、文書與 ESI 提出（Rule 34）、身心檢查（Rule 35）、請求承認（Rule 36）及對第三人傳票（Rule 45）。',
      '【軌道 B｜跨學科洞見】Hickok (2026) 以 VOI（資訊期望價值）衡量各項工具之邊際效益與底牌洩露風險；楊佩文 (2009) 與 Beisner (2010) 聚焦 Rule 34 海量 ESI 與 Rule 26(b)(2)(B) 費用移轉攻防。',
      '【軌道 C｜台灣法轉化】蔡志宏、鄭煜賢 (2025) 提出四大對接：民訴 305 II 公證陳述 → Deposition；民訴 342–344 文書提出命令 → Production；民訴 195/199/268 → Interrogatories；民訴 280 擬制自認 → Admission。'
    ]
  },
  {
    seq:'程序 5',
    name:'特權保護、保護令與強制聲請',
    sub:'Rule 26(b)(5)、26(c)、37(a)、FRE 502',
    rules:['26(b)(5)','26(c)','37(a)','FRE 502'],
    pts:[
      '【軌道 A｜成文規範】主張保密特權或工作成果保護須具體描述扣留資料俾對造評估（Rule 26(b)(5)(A)），誤交特權資料可依 26(b)(5)(B) 與 FRE 502 啟動 clawback 通知返還或封存。遭遇不當騷擾或營業秘密外洩風險可聲請 Rule 26(c) 保護令；對造拒不配合則於善意協商（confer in good faith）無果後聲請 Rule 37(a) 強制開示命令與費用移轉。',
      '【軌道 B｜跨學科洞見】Beerdsen (2023) 實證顯示絕大多數爭議停留在律師協商層次，正式動用 37(a) 比例極低，且實務普遍改採類別化特權清單（Categorical Privilege Logs）降低審查成本。',
      '【軌道 C｜台灣法轉化】對應我國智慧財產案件審理法第 36 條以下「秘密保持命令」（參智財法院 106 民秘聲 9）及民訴第 342–344 條聲請裁定命提出文書。'
    ]
  },
  {
    seq:'程序 6',
    name:'補充義務與違規制裁',
    sub:'Rule 26(e)、Rule 37(b)–(f)',
    rules:['26(e)','37(b)-(d)','37(e)'],
    pts:[
      '【軌道 A｜成文規範】揭露或回應若有重大不完整或不正確須適時補充（Rule 26(e)）。未依 26(a)/(e) 揭露者原則上自動排除證據資格（Rule 37(c)(1)）；違反法院命令者得處以視為事實成立、禁止抗辯、駁回訴訟或缺席判決（Rule 37(b)(2)）；ESI 滅失則依 Rule 37(e) 區分「補救損害措施」與「具剝奪使用意圖（intent to deprive）之不利推定／敗訴制裁」。',
      '【軌道 B｜跨學科洞見】Qualcomm 案（裁罰 850 萬美元）與 Zubulake 案展現制裁威懾力；Beisner (2010) 則剖析附隨制裁爭訟（satellite litigation）對企業法遵保存成本之衝擊。',
      '【軌道 C｜台灣法轉化】對應我國民訴法第 345 條（無正當理由不從提出文書命令，法院得審酌情形認他造關於該文書之主張或依該文書應證之事實為真實，參智財法院 105 民專訴 53、62）。'
    ]
  },
  {
    seq:'程序 7',
    name:'專家揭露與終局審前會議',
    sub:'Rule 26(a)(2)–(3)、Rule 16(e)',
    rules:['26(a)','16'],
    pts:[
      '【軌道 A｜成文規範】受聘專家證人原則上須於審判前至少 90 天提出完整書面報告（反駁報告為 30 天內，Rule 26(a)(2)(B)–(D)，PDF p.59–60）；審前證人與證物名單於審判前至少 30 天揭露（Rule 26(a)(3)）。終局審前會議後作成之 final pretrial order，非為防止重大不公（manifest injustice）不得修改（Rule 16(e)，PDF p.46）。',
      '【軌道 B｜跨學科洞見】Hickok (2026) 指出專家報告與即決判決（Rule 56）門檻構成審判前最後一個重大實質選擇權（Compound Option）行權點與和解收斂窗口。',
      '【軌道 C｜台灣法轉化】對應我國爭點整理終結後之失權效（民訴第 270-1 條第 3 項、第 196 條）與專家證人／鑑定制度。'
    ]
  }
];

// 3. 核心法條與跨法域規則索引（共 20 項，與 database/rule-index.md 完全對齊）
var rules=[
  {num:'FRCP 1',en:'Scope and Purpose',zh:'規則範圍與目的',ref:'PDF p.20',cat:'plan',track:'track-a',trackLabel:'軌道 A',
   desc:'宣示聯邦民訴規則應由法院與當事人共同詮釋、執行與運用，以確保訴訟之「公正、迅速且廉價（just, speedy, and inexpensive）」。',
   note:'Issacharoff (2023) 與 Beisner (2010) 均指出 2015 年修法將當事人納入協力主體，為管理型司法與比例原則提供總綱依據。'},
  {num:'FRCP 16',en:'Pretrial Conferences; Scheduling; Management',zh:'審前會議、排程與案件管理',ref:'PDF p.43–47',cat:'plan',track:'track-a',trackLabel:'軌道 A',
   desc:'規範審前會議目的（16(a)）、強制排程命令時限與內容（16(b)）、會議審議事項與和解促進（16(c)）及終局審前命令拘束力（16(e)）。',
   note:'Hickok (2026) 視排程命令為動態博弈時間軸；Wolff (2013) 強調管理裁量受實體法政策拘束。'},
  {num:'FRCP 26',en:'Duty to Disclose; General Provisions Governing Discovery',zh:'揭露義務與證據開示總則',ref:'PDF p.58–66',cat:'plan',track:'track-a',trackLabel:'軌道 A',
   desc:'Discovery 中樞條文：涵蓋三階段強制揭露（26(a)）、相關性與六要素比例原則（26(b)(1)）、ESI 不合理可得二階段審查（26(b)(2)(B)）、工作成果與特權主張（26(b)(3), (5)）、保護令（26(c)）、開示時點（26(d)）、補充義務（26(e)）、26(f) 協商計畫與 26(g) 律師簽署認證。',
   note:'2025-12-01 生效版更新 26(f)(3)(D) 與 16(b)(3)(B)(iv) 關於特權主張時程與方法之協議文字（修法理由 Committee Note 原文待查證）。'},
  {num:'FRCP 27',en:'Depositions to Perpetuate Testimony',zh:'起訴前或上訴中保全證言',ref:'PDF p.66–67',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'供預期訴訟但尚無法起訴者，或上訴繫屬中為避免證言滅失者，聲請法院許可錄取證言以保全證據；起訴前聲請須於聽證至少 21 天前送達預期對造。',
   note:'屬證據保全性質，不得作為起訴前刺探案情（fishing expedition）之一般工具。'},
  {num:'FRCP 28',en:'Persons Before Whom Depositions May Be Taken',zh:'國內外取證主持官員與資格限制',ref:'PDF p.68',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'規範美國境內（依法有權主持宣誓者）與境外（條約、請求書 letter of request、外交領事官員等）主持 deposition 之人員，並明定當事人親屬、受僱人或律師等利害關係人不得擔任（28(c)）。',
   note:''},
  {num:'FRCP 29',en:'Stipulations About Discovery Procedure',zh:'當事人就開示程序之合意變更',ref:'PDF p.68–69',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'容許兩造以書面合意調整取證主持人、時間地點及各項開示程序限制；惟若延長 Rule 33、34、36 答覆期限會干擾完成開示、審前聲請或開庭日期者，須經法院核准（29(b)）。',
   note:'Beerdsen (2023) 指出本條正是支撐律師社群「無需法律之秩序」以合意突破法定預設限制的制度出口。'},
  {num:'FRCP 30',en:'Depositions by Oral Examination',zh:'口頭詢問式證言錄取',ref:'PDF p.69–73',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'最具威力之直接取證工具。預設每方上限 10 次、每人單日 7 小時；Rule 30(b)(6) 得通知公私組織指定代表就已知或合理可得事項作證（雙方須先就詢問事項善意協商）；異議須簡潔不具暗示性，僅為維護特權等三種情形始得指示證人不答。',
   note:'Beerdsen (2023) 針對三地法院 10 年 Rule 30(a) 爭議裁定進行完整實證剖析；2020 年 30(b)(6) 協商修正之委員會說明原文待查證。'},
  {num:'FRCP 31',en:'Depositions by Written Questions',zh:'書面詢問式證言錄取',ref:'PDF p.73–74',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'以預先擬定之書面問題（含交叉詢問 14 天、再主詰問 7 天、再交叉詢問 7 天期限）交由取證官向證人宣讀並做成紀錄；同樣適用 10 次上限與 30(b)(6) 組織證人規範。',
   note:'成本較口頭詢問低，惟缺乏即時追問彈性。'},
  {num:'FRCP 32',en:'Using Depositions in Court Proceedings',zh:'證言筆錄於法庭審理之使用與異議失權',ref:'PDF p.74–76',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'規範筆錄於聽證或審判中之使用要件：得用於彈劾證人、使用對造當事人或 30(b)(6) 代表筆錄，以及證人死亡、患病、距法院逾 100 英里或傳喚無著時替代出庭；形式瑕疵未即時異議者視為放棄。',
   note:''},
  {num:'FRCP 33',en:'Interrogatories to Parties',zh:'對當事人之書面質詢書',ref:'PDF p.76–77',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'僅得對「當事人」提出；含所有獨立子題（discrete subparts）預設上限 25 題；受質詢方須於 30 日內分別以書面宣誓詳答或具體記明異議理由；若答案可自商業紀錄導出且雙方便利程度相當，得提供紀錄供查閱（33(d)）。',
   note:'Beerdsen (2023) 與 Beisner (2010) 探討實務上子題計算爭議與制式異議問題。'},
  {num:'FRCP 34',en:'Producing Documents, ESI, and Tangible Things',zh:'文書、電子儲存資訊（ESI）與有形物提出及勘驗',ref:'PDF p.77–78',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'須以合理特定性（reasonable particularity）描述請求項目；30 日內書面回應；異議須具體說明理由並載明「是否因此扣留任何文件」（34(b)(2)(C)）；ESI 若未指定格式，須以通常保存形式或合理可用形式提出。',
   note:'楊佩文 (2009) 與 Beisner (2010) 均指出 Rule 34 ESI 檢索與人工特權審查佔現代大型商務訴訟開示總成本最大宗。'},
  {num:'FRCP 35',en:'Physical and Mental Examinations',zh:'當事人身體與精神狀況檢查',ref:'PDF p.78–79',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'唯一必須事前聲請「法院命令」始得發動之常規工具：限於當事人身心狀況真正處於爭執中（in controversy）且聲請方釋明 good cause；並規範檢查報告交付與醫師特權放棄效果。',
   note:'相關要件之最高法院 Schlagenhauf 判準原文不在 FRCP PDF 內，細節待查證。'},
  {num:'FRCP 36',en:'Requests for Admission',zh:'請求承認事實、法律適用或文書真偽',ref:'PDF p.79–80',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'受請求方須於送達後 30 日內書面否認、具體說明無法承認或否認之理由，或提出異議；逾期未答覆者「自動視為承認」。經承認事項確定成立（conclusively established），非經法院許可不得撤回。',
   note:'Hickok (2026) 指出 Rule 36 能低成本鎖定無爭議前提、收斂審判爭點。'},
  {num:'FRCP 37',en:'Failure to Make Disclosures or to Cooperate; Sanctions',zh:'不履行揭露或開示義務之強制命令與制裁',ref:'PDF p.80–84',cat:'dispute',track:'track-a',trackLabel:'軌道 A',
   desc:'開示制度之執行牙齒：37(a) 強制開示命令與敗方負擔律師費；37(b) 違反法院命令之重度制裁（擬制事實、排除抗辯、駁回訴訟、缺席判決、藐視法庭）；37(c) 未揭露或拒絕自認之費用與失權；37(d) 拒不出庭或完全不答覆；37(e) ESI 未保存滅失之兩層救濟；37(f) 未誠信參與擬定開示計畫。',
   note:'Rule 37(e)(2) 明定須有「剝奪他方使用之意圖（intent to deprive）」始得為不利推定或敗訴判決，回應 Beisner (2010) 時期對過失滅失遭重罰之改革呼聲。'},
  {num:'FRCP 45',en:'Subpoena',zh:'對非當事人（第三人）之傳票取證與保護',ref:'PDF p.88–92',cat:'tools',track:'track-a',trackLabel:'軌道 A',
   desc:'對非當事人調取證言、文書、ESI 或勘驗處所之唯一強制途徑；發票律師負有避免對受傳喚人造成不當負擔或費用（undue burden or expense）之法定義務（45(d)(1)），且同樣適用不可合理取得 ESI 之保護（45(e)(1)(D)）。',
   note:'Wolff (2013) 剖析網路侵權案件中以 Rule 26(d) 結合 Rule 45 向 ISP 調取用戶身分之衡量基準。'},
  {num:'FRCP 68',en:'Offer of Judgment',zh:'判決要約與審判後費用移轉槓桿',ref:'PDF p.107–108',cat:'dispute',track:'track-a',trackLabel:'軌道 A',
   desc:'被告得於開庭至少 14 天前提出容許對己為一定條件判決之正式要約；若原告拒絕，而最終獲得之判決未優於該要約，原告須負擔要約提出後所生之一切訴訟費用（costs）。',
   note:'Hickok (2026) 詳盡分析 Rule 68 如何改變原告拒絕和解之期望報酬與重塑雙方和解可能區間（ZOPA）。'},
  {num:'FRE 502',en:'Attorney-Client Privilege and Work Product; Limitations on Waiver',zh:'聯邦證據規則第 502 條：特權拋棄之限制',ref:'28 U.S.C. / FRCP 26(f) 引用',cat:'dispute',track:'track-a',trackLabel:'軌道 A',
   desc:'規範揭露受律師委託人特權或工作成果保護資訊時之失權範圍：非故意揭露且已採合理防範及迅速補救者不構成拋棄（502(b)）；經聯邦法院核發 502(d) 命令者，其不失權效力並拘束其他聯邦與州程序。',
   note:'楊佩文 (2009)、Beerdsen (2023) 與 Hickok (2026) 均強調 FRE 502(d) 命令對降低海量 ESI 特權審查成本之關鍵作用。'},
  {num:'台灣民訴 §305',en:'Written Witness Statement Before Notary (Taiwan CCP Art. 305)',zh:'證人於公證人前作成陳述書狀（對接 Deposition）',ref:'民事訴訟法第 305 條第 2–3 項',cat:'taiwan',track:'track-c',trackLabel:'軌道 C｜台灣轉化',
   desc:'兩造合意或經法院認為適當時，證人得於法院外在公證人前作成陳述書狀並具結，以代到場陳述；經法院命補行到場或詰問機制確保程序保障。',
   note:'蔡志宏、鄭煜賢 (2025) 提出：善用民訴第 305 條第 2 項可於台灣現行法下實質轉化美國 FRCP 30/31 庭外證言錄取功能。'},
  {num:'台灣民訴 §§342–345',en:'Document Production Order & Adverse Inference (Taiwan CCP)',zh:'文書提出命令、第三人提出與抗拒提出之擬制真實',ref:'民事訴訟法第 342–345 條',cat:'taiwan',track:'track-c',trackLabel:'軌道 C｜台灣轉化',
   desc:'民事訴訟法第 344 條第 1 項第 5 款將「就與本件訴訟關係有關之事項所作成之文書」全面納入提出義務；當事人無正當理由不從提出命令者，法院得依第 345 條審酌情形認他造主張為真實（並準用於勘驗與電磁紀錄）。',
   note:'蔡志宏、鄭煜賢 (2025) 指出寬鬆解釋民訴第 344 條並落實第 345 條制裁，即可在營業秘密案件達成近似美國 FRCP 34 + 37(b) 之開示規模。'},
  {num:'台灣智審法 §§35–36',en:'Duty of Explanation & Confidentiality Preservation Order (Taiwan IPCA)',zh:'智慧財產案件事證解明義務與秘密保持命令',ref:'智慧財產案件審理法第 35、36 條（及民訴 §§195, 199, 268）',cat:'taiwan',track:'track-c',trackLabel:'軌道 C｜台灣轉化',
   desc:'被告否認侵害時，須就其行為之具體態樣負事證解明義務（不得僅空言否認）；同時以秘密保持命令嚴格限制營業秘密證據之閱覽人與用途，違反者負刑事責任。配合民訴第 195 條真實陳述與第 268 條書狀先行，可發揮類似 Interrogatories 與 Protective Order 之雙重功效。',
   note:'蔡志宏、鄭煜賢 (2025) 結合營業秘密「秘密性、合理保密措施、不法取得／主觀犯意、損害計算」四大要件提供完整實戰對照。'}
];

// 4. 經典與標竿判例庫（完整 12 宗，與 database/case-index.md 100% 同步）
var cases=[
  {
    seq:'判例 01',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國最高法院',
    title:'Hickman v. Taylor',
    court:'U.S. Supreme Court (1947), 329 U.S. 495',
    issue:'律師工作成果保護（Work Product Doctrine）與現代自由開示精神之奠定',
    rule:'FRCP 26(b)(3)',
    desc:'聯邦最高法院經典奠基判決（引自 Hickok 2026、Issacharoff 2023、Beisner 2010）。宣示民事開示規則應獲寬廣自由之詮釋，使雙方於審前充分掌握相關事實、終結「突襲審判（trial by ambush）」；同時確立律師為準備訴訟所作成之訪談筆記與心證策略受工作成果保護，非經證明重大必要不得強制揭露。'
  },
  {
    seq:'判例 02',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國聯邦地院',
    title:'Zubulake v. UBS Warburg LLC',
    court:'S.D.N.Y. (Judge Scheindlin, 2003–2004), 216 F.R.D. 280 等系列裁定',
    issue:'電子儲存資訊（ESI）可取得性分級、費用移轉七要素（Cost-Shifting Test）與訴訟保留義務',
    rule:'FRCP 26(b)(2)(B), 37(e)',
    desc:'E-Discovery 時代最具影響力之系列裁定（引自楊佩文 2009、Beisner 2010、Beerdsen 2023）。區分線上活躍資料與離線備份磁帶之取得難度，建立判斷是否由請求方分擔復原費用之七項權衡要素，並確立訴訟合理可預見時啟動 Litigation Hold、書面通知與律師持續監督之保存三義務。'
  },
  {
    seq:'判例 03',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國聯邦地院',
    title:'Qualcomm, Inc. v. Broadcom Corp.',
    court:'S.D. Cal. (2008), 2008 WL 66932',
    issue:'隱匿數萬封關鍵電子郵件之鉅額司法制裁與律師認證責任',
    rule:'FRCP 26(g), 37',
    desc:'專利訴訟中原告未履行合理電子檢索義務，隱匿逾 46,000 封足以推翻其主張之關鍵電子郵件，遭法院裁罰 850 萬美元訴訟費用並追究代理律師 Rule 26(g) 調查簽署失職責任（引自楊佩文 2009、Beisner 2010）。'
  },
  {
    seq:'判例 04',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國最高法院',
    title:'Bell Atlantic Corp. v. Twombly & Ashcroft v. Iqbal',
    court:'U.S. Supreme Court (2007 / 2009), 550 U.S. 544; 556 U.S. 662',
    issue:'起訴狀「實質合理可信性（Plausibility Pleading）」審查門檻與防範高成本開示施壓',
    rule:'FRCP 8(a)(2), 12(b)(6)',
    desc:'最高法院明確考量反托拉斯與複雜訴訟中 Discovery 成本極度高昂、易迫使被告於審前屈服和解，遂提高起訴階段事實陳述門檻，將 Rule 12(b)(6) 打造成進入證據開示前之關鍵守門篩選器（引自 Hickok 2026、Issacharoff 2023、Beisner 2010）。'
  },
  {
    seq:'判例 05',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國最高法院',
    title:'Wal-Mart Stores, Inc. v. Dukes',
    court:'U.S. Supreme Court (2011), 564 U.S. 338',
    issue:'集團訴訟共同性要件、禁止「公式化審判（Trial by Formula）」與實體法抗辯權保障',
    rule:'FRCP 23(a)(2), 23(b)(2); Title VII; 28 U.S.C. § 2072(b)',
    desc:'Wolff (2013) 核心剖析案例：最高法院拒絕以統計抽樣取代個別補償聽證，確立依《規則授權法》，聯邦程序規則與管理型審理方式不得削減或修改 Title VII 實體法賦予雇主針對個別員工請求提出法定抗辯之權利。'
  },
  {
    seq:'判例 06',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國聯邦地院',
    title:'In re World Trade Center Disaster Site Litigation (9/11 First Responders)',
    court:'S.D.N.Y. (Judge Hellerstein, 2003–2012)',
    issue:'逾萬名 9/11 救災人員非集體合併訴訟之積極司法管理與和解實質審查',
    rule:'ATSSSA 聯邦補償與責任限制法; FRCP 16, 42',
    desc:'Wolff (2013) 藉此案論證管理型司法之正面授權基礎：因國會於 ATSSSA 特別立法設定賠償上限與南區聯邦地院專屬管轄，底層實體法政策本身即賦予承審法官積極主導核心開示、建置資料庫並介入審查非集體總括和解公平性之正當職權。'
  },
  {
    seq:'判例 07',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國聯邦地院',
    title:'Digital Sin, Inc. v. Does 1–176',
    court:'S.D.N.Y. (Judge Nathan, 2012), 279 F.R.D. 239',
    issue:'BitTorrent 群集下載著作權訴訟之共同被告合併審查與早期 Rule 26(d) 傳票保護令',
    rule:'FRCP 20(a), 26(c), 26(d), 45',
    desc:'Wolff (2013) 分析案例：原告於 26(f) 會議前聲請提前向 ISP 發出傳票調取數百個 IP 訂戶個資；法院一方面顧及著作權實體救濟需求准許早期取證，另一方面核發嚴格保護令允許匿名異議並防範原告濫用困窘效應進行敲詐式逼和。'
  },
  {
    seq:'判例 08',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國多區訴訟 (MDL)',
    title:'In re 3M Combat Arms Earplug Products Liability Litigation',
    court:'N.D. Fla. (MDL No. 2885, 2022)',
    issue:'史上最大規模逾二十萬件多區合併訴訟（MDL）審前管理與子公司破產聲請之管轄衝突',
    rule:'28 U.S.C. § 1407; FRCP 16; Bankruptcy Code § 362',
    desc:'Issacharoff & McKenzie (2023) 探討「結構管理主義」之代表案例：展現 MDL 法官透過演算法篩選、Bellwether 示範審判管理海量請求時，企業試圖將責任切入破產法庭以尋求全面自動停止（Automatic Stay）所引發之跨體系程序競合。'
  },
  {
    seq:'判例 09',jur:'us',track:'track-a',trackLabel:'軌道 A｜美國第三巡迴上訴法院',
    title:'In re LTL Management, LLC (Johnson & Johnson Talc Litigation)',
    court:'U.S. Court of Appeals for the 3d Cir. (2023), 64 F.4th 84',
    issue:'「德州兩步併購（Texas Two-Step）」分拆破產以規避大規模侵權訴訟與開示之善意審查',
    rule:'Bankruptcy Code § 1112(b) (Good Faith); MDL Pretrial Management',
    desc:'Issacharoff & McKenzie (2023) 指出第三巡迴法院以欠缺迫切財務困境（financial distress）為由駁回破產聲請，遏阻財務健全母公司藉由組織重組架空聯邦民事審前程序與陪審團審判權。'
  },
  {
    seq:'判例 10',jur:'tw',track:'track-c',trackLabel:'軌道 C｜台灣智財法院',
    title:'智慧財產法院 105 年度民專訴字第 53 號、第 62 號民事判決',
    court:'台灣智慧財產法院（2016）',
    issue:'智慧財產訴訟中無正當理由抗拒文書提出命令之擬制真實制裁效力',
    rule:'民事訴訟法第 344 條、第 345 條',
    desc:'蔡志宏、鄭煜賢 (2025) 引用之本土實務標竿：當事人就持有之關鍵技術或帳冊文書無正當理由拒絕依法院命令提出時，法院依民訴第 345 條審酌全辯論意旨認對造關於該文書之主張為真實，展現我國法落實強制開示威懾之具體實踐。'
  },
  {
    seq:'判例 11',jur:'tw',track:'track-c',trackLabel:'軌道 C｜台灣智財法院',
    title:'智慧財產法院 106 年度民秘聲字第 9 號民事裁定',
    court:'台灣智慧財產法院（2017）',
    issue:'營業秘密訴訟證據提出與秘密保持命令之保護平衡',
    rule:'智慧財產案件審理法第 36 條（舊法第 11 條）',
    desc:'蔡志宏、鄭煜賢 (2025) 援引說明：對照美國 FRCP 26(c) Protective Order 機制，透過核發秘密保持命令限制接觸訴訟資料之人選與使用目的，化解當事人因恐懼機密二次外洩而抗拒證據開示之僵局。'
  },
  {
    seq:'判例 12',jur:'tw',track:'track-c',trackLabel:'軌道 C｜台灣最高法院',
    title:'最高法院 110 年度台上字第 3193 號判決',
    court:'台灣最高法院（2021）',
    issue:'營業秘密侵害案件中「逆向工程（還原工程）」抗辯與主觀不法犯意之書證調查',
    rule:'營業秘密法第 2 條、第 10 條；民事訴訟法證據調查規範',
    desc:'蔡志宏、鄭煜賢 (2025) 藉此剖析：面對被告主張獨立研發或合法逆向工程時，原告如何鎖定前員工任職紀錄、內部通訊對話、研發歷程實驗紀錄與專利檢索軌跡聲請調查證據，突破主觀要件與接觸事實之證明瓶頸。'
  }
];

// 5. 多來源跨領域論點對照（6 大核心專題）
var compare=[
  [
    '專題一｜比例原則（Proportionality）的規範與經濟學本質',
    [
      ['軌道 A｜FRCP 26(b)(1) 成文條文','2015 年修正將比例原則移回開示範圍定義核心，明列六項衡量因素：爭點重要性、爭議金額、雙方取得相關資訊之相對落差、當事人資源、開示對解決爭點之重要性，以及負擔費用是否逾越可能利益（PDF p.60–61）。惟條文未規定量化公式與舉證責任分配。'],
      ['軌道 B｜Hickok (2026) 資訊價值模型','從決策科學切入，主張一項開示請求是否符合比例，取決於「淨期望資訊價值（Net VOI）」是否為正：唯有當新證據有足夠機率改變當事人後續起訴、即決判決或和解出價決策，且期望增益超過直接搜尋成本與策略底牌曝光成本（Revelation Cost）時，始具經濟合理性。'],
      ['軌道 B｜Beisner (2010) 企業抗辯批判','指出大型企業作為被告時，資料量遠大於個人原告，導致開示成本高度單向集中於被告，原告得以極低請求成本迫使被告支付高昂和解金（nuisance / extortionate settlements），主張必須強化法院早期限縮範圍之職責。']
    ],
    '成文法提供多維度衡平框架，Hickok 提供事前決策量化工具，Beisner 則揭示雙方資訊結構不對稱時之濫用風險；三者共同構成理解現代 Rule 26(b)(1) 之完整視角。'
  ],
  [
    '專題二｜電子儲存資訊（ESI）負擔、費用移轉與滅失制裁（Rule 26(b)(2)(B) & 37(e)）',
    [
      ['軌道 A｜FRCP 26(b)(2)(B) & 37(e) 現行條文','26(b)(2)(B) 規定提供方若證明 ESI 因不當負擔或高額成本而「無法合理取得（not reasonably accessible）」，原則無須提供，但法院仍得於請求方釋明 good cause 時附條件命開示（PDF p.61）。37(e) 則規定應保存之 ESI 因未採合理步驟滅失且無法補回時：(1) 有損害得採不逾必要之補救措施；(2) 唯獨認定具「剝奪他方使用之意圖」時，始得為不利推定、陪審團不利指示或駁回／缺席判決（PDF p.83–84）。'],
      ['軌道 B｜楊佩文 (2009) 與 Zubulake 標準','詳述 2006 年修法時之舊 Rule 37(f)「常規善意操作安全港」及 Zubulake 七項費用移轉要素（請求特定性、替代來源可得性、總成本與爭議金額比、雙方資源與控管能力、效益重要性等）。注意：舊 37(f) 已為 2015 年現行 37(e) 取代，兩代條文文字與主觀門檻不同，不得混用。'],
      ['軌道 B｜Beisner (2010) 改革倡議','批評舊安全港保護不足，導致企業因恐懼嚴厲滅失制裁而過度保存無關資料（over-preservation），其主張嚴格限定惡意始得重罰之觀點，與其後 2015 年 Rule 37(e)(2) 修法方向高度呼應（官方 Committee Note 原文待查證）。']
    ],
    '呈現美國電子開示法制從 2003 Zubulake 判例、2006 初次入法，到 2010 實務強烈反彈，最終收斂為現行 Rule 37(e) 雙層救濟架構之清晰演進脈絡。'
  ],
  [
    '專題三｜書本上的開示法規 vs. 實務中的「開示文化」（Law in Books vs. Law in Action）',
    [
      ['軌道 A｜FRCP 預設數量限制與強制機制','條文明定口頭詢問上限 10 人／單日 7 小時（Rule 30）、書面質詢上限 25 題（Rule 33）、爭議須經善意協商後聲請法院強制命令並預設移轉律師費（Rule 37(a)）。'],
      ['軌道 B｜Beerdsen (2023) 十年法院實證','檢視三個聯邦地院十年案件發現，關於突破 10 次詢問上限之正式裁定寥寥無幾；實務上律師社群形成強大的「無需法律之秩序」，普遍以私下互惠常規自行議定規則、規避向法官聲請裁定。當成文規則屢次修法試圖緊縮開示時，常被底層非正式常規吸收消解，且不熟稔地方潛規則之外部律師（Outsiders）易陷於不利。'],
      ['軌道 B｜Issacharoff & McKenzie (2023) 演算法管理','在大規模訴訟與海量電子文件場景，傳統人工協商亦面臨極限，促成關鍵字搜尋協議與技術輔助審查（TAR / Predictive Coding）成為新型態之技術管理常規。']
    ],
    '提醒研究者不可僅讀 FRCP 條文字面即推論美國法庭實況：成文條文提供談判底線（shadow of the law），日常運作則由律師非正式規範與管理技術共同驅動。'
  ],
  [
    '專題四｜管理型法官之權限邊界：程序效率 vs. 實體法政策',
    [
      ['軌道 A｜FRCP 16 & 28 U.S.C. §§ 2072–2074','Rule 16 賦予地區法院廣泛之審前排程、爭點簡化與和解管理裁量；但《規則授權法》（28 U.S.C. § 2072(b)，PDF p.6）明定聯邦程序規則「不得限縮、擴大或修改任何實體權利（shall not abridge, enlarge or modify any substantive right）」。'],
      ['軌道 B｜Wolff (2013) 實體法連動理論','反駁「程序規則完全中立於實體法」之迷思：當實體法強調個別責任抗辯時（如 Title VII 下之 Dukes 案），管理便宜即受嚴格限縮；反之當國會立法追求總額控管與集中救濟時（如 9/11 ATSSSA 法案），積極司法管理即獲實體政策正當化。'],
      ['軌道 B｜Issacharoff & McKenzie (2023) 結構反思','指出在當代超大型 MDL（佔聯邦民事未結案件極高比例）中，案件極少進入公判庭，審前開示與管理裁定實質上決定了數十萬當事人之最終實體分配結果。']
    ],
    '將 Discovery 從單純「取證技術」提升至「憲政權力分立與實體正義實現」之高度。'
  ],
  [
    '專題五｜美國 Discovery 六大工具於台灣民事與營業秘密訴訟之本土轉化',
    [
      ['軌道 A｜美國 FRCP Rules 30–36 體系','當事人主導、於審判前全面展開庭外宣誓證言錄取（Deposition）、廣泛類別文書與 ESI 提出（Production）、書面質詢（Interrogatories）與請求承認（Admission），輔以 Rule 26(c) AEO 等級保護令及 Rule 37 嚴厲失權／敗訴制裁。'],
      ['軌道 C｜蔡志宏、鄭煜賢 (2025) 台灣現行法四重轉化','針對台灣營業秘密訴訟「無體性、高度隱密、證據偏在被告內部伺服器」之痛點，提出不待修法即可操作之本土方案：(1) 民訴第 305 條第 2 項公證人前陳述書狀 → 庭外證言固定；(2) 民訴第 344 條第 1 項第 5 款文書提出命令＋第 345 條擬制真實 → 大規模內部研發／電磁紀錄調取；(3) 民訴第 195 條真實陳述＋第 199 條闡明＋第 268 條書狀先行 → 迫使特定抗辯事實；(4) 智審法第 35 條事證解明義務＋第 36 條秘密保持命令 → 兼顧揭露強制力與營業秘密防洩。']
    ],
    '嚴守法域界限（軌道 A 與軌道 C 不混同），為台灣實務工作者提供可直接寫入書狀與聲請狀之比較法轉化路徑。'
  ],
  [
    '專題六｜民事證據開示 vs. 刑事證據開示之結構性差異（背景對照）',
    [
      ['軌道 A｜聯邦民事訴訟（FRCP 26–37）','雙向對等強制揭露與請求，涵蓋任何非特權、相關且合乎比例之有利與不利資訊；雙方皆可動用傳票與六大工具，目的在徹底消除審判突襲並促成知情和解。'],
      ['軌道 C｜殷玉龍 (2014) 聯邦刑事證據開示','受憲法第五修正案不自證己罪特權與證人安全顧慮拘束，並非雙向全面對等：檢方依憲法 Brady / Bagley 判例負有揭露有利被告之重大無罪或彈劾證據義務，但原則上由檢方自行審查判斷，且 Ruiz 案認為認罪協商前憲法不強制揭露彈劾證據；被告則依 Fed. R. Crim. P. 16(b)、12.1、12.2 負有限之對等揭露義務（相關刑事判決原文待查證）。']
    ],
    '釐清「民事廣泛雙向開示」與「刑事憲法底線保護開示」之本質差異，避免將刑事 Brady 標準誤套於民事 FRCP。'
  ]
];

// 6. 重要程序與法律爭議（保留嚴謹「待查證」標記）
var issues=[
  ['1. Proportionality（比例原則）之舉證責任與量化權衡標準','Rule 26(b)(1) 雖明列六項考量因素，但條文並未明定由請求方抑或異議方就各因素負主要舉證責任。Hickok (2026) 提供期望資訊價值（VOI）經濟模型作為分析工具，惟美國各聯邦巡迴與地區法院就舉證分配之最新實務分歧細節，仍待查證 Committee Notes 與一手裁判全文。'],
  ['2. 2025 年生效之特權主張（Privilege Log）修法實務影響','現行 FRCP 16(b)(3)(B)(iv) 與 26(f)(3)(D) 要求當事人於早期規劃時即討論履行 Rule 26(b)(5)(A) 特權描述之「時間與方法」（2025-12-01 生效）。Beerdsen (2023) 指出實務早已盛行類別化清單（Categorical Logs），惟 2025 年修法之官方 Advisory Committee Note（H. Doc. 119-44）未收錄於條文 PDF 內，其具體修法說明待查證。'],
  ['3. 電子證據滅失 Rule 37(e)(2)「剝奪使用意圖（Intent to Deprive）」之認定','現行 Rule 37(e)(2) 將不利推定與駁回／缺席判決嚴格限縮於具「intent to deprive」之情形，取代 2006 年舊 Rule 37(f) 文字及部分巡迴法院過往容許以重大過失（gross negligence）作成不利推定之見解。至於情況證據如何推論主觀剝奪意圖，各巡迴法院具體判準待查證。'],
  ['4. Rule 30(b)(6) 組織代表證言之事前善意協商義務','歷史註記載明 Rule 30 曾於 2020 年修正，現行 30(b)(6) 要求發通知方與受通知組織於送達前或送達後即就「詢問事項（matters for examination）」善意協商。協商破裂時是否構成暫緩出庭事由，各地方規則與裁判見解待查證。'],
  ['5. 管理型司法效率與《規則授權法》實體權利保障之界限','Issacharoff (2023) 與 Wolff (2013) 揭示：在大型 MDL 或集體訴訟中，法官以審前排程、非正式會議或抽樣程序加速結案時，何時屬於合法程序管理、何時跨越 28 U.S.C. § 2072(b) 紅線侵害實體抗辯權或當事人程序主體性，仍為美國訴訟法學核心爭點。'],
  ['6. 非正式「開示文化」導致之透明度流失與內外行不對等','Beerdsen (2023) 實證指出，由於 99% 開示規則由律師私下協商變通，不僅使司法改革者難以透過修改 FRCP 條文導正實務，亦使欠缺在地人脈之小型事務所或公益原告律師在 Meet and Confer 談判中處於結構性弱勢。'],
  ['7. 台灣營業秘密訴訟「事證解明」與「防止摸索刺探」之實務拿捏','蔡志宏、鄭煜賢 (2025) 指出，依民訴第 344 條命提出內部研發電磁紀錄與智審法第 35 條命具體答辯時，原告須先盡何種程度之釋明責任始不構成不當摸索證明（Fishing Expedition），以及秘密保持命令是否足以完全消除技術外洩疑慮，為台灣實務持續攻防焦點。'],
  ['8. 官方條文彙編（CPRT-119HPRT61922.pdf）內部歷史註記細節備考','(1) Foreword 提及收錄 forms，惟 Appendix of Forms 已標記 abrogated（PDF p.4, 124）；(2) Historical Note 記載舊 Rule 37(f)（費用相關）於 1981 年廢止，2006 年曾增訂電子資訊安全港為 37(f)，2015 年再重編修訂為現行 37(e)，現行 37(f) 則規範未參與擬定開示計畫之制裁，閱讀不同年代文獻（如楊佩文 2009、Beisner 2010）時須特別注意條項演變。']
];

function $(s){return document.querySelector(s)}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function tbd(s){return esc(s).replace(/待查證/g,'<span class="tag tbd">待查證</span>')}

// A. 渲染首頁 9 大核心文獻即時總覽
var homeGrid=$('#homeSourceGrid');
if(homeGrid){
  allSources.forEach(function(s){
    var item=el('div','home-src-item');
    item.innerHTML=
      '<div class="home-src-top">'+
        '<span class="seq-badge">'+esc(s.num)+'</span>'+
        '<span class="tag '+esc(s.track)+'" style="margin-right:0">'+esc(s.trackLabel)+'</span>'+
      '</div>'+
      '<div class="home-src-name">'+esc(s.shortTitle)+'</div>'+
      '<div class="home-src-meta">'+esc(s.author)+'</div>'+
      '<div class="home-src-file">'+esc(s.path)+'</div>';
    homeGrid.appendChild(item);
  });
}

// B. 渲染跨學科四大研究專題矩陣
var pList=$('#pillarList');
if(pList){
  pillars.forEach(function(p){
    var card=el('article','pillar-card');
    card.innerHTML=
      '<div>'+
        '<div class="pillar-top">'+
          '<span class="seq-badge">'+esc(p.seq)+'</span>'+
          '<span class="tag '+esc(p.track)+'">'+esc(p.trackLabel)+'</span>'+
        '</div>'+
        '<h3 class="pillar-title">'+esc(p.name)+'</h3>'+
        '<div class="pillar-author">'+esc(p.author)+'</div>'+
        '<p class="pillar-desc">'+esc(p.desc)+'</p>'+
      '</div>'+
      '<div class="pillar-tags">'+
        p.tags.map(function(t){return '<span class="pillar-tag">'+esc(t)+'</span>'}).join('')+
      '</div>';
    pList.appendChild(card);
  });
}

// C. 渲染審前七大程序路線圖
var chart=$('#flowChart'),det=$('#flowDetail');
function showStage(i){
  var s=stages[i];
  [].forEach.call(chart.querySelectorAll('button'),function(b,j){b.setAttribute('aria-pressed',j===i)});
  det.innerHTML=
    '<h3><span class="seq-badge">'+esc(s.seq)+'</span> '+esc(s.name)+'（'+esc(s.sub)+'）</h3>'+
    '<ul>'+s.pts.map(function(p){return '<li>'+tbd(p)+'</li>'}).join('')+'</ul>'+
    '<p style="margin:12px 0 0;font-size:0.85rem;color:var(--muted)">⚖️ 關聯規範：'+s.rules.map(function(r){return esc(r)}).join('、')+'</p>';
}
if(chart&&det){
  stages.forEach(function(s,i){
    var li=el('li');
    var b=el('button','','<span class="step-kicker">'+esc(s.seq)+'</span><strong>'+esc(s.name)+'</strong><small>'+esc(s.sub)+'</small>');
    b.type='button';
    b.setAttribute('aria-pressed','false');
    b.addEventListener('click',function(){showStage(i)});
    li.appendChild(b);
    chart.appendChild(li);
  });
  showStage(0);
}

// D. 渲染 20 項核心法條索引與篩選器
var fl=$('#ruleFilters'),rList=$('#ruleList'),curRule='all';
var fopts=[
  ['all','全部規範 (20)'],
  ['plan','規劃、管理與總則 (3)'],
  ['tools','取證工具與第三人傳票 (11)'],
  ['dispute','制裁、要約與特權 (3)'],
  ['taiwan','台灣民訴與智審法轉化 (3)']
];
function drawRules(){
  if(!rList)return;
  rList.innerHTML='';
  rules.forEach(function(r,idx){
    if(curRule!=='all'&&r.cat!==curRule)return;
    var numBadge='法條 '+String(idx+1).padStart(2,'0');
    rList.appendChild(el('article','card',
      '<div><span class="seq-badge">'+numBadge+'</span><span class="tag '+esc(r.track)+'">'+esc(r.trackLabel)+'</span></div>'+
      '<h3>'+esc(r.num)+'｜'+esc(r.zh)+'</h3>'+
      '<p style="margin-bottom:8px"><span class="tag">'+esc(r.en)+'</span></p>'+
      '<p>'+tbd(r.desc)+'</p>'+
      (r.note?'<p style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--line);font-size:0.86rem;color:var(--muted)"><strong>跨文獻參照：</strong>'+tbd(r.note)+'</p>':'')+
      '<p style="margin-top:8px"><small style="color:var(--muted)">出處定位：'+esc(r.ref)+'</small></p>'
    ));
  });
}
if(fl){
  fopts.forEach(function(o){
    var b=el('button','',o[1]);
    b.type='button';
    b.setAttribute('aria-pressed',o[0]===curRule);
    b.addEventListener('click',function(){
      curRule=o[0];
      [].forEach.call(fl.children,function(x,i){x.setAttribute('aria-pressed',fopts[i][0]===curRule)});
      drawRules();
    });
    fl.appendChild(b);
  });
  drawRules();
}

// E. 渲染 12 宗經典與標竿判例庫（含美／台篩選器）
var cFl=$('#caseFilters'),cList=$('#caseList'),curCase='all';
var copts=[
  ['all','全部判例 (12)'],
  ['us','美國聯邦法院經典判例 (9)'],
  ['tw','台灣法院標竿裁判 (3)']
];
function drawCases(){
  if(!cList)return;
  cList.innerHTML='';
  cases.forEach(function(c){
    if(curCase!=='all'&&c.jur!==curCase)return;
    var card=el('article','case-card');
    card.innerHTML=
      '<div class="case-header">'+
        '<div><span class="seq-badge">'+esc(c.seq)+'</span><span class="tag '+esc(c.track)+'">'+esc(c.trackLabel)+'</span><h3 class="case-title" style="display:inline">'+esc(c.title)+'</h3></div>'+
        '<span class="case-court">'+esc(c.court)+'</span>'+
      '</div>'+
      '<div class="case-issue">📌 核心爭點：'+esc(c.issue)+'</div>'+
      '<div class="case-rule">⚖️ 關聯規範：'+esc(c.rule)+'</div>'+
      '<div class="case-desc">'+tbd(c.desc)+'</div>';
    cList.appendChild(card);
  });
}
if(cFl){
  copts.forEach(function(o){
    var b=el('button','',o[1]);
    b.type='button';
    b.setAttribute('aria-pressed',o[0]===curCase);
    b.addEventListener('click',function(){
      curCase=o[0];
      [].forEach.call(cFl.children,function(x,i){x.setAttribute('aria-pressed',copts[i][0]===curCase)});
      drawCases();
    });
    cFl.appendChild(b);
  });
  drawCases();
}

// F. 渲染多來源跨領域對照（預設展開第一組）
var cmpList=$('#cmpList');
if(cmpList){
  compare.forEach(function(x,idx){
    var h='<summary>'+esc(x[0])+'</summary>';
    x[1].forEach(function(r){
      var cls=r[0].indexOf('軌道 A')===0?'track-a':(r[0].indexOf('軌道 C')===0?'track-c':'track-b');
      h+='<div class="src"><span class="tag '+cls+'">'+esc(r[0])+'</span><p style="margin:6px 0 0">'+tbd(r[1])+'</p></div>';
    });
    h+='<p class="src-note">💡 <strong>跨文獻整合評析：</strong>'+tbd(x[2])+'</p>';
    var d=el('details','',h);
    if(idx===0)d.open=true;
    cmpList.appendChild(d);
  });
}

// G. 渲染重要程序及法律爭議
var issueList=$('#issueList');
if(issueList){
  issues.forEach(function(x,idx){
    var d=el('details','','<summary>'+esc(x[0])+'</summary><p>'+tbd(x[1])+'</p>');
    if(idx===0)d.open=true;
    issueList.appendChild(d);
  });
}

// H. 渲染底部 9 大文獻完整檔案庫（依三類分組）
var srcContainer=$('#sourceContainer');
if(srcContainer){
  var cats=[];
  allSources.forEach(function(s){if(cats.indexOf(s.cat)===-1)cats.push(s.cat)});
  cats.forEach(function(catName){
    srcContainer.appendChild(el('h3','source-cat-title','📁 '+esc(catName)));
    allSources.filter(function(s){return s.cat===catName}).forEach(function(it){
      var card=el('article','source-card');
      card.innerHTML=
        '<div class="source-card-header">'+
          '<div><span class="seq-badge">'+esc(it.num)+'</span><span class="tag '+esc(it.track)+'">'+esc(it.trackLabel)+'</span><span class="source-card-title">'+esc(it.title)+'</span></div>'+
          '<span class="source-card-meta">'+esc(it.author)+'</span>'+
        '</div>'+
        '<div class="source-card-path">檔案路徑：'+esc(it.path)+'</div>'+
        '<div class="source-card-desc">'+tbd(it.desc)+'</div>'+
        '<div class="source-card-usage">🎯 研究定位：'+esc(it.usage)+'</div>';
      srcContainer.appendChild(card);
    });
  });
}

// I. 側邊欄行動選單與滾動高亮
var sb=$('#sidebar'),mb=$('#menuBtn');
if(mb&&sb){
  mb.addEventListener('click',function(){var o=sb.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  sb.addEventListener('click',function(e){if(e.target.tagName==='A'){sb.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
}
var links=[].slice.call(document.querySelectorAll('.sidebar nav a'));
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)});
      }
    });
  },{rootMargin:'-25% 0px -65% 0px'});
  document.querySelectorAll('main section').forEach(function(s){io.observe(s)});
}
})();
