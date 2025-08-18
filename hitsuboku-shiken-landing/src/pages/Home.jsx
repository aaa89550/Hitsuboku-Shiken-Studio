import React from "react";
import { Link } from "react-router-dom";

const content = {
  hero: {
    title: "筆墨紙硯工作室",
    subtitle: "承載千年的創造力，化為數位時代的力量。",
    description: "在這裡，夢想被看見，靈感得以成真。"
  },
  brand: {
    title: "我們的起點",
    content: `「筆墨紙硯」象徵著古今創作的根基。
它們記錄思想、孕育靈感，千年來承載著文化的重量。
如今，在數位時代，這份精神幻化而生，成為 筆墨紙硯工作室。
我們不只是服務，更像是筆墨紙硯化成人的延續，
帶著創造的底蘊，走進 VTuber 與數位內容的世界，
將熱愛轉化為支援，將文化化為新的舞台。`
  },
  mission: {
    title: "我們的使命",
    intro: "我們的起心動念，來自對 VTuber 文化的熱愛。VTuber 不只是娛樂，而是一種社群語言，能讓品牌、創作者與觀眾建立真誠的連結。",
    points: [
      {
        title: "對 個人 VTuber",
        desc: "我們協助角色誕生、內容規劃與出道支援，讓你不再孤單。"
      },
      {
        title: "對 企業品牌",
        desc: "我們設計整合行銷，從角色打造到業配合作，幫助你與年輕世代對話。"
      },
      {
        title: "對 創作者",
        desc: "我們提供契約、款項保障與專案管理，讓你專心創作，減少溝通負擔。"
      }
    ]
  },
  services: {
    title: "我們的服務",
    items: [
      {
        title: "角色與內容製作",
        desc: "人物設計、立繪＋建模、動態調校"
      },
      {
        title: "整合行銷企劃",
        desc: "產品宣傳、跨界聯動、VTuber 業配"
      },
      {
        title: "創作者後援",
        desc: "專案管理、契約保障、確保款項入帳"
      },
      {
        title: "多元合作資源",
        desc: "插畫、動畫、影音剪輯，涵蓋不同風格與價格帶"
      }
    ]
  },
  vision: {
    title: "我們的願景",
    content: `我們相信，
形式會改變，但創造的本質永不改變。
從筆墨紙硯到數位媒體，
我們都在延續同一個核心：
讓靈感落地，讓夢想成真。`,
    outro: `筆墨紙硯工作室，
希望與個人、品牌與創作者一同建構一個更穩固、更有願景的 VTuber 生態，
讓虛擬世界的故事，被更多人聽見。`
  },
  cta: {
    title: "📩 現在就與我們聯繫",
    subtitle: "無論你是 VTuber、創作者，還是品牌，\n我們都願意成為你的後援與橋樑。",
    description: "👉 一起把靈感化為價值，把合作化為長遠。",
    buttons: [
      { title: "我是個人勢", link: "/individual" },
      { title: "我是企業品牌", link: "/business" },
      { title: "我是創作者", link: "/creators-guide" }
    ]
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center justify-center text-center px-4 py-20">
        <div className="container mx-auto section-animate">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow">{content.hero.title}</h1>
          <p className="text-xl md:text-2xl mb-4 text-shadow">{content.hero.subtitle}</p>
          <p className="text-lg md:text-xl text-gray-300">{content.hero.description}</p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center section-animate">{content.brand.title}</h2>
          <div className="text-lg md:text-xl leading-relaxed whitespace-pre-line section-animate-delay-1">
            {content.brand.content}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center section-animate">{content.mission.title}</h2>
          <p className="text-lg md:text-xl mb-12 text-center section-animate-delay-1">{content.mission.intro}</p>
          <div className="grid md:grid-cols-3 gap-8">
            {content.mission.points.map((point, index) => (
              <div key={point.title} className={\`p-6 bg-gray-800 rounded-lg section-animate-delay-\${index + 1}\`}>
                <h3 className="text-xl font-bold mb-4">{point.title}</h3>
                <p className="text-gray-300">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center section-animate">{content.services.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {content.services.items.map((service, index) => (
              <div key={service.title} className={\`p-6 border border-gray-700 rounded-lg hover:border-gray-500 transition-colors section-animate-delay-\${index % 2 + 1}\`}>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-300">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center section-animate">{content.vision.title}</h2>
          <div className="text-lg md:text-xl leading-relaxed mb-8 whitespace-pre-line text-center section-animate-delay-1">
            {content.vision.content}
          </div>
          <div className="text-lg md:text-xl leading-relaxed whitespace-pre-line text-center section-animate-delay-2">
            {content.vision.outro}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 section-animate">{content.cta.title}</h2>
          <p className="text-lg md:text-xl mb-4 whitespace-pre-line section-animate-delay-1">{content.cta.subtitle}</p>
          <p className="text-lg md:text-xl mb-8 section-animate-delay-1">{content.cta.description}</p>
          <div className="flex flex-wrap justify-center gap-4 section-animate-delay-2">
            {content.cta.buttons.map(button => (
              <Link
                key={button.title}
                to={button.link}
                className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors"
              >
                {button.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
