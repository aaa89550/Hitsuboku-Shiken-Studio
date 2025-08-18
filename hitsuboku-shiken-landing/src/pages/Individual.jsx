import React from "react";

const content = {
  intro: {
    text: `每一個 VTuber，都是一段被看見的故事。
從第一張草圖，到第一次眨眼、第一次開台，角色不只是模型與參數——
那是你的語氣、你的呼吸、你的舞台感。
筆墨紙硯相信：好的角色，能把你從鏡頭後面拉進世界中央。`
  },
  vtuberCreation: {
    title: "一條龍 V 皮製作（角色誕生計畫）",
    subtitle: "把零散的靈感，編織成可登場的你。",
    steps: [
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
    ],
    conclusion: "我們希望，你第一次開鏡，就能聽到那句：「啊，這就是你。」"
  },
  customSupport: {
    title: "客製化成長陪伴（內容與營運支援）",
    subtitle: "角色只是開始，接下來是如何走得長久。",
    services: [
      {
        title: "精華影片 / 短影音剪輯",
        desc: "把直播長段落，濃縮成能被分享、會被記住的瞬間。"
      },
      {
        title: "周邊商品設計與製作",
        desc: "從徽章到壓克力立牌，延伸你的辨識度，讓支持者帶你回家。"
      },
      {
        title: "房間場景 / 封面 / 插圖",
        desc: "一致的視覺語言，讓頻道的每個角落都有你的故事。"
      },
      {
        title: "轉場動畫 / 開場影片",
        desc: "以節奏與畫面建立「登場儀式」，讓進場的每一秒都值得。"
      },
      {
        title: "聯動活動企劃與支援",
        desc: "從腳本、視覺到合作對接，讓每次聯動都更順手。"
      }
    ]
  }
,
  workflow: {
    title: "我們如何與你一起創作",
    steps: [
      {
        title: "傾聽與定位",
        desc: "聊你的願望清單、忌雷與舞台目標，確立風格座標。"
      },
      {
        title: "視覺提案",
        desc: "Moodboard／配色／服裝版型與表情設定，一次看清未來的你。"
      },
      {
        title: "打樣與調整",
        desc: "小步快迭，讓每一次修改都有理由、有方向。"
      },
      {
        title: "上線與優化",
        desc: "提供開台前檢查表、設備與 OBS 建議，並在前幾場演出持續陪跑。"
      },
      {
        title: "長期陪伴",
        desc: "內容節奏、成長節點與活動規畫，成為你後台最安穩的一盞燈。"
      }
    ]
  },
  details: {
    title: "我們在意的細節",
    points: [
      {
        title: "角色一致性",
        desc: "外觀、待機、情緒與宣傳圖統一語言，形成記憶點。"
      },
      {
        title: "表情表現力",
        desc: "不只可愛，要能「演」。失落、得意、調皮都要成立。"
      },
      {
        title: "可維運性",
        desc: "日常好用、檔案清楚、之後好擴充，不把複雜留給你。"
      },
      {
        title: "真實支持",
        desc: "你需要的是能用三年的品質，而不是三天的新鮮感。"
      }
    ]
  },
  target: {
    title: "適合誰",
    audiences: [
      "正在準備首發、希望「一次到位」的創作者",
      "已營運一段時間、想升級視覺與內容節奏的 VTuber",
      "欲啟動聯動或商品化的團隊／品牌／企劃單位"
    ]
  },
  outro: {
    text: `你帶來故事與聲音；
我們負責把它雕成形、點上光。
當直播燈亮起、彈幕緩緩浮現，你會知道——
這個舞台，終於是你的了。`
  }
};

function Individual() {
  const [formData, setFormData] = React.useState({
    name: "",
    contact: "",
    services: {
      character: [],
      custom: []
    },
    budget: "",
    timeline: "",
    style: "",
    notes: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      const [category, service] = name.split('.');
      setFormData(prev => ({
        ...prev,
        services: {
          ...prev.services,
          [category]: checked 
            ? [...prev.services[category], service]
            : prev.services[category].filter(s => s !== service)
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: 處理表單提交
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 介紹 */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-lg md:text-xl whitespace-pre-line text-center leading-relaxed">
            {content.intro.text}
          </div>
        </div>
      </section>

      {/* V皮製作 */}
      <section className="py-20 px-4 content-section">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-4 text-center">{content.vtuberCreation.title}</h2>
          <p className="text-xl mb-12 text-center">{content.vtuberCreation.subtitle}</p>
          <div className="grid md:grid-cols-2 gap-8">
            {content.vtuberCreation.steps.map(step => (
              <div key={step.title} className="border border-[#e5e5e5] p-8 transition-all hover:bg-[#f8f8f8]">
                <h3 className="text-xl font-medium mb-4">{step.title}</h3>
                <p className="text-[#666666]">{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xl mt-12 text-center font-serif">{content.vtuberCreation.conclusion}</p>
        </div>
      </section>

      {/* 客製化支援 */}
      <section className="py-20 px-4 content-section">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-medium mb-4 text-center">{content.customSupport.title}</h2>
          <p className="text-xl mb-12 text-center">{content.customSupport.subtitle}</p>
          <div className="grid md:grid-cols-2 gap-8">
            {content.customSupport.services.map(service => (
              <div key={service.title} className="border border-ink/10 p-8 bg-white/50 hover:bg-white transition-colors duration-300">
                <h3 className="text-xl font-medium mb-4">{service.title}</h3>
                <p className="text-ink/80">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 工作流程 */}
      <section className="py-20 px-4 border-t border-ink/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.workflow.title}</h2>
          <div className="space-y-8">
            {content.workflow.steps.map((step, index) => (
              <div key={step.title} className="border border-ink/10 p-8 bg-white/50 hover:bg-white transition-colors duration-300">
                <div className="flex items-start gap-6">
                  <span className="text-3xl font-serif text-ink/40">{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                    <p className="text-ink/80">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 細節 */}
      <section className="py-20 px-4 border-t border-ink/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.details.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {content.details.points.map(point => (
              <div key={point.title} className="border border-ink/10 p-8 bg-white/50 hover:bg-white transition-colors duration-300">
                <h3 className="text-xl font-medium mb-4">{point.title}</h3>
                <p className="text-ink/80">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 適合對象 */}
      <section className="py-20 px-4 border-t border-ink/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.target.title}</h2>
          <div className="space-y-4">
            {content.target.audiences.map(audience => (
              <div key={audience} className="border border-ink/10 p-8 bg-white/50 hover:bg-white transition-colors duration-300 text-center">
                {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 結語 */}
      <section className="py-20 px-4 border-t border-ink/10">
        <div className="container mx-auto max-w-3xl">
          <div className="text-lg md:text-xl whitespace-pre-line text-center">
            {content.outro.text}
          </div>
        </div>
      </section>

      {/* 表單 */}
      <section className="py-20 px-4 border-t border-ink/10">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-medium mb-12 text-center">聯絡我們</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block mb-2 font-medium">姓名 / 暱稱</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-ink/10 p-3 bg-white/50 focus:bg-white transition-colors duration-300 focus:outline-none focus:border-ink/30"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">聯絡信箱 / 社群帳號</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                className="w-full border border-ink/10 p-3 bg-white/50 focus:bg-white transition-colors duration-300 focus:outline-none focus:border-ink/30"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">想要的服務類型</label>
              <div className="space-y-6">
                <div className="bg-white/50 p-6 border border-ink/10">
                  <h3 className="font-medium mb-4">V皮製作：</h3>
                  <div className="space-y-3">
                    {["character_design", "illustration", "modeling", "setup"].map(service => (
                      <label key={service} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name={`character.${service}`}
                          onChange={handleChange}
                          className="border border-black"
                        />
                        <span>{
                          {
                            character_design: "人物設計",
                            illustration: "立繪＋拆件",
                            modeling: "建模動態",
                            setup: "協助調校"
                          }[service]
                        }</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">客製化服務：</h3>
                  <div className="space-y-3">
                    {[
                      "video_edit",
                      "merchandise",
                      "scene",
                      "cover",
                      "illustration",
                      "animation",
                      "event",
                      "other"
                    ].map(service => (
                      <label key={service} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name={`custom.${service}`}
                          onChange={handleChange}
                          className="border border-black"
                        />
                        <span>{
                          {
                            video_edit: "精華影片 / 短影音剪輯",
                            merchandise: "周邊商品設計與製作",
                            scene: "房間場景繪製",
                            cover: "封面設計",
                            illustration: "插圖繪製",
                            animation: "轉場動畫 / 開場影片製作",
                            event: "聯動活動企劃與支援",
                            other: "其他"
                          }[service]
                        }</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block mb-2 font-medium">預算範圍</label>
              <textarea
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full border border-ink/10 p-3 bg-white/50 focus:bg-white transition-colors duration-300 focus:outline-none focus:border-ink/30"
                rows="2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">預期上線時間</label>
              <textarea
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">參考範例 / 想要風格</label>
              <textarea
                name="style"
                value={formData.style}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">其他需求 / 備註</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="4"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn px-12 py-4"
              >
                送出委託需求
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Individual;
