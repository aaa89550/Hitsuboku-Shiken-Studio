# 2025.09.02 晚上

## Phase 1 - Week 2
### TODO

  Week 2 實作計畫：設計系統 & 核心版面架構

  目標： 將設計規範轉化為可重用的程式碼，並搭建全站的基礎版面。完成後，我們將擁有一個穩固的 UI 基礎，可加速後續所有頁面的開發。

  任務 1：建立設計系統 (Design System Setup)

  目標： 在 tailwind.config.ts 中定義全域的設計 token（顏色、字體、動畫），使其可在整個專案中作為工具類 (utility classes) 使用。

  1.1 - 配置 Tailwind 主題

   * 檔案： vtuber-agency/tailwind.config.ts
   * 動作： 擴展 theme 物件，加入我們計畫中的自訂顏色、字體和動畫效果。

    1     // tailwind.config.ts
    2     import type { Config } from "tailwindcss";
    3
    4     const config: Config = {
    5       content: [
    6         "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    7         "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    8         "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    9       ],
   10       theme: {
   11         extend: {
   12           // 整合兩份文件的顏色定義
   13           colors: {
   14             border: "hsl(var(--border))",
   15             input: "hsl(var(--input))",
   16             ring: "hsl(var(--ring))",
   17             background: "hsl(var(--background))",
   18             foreground: "hsl(var(--foreground))",
   19             primary: {
   20               DEFAULT: "hsl(var(--primary))",
   21               foreground: "hsl(var(--primary-foreground))",
   22               purple: "#8B5CF6",
   23               pink: "#EC4899",
   24             },
   25             secondary: {
   26               DEFAULT: "hsl(var(--secondary))",
   27               foreground: "hsl(var(--secondary-foreground))",
   28             },
   29             destructive: {
   30               DEFAULT: "hsl(var(--destructive))",
   31               foreground: "hsl(var(--destructive-foreground))",
   32             },
   33             muted: {
   34               DEFAULT: "hsl(var(--muted))",
   35               foreground: "hsl(var(--muted-foreground))",
   36             },
   37             accent: {
   38               DEFAULT: "hsl(var(--accent))",
   39               foreground: "hsl(var(--accent-foreground))",
   40               blue: "#3B82F6",
   41               cyan: "#06B6D4",
   42             },
   43             popover: {
   44               DEFAULT: "hsl(var(--popover))",
   45               foreground: "hsl(var(--popover-foreground))",
   46             },
   47             card: {
   48               DEFAULT: "hsl(var(--card))",
   49               foreground: "hsl(var(--card-foreground))",
   50             },
   51             // 和風色彩
   52             wa: {
   53               sumi: '#1a1a1a',      // 墨黑
   54               gofun: '#fffffb',     // 胡粉白
   55               murasaki: '#884898',  // 紫
   56               sakura: '#ffc0cb',    // 櫻色
   57               asagi: '#33a5b8',     // 淺蔥
   58             }
   59           },
   60           fontFamily: {
   61             mincho: ["var(--font-noto-serif-jp)", "serif"],
   62             gothic: ["var(--font-noto-sans-jp)", "sans-serif"],
   63           },
   64           keyframes: {
   65             float: {
   66               '0%, 100%': { transform: 'translateY(-4px)' },
   67               '50%': { transform: 'translateY(4px)' },
   68             }
   69           },
   70           animation: {
   71             float: 'float 6s ease-in-out infinite',
   72           }
   73         },
   74       },
   75       plugins: [],
   76     };
   77     export default config;

  1.2 - 載入網頁字體

   * 檔案： vtuber-agency/src/app/layout.tsx
   * 動作： 使用 next/font 從 Google Fonts 引入 Noto Serif JP 和 Noto Sans JP，並將其設定為 CSS 變數，以供 Tailwind 使用。

    1     // src/app/layout.tsx
    2     import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
    3     import "./globals.css";
    4
    5     const notoSerifJP = Noto_Serif_JP({
    6       subsets: ["latin"],
    7       weight: ["400", "700"],
    8       variable: "--font-noto-serif-jp",
    9     });
   10
   11     const noto SansJP = Noto_Sans_JP({
   12       subsets: ["latin"],
   13       weight: ["400", "700"],
   14       variable: "--font-noto-sans-jp",
   15     });
   16
   17     export default function RootLayout({
   18       children,
   19     }: {
   20       children: React.ReactNode;
   21     }) {
   22       return (
   23         <html lang="zh-TW" className={`${notoSerifJP.variable} ${notoSansJP.variable}`}>
   24           <body>{children}</body>
   25         </html>
   26       );
   27     }

  1.3 - 建立樣式合併工具函式

   * 檔案： vtuber-agency/src/lib/utils.ts
   * 動作： 建立一個名為 cn 的工具函式，用於安全地合併 Tailwind CSS 類名，避免樣式衝突。

   1     // src/lib/utils.ts
   2     import { type ClassValue, clsx } from "clsx";
   3     import { twMerge } from "tailwind-merge";
   4
   5     export function cn(...inputs: ClassValue[]) {
   6       return twMerge(clsx(inputs));
   7     }

  ---

  任務 2：建立基礎 UI 元件 (Foundational UI Components)

  目標： 建立第一個、也是最重要的 UI 元件：Button。它將基於 Radix UI，並使用 class-variance-authority (cva) 來管理多種視覺變體。

  2.1 - 安裝 CVA

   * 動作： 執行以下指令安裝 class-variance-authority。
   1     npm install class-variance-authority

  2.2 - 建立 Button 元件

   * 檔案： vtuber-agency/src/components/ui/Button.tsx
   * 動作： 建立一個功能強大、樣式可變的按鈕元件。

    1     // src/components/ui/Button.tsx
    2     import * as React from "react";
    3     import { Slot } from "@radix-ui/react-slot";
    4     import { cva, type VariantProps } from "class-variance-authority";
    5     import { cn } from "@/lib/utils";
    6
    7     const buttonVariants = cva(
    8       "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
      ,
    9       {
   10         variants: {
   11           variant: {
   12             default: "bg-primary-purple text-white hover:bg-primary-purple/90",
   13             destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
   14             outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
   15             secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
   16             ghost: "hover:bg-accent hover:text-accent-foreground",
   17             link: "text-primary underline-offset-4 hover:underline",
   18           },
   19           size: {
   20             default: "h-10 px-4 py-2",
   21             sm: "h-9 rounded-md px-3",
   22             lg: "h-11 rounded-md px-8",
   23             icon: "h-10 w-10",
   24           },
   25         },
   26         defaultVariants: {
   27           variant: "default",
   28           size: "default",
   29         },
   30       }
   31     );
   32
   33     export interface ButtonProps
   34       extends React.ButtonHTMLAttributes<HTMLButtonElement>,
   35         VariantProps<typeof buttonVariants> {
   36       asChild?: boolean;
   37     }
   38
   39     const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
   40       ({ className, variant, size, asChild = false, ...props }, ref) => {
   41         const Comp = asChild ? Slot : "button";
   42         return (
   43           <Comp
   44             className={cn(buttonVariants({ variant, size, className }))}
   45             ref={ref}
   46             {...props}
   47           />
   48         );
   49       }
   50     );
   51     Button.displayName = "Button";
   52
   53     export { Button, buttonVariants };

  ---

  任務 3：搭建全站版面架構 (Layout Architecture)

  目標： 建立在所有頁面中共享的 Header 和 Footer，並將它們應用於根佈局。

  3.1 - 建立 Header 元件

   * 檔案： vtuber-agency/src/components/layout/Header.tsx
   * 動作： 建立一個包含 Logo 和主要導航連結的響應式頁首。

    1     // src/components/layout/Header.tsx
    2     import Link from "next/link";
    3     import { Button } from "@/components/ui/Button";
    4 
    5     export default function Header() {
    6       const navLinks = [
    7         { href: "/services", label: "服務介紹" },
    8         { href: "/portfolio", label: "合作實績" },
    9         { href: "/vtuber-process", label: "個人委託" },
   10         { href: "/brand-process", label: "企業委託" },
   11         { href: "/academy", label: "VT學堂" },
   12       ];
   13 
   14       return (
   15         <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
   16           <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4">
   17             <Link href="/" className="font-mincho text-xl font-bold">
   18               筆墨紙硯
   19             </Link>
   20             <nav className="hidden md:flex md:items-center md:space-x-6">
   21               {navLinks.map((link) => (
   22                 <Link
   23                   key={link.href}
   24                   href={link.href}
   25                   className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
   26                 >
   27                   {link.label}
   28                 </Link>
   29               ))}
   30             </nav>
   31             <Button variant="outline" className="hidden md:flex">
   32               聯絡我們
   33             </Button>
   34             {/* Mobile menu button can be added here */}
   35           </div>
   36         </header>
   37       );
   38     }

  3.2 - 建立 Footer 元件

   * 檔案： vtuber-agency/src/components/layout/Footer.tsx
   * 動作： 建立一個包含版權資訊和社群連結的頁尾。

    1     // src/components/layout/Footer.tsx
    2     export default function Footer() {
    3       return (
    4         <footer className="border-t py-6 md:py-8">
    5           <div className="container mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
    6             <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
    7               © {new Date().getFullYear()} 筆墨紙硯工作室. All Rights Reserved.
    8             </p>
    9             <div className="flex items-center space-x-4">
   10               {/* Add social icons here */}
   11               <a href="#" className="text-muted-foreground hover:text-primary">Twitter</a>
   12               <a href="#" className="text-muted-foreground hover:text-primary">YouTube</a>
   13             </div>
   14           </div>
   15         </footer>
   16       );
   17     }

  3.3 - 整合至根佈局

   * 檔案： vtuber-agency/src/app/layout.tsx
   * 動作： 將 Header 和 Footer 引入並包裹主要內容區域。

    1     // src/app/layout.tsx
    2     // ... (font imports from step 1.2)
    3     import Header from "@/components/layout/Header";
    4     import Footer from "@/components/layout/Footer";
    5     import { cn } from "@/lib/utils";
    6 
    7     export default function RootLayout({
    8       children,
    9     }: {
   10       children: React.ReactNode;
   11     }) {
   12       return (
   13         <html lang="zh-TW" suppressHydrationWarning>
   14           <body
   15             className={cn(
   16               "min-h-screen bg-background font-gothic antialiased",
   17               notoSerifJP.variable,
   18               notoSansJP.variable
   19             )}
   20           >
   21             <div className="relative flex min-h-screen flex-col">
   22               <Header />
   23               <main className="flex-1">{children}</main>
   24               <Footer />
   25             </div>
   26           </body>
   27         </html>
   28       );
   29     }

  ---
  完成以上所有任務後，Week 2 的目標便已達成。我們將擁有一個包含設計系統、核心元件和全站版面的堅實基礎，可以順利進入後續頁面的開發。



# 2025.09.05 早上

## 準備回到阿飄Git點重做

### Gemini 整理記錄

好的，已完成 package.json 的分析。

  在您重置之前，這是 vtuber-agency 專案當前的狀態記錄：

  專案架構總結

   * 核心框架: Next.js 15.5.2，採用最新的 App Router 模式 (檔案結構位於 src/app)。
   * 樣式方案: Tailwind CSS v4，搭配 tailwind-merge 和 clsx 進行樣式管理。
   * 元件結構:
       * src/components/ui: 預計放置基於 Radix UI 封裝的基礎元件。
       * src/components/layout: 預計放置如 Header, Footer 等全域版面元件。
   * 內容管理 (CMS):
       * 專案根目錄下有 sanity 資料夾，用於 Sanity Studio 的配置。
       * sanity/schemas 內已定義 commission, creator, lesson, portfolio 等資料模型。
   * 程式碼品質: 整合了 ESLint (程式碼檢查) 和 Prettier (程式碼格式化)。
   * 類型系統: 專案已完全配置並使用 TypeScript。

  已安裝主要套件列表

  核心與框架
   * next: ^15.5.2
   * react: ^19.1.0
   * react-dom: ^19.1.0

  無障礙 UI 元件庫 (Headless UI)
   * @radix-ui/*: 大量安裝了 Radix UI 套件，包括 accordion, avatar, checkbox, dialog, dropdown-menu, select, toast 等，明確了元件庫的技術選型。

  表單處理與驗證
   * react-hook-form: ^7.62.0
   * zod: ^4.1.5 (用於資料驗證)
   * @hookform/resolvers: ^5.2.1 (Zod 與 React Hook Form 的整合)

  動畫
   * framer-motion: ^12.23.12
   * gsap: ^3.13.0

  內容與媒體
   * @sanity/client: ^7.10.0 (用於與 Sanity 後台連接)
   * @sanity/image-url: ^1.2.0 (處理 Sanity 圖片)
   * next-cloudinary: ^6.16.0 (整合 Cloudinary 媒體服務)

  其他工具
   * swiper: ^11.2.10 (輪播元件)
   * class-variance-authority: ^0.7.1 (管理元件變體樣式)

  這份記錄顯示，目前的專案不僅完成了初始化，還安裝了大量計畫書中提到的 Phase 2 以後的開發套件 (如 Radix, Swiper, Form 相關)。

