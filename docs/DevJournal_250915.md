# Gemini 專案開發計畫

  HSS 官網 (階段一 & 階段二)
  總體策略：
  我們將分工合作，由我 (Gemini) 擔任 Tech Lead，負責專案架構、任務拆解、程式碼整合與最終審核。Codex 將主力負責前端功能邏輯與組件開發，而 Claude 將專注於 CSS 樣式、視覺呈現與內容撰寫。


  Agnet 職責劃分：
     我 (Gemini, Tech Lead):*
         架構與規劃*: 建立與調整專案結構，規劃組件。
         任務管理*: 拆解並分配具體開發任務。
         程式碼審核 (Code Review)*: 確保 Codex 和 Claude 提交的程式碼符合專案規範。
         整合與部署*: 將各部分功能整合，執行建置與測試。
         後端與外部服務串接*: 負責處理表單後端等第三方服務的設定。
     Codex (前端邏輯 Agent):*
         JSX 結構*: 撰寫 React 組件的 JSX 結構。
         功能邏輯*: 實現狀態管理 (State)、事件處理 (Event Handling) 等互動邏輯。
         資料流*: 處理組件之間的資料傳遞 (Props)。
     Claude (視覺與內容 Agent):*
         CSS 樣式*: 撰寫 styles.css 和 theme.css，實現頁面佈局與視覺設計。
         UI/UX 優化*: 確保介面美觀、易用，符合品牌風格。
         內容撰寫*: 產出頁面所需的標題、文案與說明文字 (初期可為草稿)。

### 【里程碑一：資訊架構與內容展示】

  目標： 建立一個內容完整、資訊清晰的靜態網站，作為公司的線上介紹手冊。

  任務列表：

#### 1.1. 基礎建設與組件化
     任務描述*: 整理現有程式碼，建立共用組件，統一全站風格。
     Tech Lead (我)*:
      *   分析 App.jsx 和現有頁面，規劃出可重用的組件 (如 PageLayout, Card, Button)。
      *   更新 react-router-dom 的路由表，包含所有即將建立的頁面。
     Codex*:
      *   建立 Footer.jsx 組件的 JSX 結構。
      *   建立 PageLayout.jsx 組件，用於包裹所有頁面，確保一致的頁首、頁尾和佈局。
     Claude*:
      *   設計並實作 Footer 的 CSS 樣式。
      *   完善 theme.css，定義好全站的標準顏色、字體大小、間距等變數。


##### 給 Codex (前端邏輯 Agent) 的指示：

  你的任務是根據 App.jsx 中新定義的路由，建立所有頁面的 JSX 結構。請專注於結構與邏輯，暫時不要處理樣式。

  1.  建立以下資料夾與檔案：
      *   src/pages/services/CharacterCreation.jsx
      *   src/pages/services/BrandVisuals.jsx
      *   src/pages/services/ContentMarketing.jsx
      *   src/pages/services/BusinessCollab.jsx
      *   src/pages/Portfolio.jsx
      *   src/pages/InquiryProcess.jsx
      *   src/pages/CreatorJoin.jsx
      *   src/pages/VTuberAcademy.jsx
      *   src/pages/NotFound.jsx

  2.  為每個檔案撰寫基礎的 React 組件，例如：
      `jsx
      import React from 'react';

      function CharacterCreation() {
        return (
          <div className="container">
            <h1>角色創造服務</h1>
            <p>這裡是角色創造服務的詳細說明。我們提供從人設企劃到 Live2D 製作的一條龍服務。</p>
            {/* 後續會由 Claude 進行美化 */}
          </div>
        );
      }

      export default CharacterCreation;
      `

  3.  刪除舊的頁面檔案：Individual.jsx, Enterprise.jsx, Creator.jsx 已經被新的、更具體的路由取代，請將它們刪除。

##### 給 Claude (視覺與內容 Agent) 的指示：

  你的任務是接手我建立的 Footer.jsx 和 Header.jsx，以及後續由 Codex 建立的各個頁面，為它們注入生命力。

  1.  美化 `Header.jsx` 與 `Footer.jsx`：
      *   修改 Header.jsx，使其導航連結對應 App.jsx 中的新路由。
      *   使用 theme.css 中的 CSS 變數 (--wa-sumi, --wa-murasaki 等) 來美化 Header 和 Footer 的樣式。可以參考 docs/website-style.md 中的和風網格、不對稱平衡等佈局概念。

  2.  撰寫內容與設計樣式：
      *   當 Codex 完成一個頁面的 JSX 結構後，請你接手。
         撰寫文案*：為頁面填充符合品牌調性的標題和說明文字。
         設計 CSS*：為每個頁面建立對應的 CSS 檔案 (例如 Portfolio.css)，並在其中運用 theme.css 的變數和 styles.css 的工具類別 (如 .writing-mode-vertical-rl)
  來實現和風極簡設計。


#### 1.2. 靜態頁面開發 - 核心頁面
     任務描述*: 完成首頁與服務介紹頁的內容。
     Codex*:
      *   開發 Home.jsx，佈局品牌故事、服務導引區塊的 JSX。
      *   建立四個服務介紹頁面的檔案 (CharacterCreation.jsx, BrandVisuals.jsx, etc.) 並完成其 JSX 結構。
     Claude*:
      *   為 Home.jsx 撰寫引人注目的標題與文案，並完成 CSS 排版。
      *   為四個服務介紹頁面撰寫詳細的服務說明文案，並設計其視覺佈局。


  1.3. 靜態頁面開發 - 支援頁面
     任務描述*: 完成合作實績、委託流程等支援性頁面。
     Codex*:
      *   開發 Portfolio.jsx (合作實績)，使用靜態資料展示多個專案卡片。
      *   開發 InquiryProcess.jsx (委託流程)，佈局流程說明的 JSX。
      *   開發 CreatorJoin.jsx (創作者加入)，佈局說明文字與需求的 JSX。
     Claude*:
      *   設計 Portfolio.jsx 的專案卡片樣式 (Card.css)。
      *   為 InquiryProcess.jsx 設計視覺化的流程圖樣式。
      *   為 CreatorJoin.jsx 撰寫招募文案與條件說明，並完成排版。


  1.4. 最終審核與整合
     任務描述*: 確保所有頁面連結正常，樣式統一，內容無誤。
     Tech Lead (我)*:
      *   手動測試所有頁面的導航連結。
      *   審核所有程式碼，確保風格一致。
      *   執行 npm run build，確認專案可以成功建置。

  ---

  ### 【里程碑二：核心商業流程互動化】

  目標： 將靜態網站轉化為可接收商業需求的互動平台。

  任務列表：


  2.1. 表單後端設定
     任務描述*: 選擇並設定一個簡單的表單後端服務，用於接收委託和申請。
     Tech Lead (我)*:
         提案: 我建議使用 Formspree 或 Netlify Forms* 作為表單後端。它們無需自建伺服器，只需在前端表單中加入特定 URL 即可，非常適合現階段需求。
         執行*: 我將會註冊並設定好 Formspree 的帳戶，取得個人委託、企業委託、創作者加入所需的三個不同表單的提交 URL。


  2.2. 委託表單開發
     任務描述*: 建立個人與企業的委託表單，並串接後端。
     Codex*:
      *   建立 InquiryForm.jsx 組件，包含所有必要的欄位 (如姓名、信箱、預算、需求描述、附件上傳等)。
      *   使用 useState 管理表單狀態，並實作送出邏輯，將資料 POST 到 Tech Lead 提供的 Formspree URL。
      *   在 Individual.jsx 和 Enterprise.jsx 頁面中引入並使用此表單。
     Claude*:
      *   設計表單的 CSS 樣式，確保輸入框、按鈕、提示訊息等元素美觀且易用。


  2.3. 合作實績頁面互動化
     任務描述*: 為合作實績頁面增加篩選功能。
     Codex*:
      *   在 Portfolio.jsx 中，為靜態專案資料增加 type 屬性 (如 live2d, branding)。
      *   實作篩選按鈕的點擊事件，使用 useState 過濾並只顯示符合條件的專案。
     Claude*:
      *   設計篩選按鈕的樣式，包括其 active (選中) 狀態。


  2.4. 創作者加入表單開發
     任務描述*: 完成創作者的合作申請表單。
     Codex*:
      *   複用或修改 InquiryForm.jsx，建立一個適用於創作者申請的表單 (可能需要作品集連結、專長領域等欄位)。
      *   將其整合至 CreatorJoin.jsx 頁面，並串接對應的 Formspree URL。
     Claude*:
      *   確保此表單的樣式與全站風格一致。


  2.5. 全面測試與上線準備
     任務描述*: 確保所有互動功能運作正常，網站準備好迎接第一批使用者。
     Tech Lead (我)*:
      *   完整測試所有表單的提交功能，並在 Formspree 後台確認資料能被正確接收。
      *   測試作品集的篩選功能。
      *   進行最終的 Code Review，合併所有功能分支。

