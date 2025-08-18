import React from "react";

const content = {
  intro: {
    text: "讓你的品牌，透過 VTuber 與年輕世代對話。"
  },
  whatIsVtuber: {
    title: "VTuber 是什麼？",
    desc: `VTuber（Virtual YouTuber / Virtual Streamer），是以 虛擬角色形象 進行直播、短影音或活動合作的新興媒體形式。
他們有鮮明的人設、個性與粉絲社群，能以輕鬆、親切、娛樂化的方式與觀眾互動。
對品牌而言，VTuber 不僅是宣傳管道，更是一種 創造品牌情感連結 的媒介。`,
    capabilities: [
      "在產品導入時，製造年輕族群關注的話題",
      "透過遊戲、聊天、互動，讓品牌形象更立體、更有人味",
      "成為品牌代言人或合作夥伴，長期培養粉絲社群"
    ]
  },
  marketTrends: {
    title: "市場趨勢",
    trends: [
      {
        icon: "🌏",
        title: "全球市場持續高速成長",
        desc: "2023 年全球 VTuber 市場規模達 21.1 億美元，預計 2032 年將突破 113 億美元，年均複合成長率達 20.5%。"
      },
      {
        icon: "🎬",
        title: "年輕世代偏好短影音與精華片段",
        desc: "研究顯示，Z 世代更傾向消費 5–10 分鐘的精華內容，比起傳統廣告更有效率、更能吸引目光。"
      },
      {
        icon: "💡",
        title: "商業合作正快速增加",
        desc: "隨著粉絲基數提升，越來越多品牌選擇與 VTuber 合作，甚至打造 專屬 VTuber，以提升年輕市場滲透率。"
      }
    ],
    conclusion: "👉 現在正是品牌布局 VTuber 行銷的最佳時機！"
  },
  services: {
    title: "我們能為你做到什麼",
    requirements: [
      "品牌介紹",
      "欲行銷的產品",
      "行銷需求（製作專屬 VTuber 或媒合 VTuber 業配）",
      "相關預算"
    ],
    transition: "其餘交給我們。\n筆墨紙硯將替您完成：",
    offerings: [
      {
        title: "專屬 VTuber 角色製作",
        desc: "人物設定、立繪＋建模、動態調校"
      },
      {
        title: "個人勢 VTuber 業配合作媒合",
        desc: "精準挑選合適創作者，與品牌定位契合"
      },
      {
        title: "行銷企劃與活動設計",
        desc: "產品上市企劃、聯動活動、社群互動"
      },
      {
        title: "影音與周邊內容",
        desc: "精華剪輯、短影音、插畫與宣傳視覺設計"
      },
      {
        title: "全程專案管理",
        desc: "由我們作為單一窗口，控管時程、品質與交付"
      }
    ]
  },
  workflow: {
    title: "合作流程",
    steps: [
      {
        title: "填寫需求",
        desc: "品牌提交簡單的資料（介紹、產品、需求、預算）"
      },
      {
        title: "專人聯繫",
        desc: "我們與您確認細節與方向"
      },
      {
        title: "提出企劃",
        desc: "提供專屬行銷方案與 VTuber 規劃"
      },
      {
        title: "簽訂契約",
        desc: "明確保障交付內容與時程"
      },
      {
        title: "執行與回饋",
        desc: "完成專案並追蹤成效"
      }
    ]
  },
  promotion: {
    title: "限時優惠",
    text: "🎁 前 10 名委託者 將享有：\n👉 免企劃費用（價值 3,000 元）！\n（額滿即止，機會難得）"
  }
};

function Enterprise() {
  const [formData, setFormData] = React.useState({
    brandName: "",
    contact: {
      name: "",
      title: "",
      email: "",
      phone: ""
    },
    brandIntro: "",
    product: "",
    marketingNeeds: [],
    budget: "",
    notes: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        marketingNeeds: checked
          ? [...prev.marketingNeeds, name]
          : prev.marketingNeeds.filter(need => need !== name)
      }));
    } else if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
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
    <div className="bg-white min-h-screen">
      {/* 介紹 */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
            {content.intro.text}
          </h1>
        </div>
      </section>

      {/* VTuber 介紹 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">{content.whatIsVtuber.title}</h2>
          <div className="text-lg mb-12 whitespace-pre-line">
            {content.whatIsVtuber.desc}
          </div>
          <div className="text-lg mb-8">他們能：</div>
          <div className="space-y-4">
            {content.whatIsVtuber.capabilities.map((capability, index) => (
              <div key={index} className="border border-black p-6">
                {capability}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 市場趨勢 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.marketTrends.title}</h2>
          <div className="space-y-8">
            {content.marketTrends.trends.map((trend, index) => (
              <div key={index} className="border border-black p-6">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{trend.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{trend.title}：</h3>
                    <p className="text-lg">{trend.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xl font-bold mt-12 text-center">{content.marketTrends.conclusion}</p>
        </div>
      </section>

      {/* 服務內容 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.services.title}</h2>
          <div className="mb-12">
            <div className="text-lg mb-6">只要提供：</div>
            <div className="space-y-4">
              {content.services.requirements.map((req, index) => (
                <div key={index} className="border border-black p-4">
                  {req}
                </div>
              ))}
            </div>
          </div>
          <div className="text-lg mb-8 whitespace-pre-line">{content.services.transition}</div>
          <div className="grid md:grid-cols-2 gap-8">
            {content.services.offerings.map((service, index) => (
              <div key={index} className="border border-black p-6">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 合作流程 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.workflow.title}</h2>
          <div className="space-y-8">
            {content.workflow.steps.map((step, index) => (
              <div key={step.title} className="border border-black p-6">
                <div className="flex items-start gap-4">
                  <span className="text-2xl font-bold">{index + 1}.</span>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 限時優惠 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">{content.promotion.title}</h2>
          <div className="text-xl whitespace-pre-line text-center">
            {content.promotion.text}
          </div>
        </div>
      </section>

      {/* 表單 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-12 text-center">品牌委託登記表單</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block mb-2 font-bold">品牌名稱</label>
              <input
                type="text"
                name="brandName"
                value={formData.brandName}
                onChange={handleChange}
                className="w-full border border-black p-2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">聯絡人姓名 / 職稱</label>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="contact.name"
                  value={formData.contact.name}
                  onChange={handleChange}
                  placeholder="姓名"
                  className="border border-black p-2"
                  required
                />
                <input
                  type="text"
                  name="contact.title"
                  value={formData.contact.title}
                  onChange={handleChange}
                  placeholder="職稱"
                  className="border border-black p-2"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-bold">聯絡信箱 / 電話</label>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="contact.email"
                  value={formData.contact.email}
                  onChange={handleChange}
                  placeholder="信箱"
                  className="border border-black p-2"
                  required
                />
                <input
                  type="tel"
                  name="contact.phone"
                  value={formData.contact.phone}
                  onChange={handleChange}
                  placeholder="電話"
                  className="border border-black p-2"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-bold">品牌介紹</label>
              <textarea
                name="brandIntro"
                value={formData.brandIntro}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">欲行銷的產品</label>
              <textarea
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">行銷需求</label>
              <div className="space-y-2">
                {[
                  {id: "vtuber", label: "製作專屬 VTuber"},
                  {id: "collab", label: "個人勢 VTuber 業配合作"},
                  {id: "other", label: "其他"}
                ].map(need => (
                  <label key={need.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name={need.id}
                      checked={formData.marketingNeeds.includes(need.id)}
                      onChange={handleChange}
                      className="border border-black"
                    />
                    <span>{need.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block mb-2 font-bold">預算範圍</label>
              <textarea
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="2"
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
                className="border border-black px-8 py-3 font-bold hover:bg-black hover:text-white transition-colors"
              >
                📩 立即填寫表單，讓 VTuber 成為你品牌最強的行銷助力！
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Enterprise;
