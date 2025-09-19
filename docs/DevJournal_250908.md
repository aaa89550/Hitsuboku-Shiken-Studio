# VTuber Agency 官網開發計畫 (Next.js + Headless CMS)

  #### 1. 專案目標與技術選型

     核心目標*: 建立一個高效能、易於內容管理、具備良好 SEO 且可擴展的品牌官網。
     技術棧 (Tech Stack)*:
         框架: Next.js* (基於 React)
         樣式: Tailwind CSS* (一個 Utility-First 的 CSS 框架，能快速建構現代化設計)
         內容管理: Headless CMS (推薦 Contentful 或 Sanity*，兩者都有優秀的免費方案)
         表單處理: Next.js API Routes + Resend* (用於發送 Email 通知的服務)
         部署: Vercel* (與 Next.js 完美整合，提供自動化部署與全球 CDN)

  ---

  #### 2. 開發階段與時程規劃 (預估 6 週)

  | 階段 | 主要目標 | 預估時程 |
  | :--- | :--- | :--- |
  | 第一週：基礎建設與遷移 | 建立 Next.js 專案，設定開發環境，遷移現有靜態頁面。 | 1 週 |
  | 第二週：核心版面與靜態內容 | 完成所有靜態頁面（如服務介紹）的 UI 開發與響應式設計。 | 1 週 |
  | 第三週：CMS 整合與模型建立 | 設定 Headless CMS，建立內容模型，並將 CMS 內容接入網站。 | 1 週 |
  | 第四週：動態內容頁面開發 | 開發「合作實績」與「VT學堂」的列表頁和詳情頁。 | 1 週 |
  | 第五週：互動功能與表單 | 建立委託表單，並透過 API Routes 處理表單提交。 | 1 週 |
  | 第六週：測試、優化與上線 | 進行最終測試、SEO 優化、效能調校，並正式上線。 | 1 週 |

  ---

  #### 3. 任務分解 (Task Breakdown)

  ##### 第一週：基礎建設與遷移
  *   [ ] 初始化 Next.js 專案。
  *   [ ] 設定 ESLint, Prettier, Husky 以確保程式碼品質。
  *   [ ] 安裝並設定 Tailwind CSS。
  *   [ ] 建立 GitHub 儲存庫，並將專案與 Vercel 連接，實現 CI/CD (持續整合/持續部署)。
  *   [ ] 註冊選定的 Headless CMS (例如 Contentful) 帳號。
  *   [ ] 將現有的 Header 等 React 組件遷移至 Next.js 專案結構中。

  ##### 第二週：核心版面與靜態內容
  *   [ ] 建立全站共用的 Layout 組件 (包含 Header 和 Footer)。
  *   [ ] 根據 VTuber-agency-dev-plan.md，完成靜態頁面的開發：
      *   首頁 (/)
      *   服務介紹及其子頁面 (/services/...)
      *   委託流程說明頁 (不含表單)
  *   [ ] 確保所有頁面在桌面、平板、手機上都有良好的響應式表現。

  ##### 第三週：CMS 整合與模型建立
  *   [ ] 在 Headless CMS 後台定義內容模型 (Content Models)：
         合作實績 (Portfolio)*: 欄位包含 標題, VTuber名稱, 繪師, 建模師, 封面圖, 作品詳情(Rich Text) 等。
         VT學堂 (Article)*: 欄位包含 標題, 摘要, 封面圖, 內容(Rich Text), 分類, 發布日期 等。
  *   [ ] 在 Next.js 專案中設定環境變數，安全地儲存 CMS 的 API 金鑰。
  *   [ ] 撰寫與 CMS 連接的服務模組 (/lib/cms.js)。

  ##### 第四週：動態內容頁面開發
     [ ] 合作實績頁面*:
      *   列表頁 (/portfolio): 使用 getStaticProps 在建置時獲取所有作品，並使用 ISR (增量靜態再生) 策略保持內容更新。
      *   詳情頁 (/portfolio/[slug]): 使用 getStaticPaths 和 getStaticProps 為每個作品生成獨立的靜態頁面。
     [ ] VT學堂頁面*:
      *   列表頁 (/academy): 實現方式同上。
      *   詳情頁 (/academy/[slug]): 實現方式同上。
  *   [ ] 實現作品集和課程的篩選、搜尋功能。

  ##### 第五週：互動功能與表單
  *   [ ] 開發「委託申請」和「創作者加入」的 React 表單組件。
  *   [ ] 建立對應的 Next.js API Routes (例如 /api/commission-form)。
  *   [ ] 在 API Route 中：
      *   驗證傳入的表單資料。
      *   使用 Resend 服務將表單內容格式化成 Email，發送到指定的信箱。
      *   回傳成功或失敗的狀態給前端。
  *   [ ] 在前端處理表單的提交中、成功、失敗等 UI 狀態。

  ##### 第六週：測試、優化與上線
     [ ] SEO 優化*: 使用 next-seo 套件或手動為每個頁面（特別是動態頁面）添加獨特的 title, description。
     [ ] 效能優化*:
      *   確保所有圖片都使用 Next.js 的 <Image> 組件進行優化。
      *   檢查 Vercel Analytics 分析網站效能指標。
     [ ] 跨瀏覽器測試*: 在 Chrome, Firefox, Safari 上進行最後的功能與視覺測試。
     [ ] CMS 教學*: 為您或您的團隊撰寫一份簡單的 Headless CMS 操作手冊。
  *   [ ] 將您的正式域名綁定到 Vercel 專案，正式上線。

  ---

  #### 4. 資源與前置作業

     帳號準備*:
      *   GitHub 帳號
      *   Vercel 帳號
      *   Contentful / Sanity 帳號
      *   Resend 帳號
     內容準備*:
      *   網站所需的文案、圖片、影片等素材。
      *   品牌 Logo、設計風格指南。

  這個計畫提供了一個清晰的執行路徑，讓您的專案能以穩健的步伐，從一個簡單的靜態網站，成長為一個功能完整且易於管理的專業平台。


## 第一週：基礎建設與遷移

範圍與目標                 
  - 從 Vite SPA 過渡到 Next.js（Pages Router，配合 getStaticProps/Paths 與後續 ISR）。
  - 建好基礎工程（Linter/Formatter/Husky/Tailwind）、CI/CD 與環境變數；完成共用 Layout/導航遷移。
  主要任務                       
  - 初始化專案
      - npx create-next-app@latest web（選 JS、Pages Router）
      - 套件：npm i -D eslint prettier husky 
  - 設定程式碼品質               
      - ESLint：React/Next 規則；Prettier：2 空白、分號
      - Husky：pre-commit 執行 lint-staged（針對 *.{js,jsx,css,md}）
  - Tailwind 安裝與配置        
      - npm i -D tailwindcss postcss autoprefixer && npx tailwindcss init -p
      - tailwind.config.js 指向 pages/**/*, components/**/*
      - globals.css 引入 Tailwind base/components/utilities
  - 專案結構與共用 Layout            
      - components/Header.jsx：由 react-router-dom <Link> 改 next/link
      - pages/_app.jsx 掛載全域樣式；pages/index.jsx 建立首頁骨架
      - 建立路由骨架：/services（父頁）、/individual、/enterprise、/creator（空白頁即可）
  - GitHub 與 Vercel                 
      - 建 repo、推送；Vercel 連線 repo，預覽環境自動部署
      - 設定環境變數（預留 CMS 金鑰，如 CMS_SPACE_ID, CMS_TOKEN）
  - CMS 帳號與準備               
      - 註冊 Contentful 或 Sanity；先僅取得 API 金鑰並記錄
      - lib/cms.js 建立占位接口（回傳空資料），下一週接入
                             
  建議指令與腳本                 

  - npm run dev | build | start     
  - npm run lint（eslint --max-warnings=0）
  - npm run format / format:check（prettier）
  - npx husky init 並新增 .husky/pre-commit：npx lint-staged                                                                                                                                                    
  交付與驗收                         
  - 本地與 Vercel 預覽可啟動；Header 正常、頁面骨架可導航
  - Lint/Format/Husky 生效；Tailwind 已整合
  - .env.local 與 Vercel 皆設定 CMS 相關變數占位
  - README/AGENTS.md 補充啟動與分支策略（可選）
  時間配置（1 週）             
  - D1 初始化/品質工具/Tailwind
  - D2 Layout + Header 遷移    
  - D3 路由骨架 + 基本樣式     
  - D4 GitHub/Vercel CI/CD 與環境變數
  - D5 文件化與驗收巡檢