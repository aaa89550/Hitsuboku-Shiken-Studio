import React from "react";

const content = {
  intro: {
    text: "你的創作，值得更安心的舞台。"
  },
  mission: {
    title: "我們的使命",
    text: `對創作者來說，創作本身已經需要全心投入。
但現實裡，卻常常被「溝通」、「對接」、「款項保障」拖累心力。
筆墨紙硯工作室的存在，就是要成為你最穩固的後援。
我們不抽成、不介入你的創作收費，只以 合作發包 的方式配合。
讓你專心創作，把繁瑣的溝通和保障交給我們。`
  },
  benefits: {
    title: "我們能幫你做什麼？",
    items: [
      {
        title: "減少溝通負擔",
        desc: "由我們統一窗口，協助整理需求、篩選可行方案，讓你不用浪費時間在反覆來回。"
      },
      {
        title: "簽訂契約保障",
        desc: "每個專案都有定型化契約，保障交付品質與付款權益，避免「做了卻收不到錢」的風險。"
      },
      {
        title: "確保款項入帳",
        desc: "委託方的款項先由工作室收取，確認交付後再支付給創作者，讓你不必擔心拖款或跳票。"
      },
      {
        title: "不抽成，只做合作",
        desc: "我們並非仲介平台，不會從你的報酬裡抽成，你的創作費用將全數到你手上。"
      },
      {
        title: "開發案源，讓作品被更多人看見",
        desc: `我們主動拓展合作機會，包含個人勢 VTuber、品牌、企劃單位。
你不用自己找案子，就能有更多創作舞台。`
      }
    ]
  },
  targetCreators: {
    title: "適合加入的創作者",
    roles: [
      "繪師（角色設計 / 立繪＋拆件）",
      "建模師（Live2D 建模動態）",
      "動畫師（轉場動畫、開場影片）",
      "插畫師（封面 / 場景 / 插圖繪製）",
      "影音剪輯師（精華影片、短影音）",
      "其他相關創作領域，想要減少接案風險與成本的人"
    ]
  },
  workflow: {
    title: "合作模式",
    steps: [
      {
        title: "工作室開發案源",
        desc: "與委託者洽談需求與預算"
      },
      {
        title: "匹配合適創作者",
        desc: "依作品風格與專長媒合"
      },
      {
        title: "簽訂契約",
        desc: "由工作室作為中介，保障雙方權益"
      },
      {
        title: "專案管理",
        desc: "我們協助控管時程、統合回饋"
      },
      {
        title: "付款保障",
        desc: "委託者付款 → 工作室保管 → 驗收後全額支付創作者"
      }
    ]
  },
  outro: {
    title: "加入我們",
    text: `如果你希望：
把時間花在創作，而不是繁瑣溝通
接到更多案子，並且能安心創作
不用擔心報酬被拖欠或糾紛

那麼，筆墨紙硯，就是你的最佳選擇。`
  }
};

function Creator() {
  const [formData, setFormData] = React.useState({
    name: "",
    contact: "",
    expertise: [],
    portfolio: "",
    projectTypes: "",
    collaborationType: "",
    notes: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        expertise: checked
          ? [...prev.expertise, name]
          : prev.expertise.filter(skill => skill !== name)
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

      {/* 使命 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">{content.mission.title}</h2>
          <div className="text-lg whitespace-pre-line">
            {content.mission.text}
          </div>
        </div>
      </section>

      {/* 服務內容 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.benefits.title}</h2>
          <div className="space-y-8">
            {content.benefits.items.map(item => (
              <div key={item.title} className="border border-black p-6">
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="whitespace-pre-line">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 適合創作者 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{content.targetCreators.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {content.targetCreators.roles.map(role => (
              <div key={role} className="border border-black p-6 text-center">
                {role}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 合作模式 */}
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

      {/* 加入我們 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">{content.outro.title}</h2>
          <div className="text-lg whitespace-pre-line text-center mb-12">
            {content.outro.text}
          </div>
        </div>
      </section>

      {/* 表單 */}
      <section className="py-20 px-4 border-t border-black">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-12 text-center">創作者登記表單</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block mb-2 font-bold">姓名 / 暱稱</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-black p-2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">聯絡信箱 / 社群帳號</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                className="w-full border border-black p-2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">創作專長領域</label>
              <div className="space-y-2">
                {[
                  {id: "character", label: "人物設計"},
                  {id: "illustration", label: "立繪＋拆件"},
                  {id: "modeling", label: "建模動態"},
                  {id: "animation", label: "動畫製作"},
                  {id: "art", label: "插畫繪製"},
                  {id: "video", label: "影片剪輯"},
                  {id: "other", label: "其他"}
                ].map(specialty => (
                  <label key={specialty.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name={specialty.id}
                      checked={formData.expertise.includes(specialty.id)}
                      onChange={handleChange}
                      className="border border-black"
                    />
                    <span>{specialty.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block mb-2 font-bold">作品連結 / 範例</label>
              <textarea
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">可承接的案型或規模</label>
              <textarea
                name="projectTypes"
                value={formData.projectTypes}
                onChange={handleChange}
                className="w-full border border-black p-2"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">預期合作模式</label>
              <textarea
                name="collaborationType"
                value={formData.collaborationType}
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
                className="border border-black px-8 py-3 font-bold hover:bg-black hover:text-white transition-colors"
              >
                📩 現在就填寫表單，和我們一起把創作帶到更大的舞台。
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Creator;
