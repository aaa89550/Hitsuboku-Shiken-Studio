import React from "react";
import { Link } from "react-router-dom";

// 將現有的個人勢委託頁面重命名並移動到新的位置
const currentContent = {
  title: "筆墨紙硯工作室",
  subtitle: "把紙上流動的筆觸，化作你在螢幕前的靈魂。",
  type: "hero",
  belief: {
    title: "我們的信念",
    content: `每一個 VTuber，都是一段被看見的故事。從第一張草圖，到第一次眨眼、第一次開台，角色不只是模型與參數——那是你的語氣、你的呼吸、你的舞台感。\n\n筆墨紙硯相信：好的角色，能把你從鏡頭後面拉進世界中央。`
  },
  service: {
    title: "一條龍 V 皮製作",
    subtitle: "把零散的靈感，編織成可登場的你。",
    items: [
      {
        title: "人物設計",
        desc: "從性格、舞台定位、配色與材質出發，提煉你的專屬象徵。"
      },
      {
        title: "立繪＋拆件",
        desc: "呈現完整人物張力，並拆分表情與細節，為建模打下基礎。"
      },
      {
        title: "建模動態",
        desc: "打造自然流暢的物理效果與臉部權重，讓角色在鏡頭前「像你本人」。"
      },
      {
        title: "協助調校",
        desc: "支援 OBS 與模型優化，確保你在第一次上線時能完美亮相。"
      }
    ]
  }
}
