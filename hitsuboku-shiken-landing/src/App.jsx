import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Individual from "./pages/Individual";
import "./styles.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/individual" element={<Individual />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
  {
    title: "筆墨紙硯工作室",
    subtitle: "把紙上流動的筆觸，化作你在螢幕前的靈魂。",
    type: "hero"
  },
  {
    title: "我們的信念",
    content: `每一個 VTuber，都是一段被看見的故事。從第一張草圖，到第一次眨眼、第一次開台，角色不只是模型與參數——那是你的語氣、你的呼吸、你的舞台感。\n\n筆墨紙硯相信：好的角色，能把你從鏡頭後面拉進世界中央。`,
    type: "belief"
  },
  {
    title: "一條龍 V 皮製作",
    subtitle: "把零散的靈感，編織成可登場的你。",
    content: [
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
    type: "service"
  },
  {
    title: "客製化成長陪伴",
    subtitle: "內容與營運支援",
    content: [
      {
        title: "精華影片剪輯",
        desc: "把直播長段落，濃縮成能被分享、會被記住的 30–90 秒。"
      },
      {
        title: "周邊商品設計",
        desc: "從徽章到壓克力立牌，延伸你的辨識度，讓支持者帶你回家。"
      },
      {
        title: "場景與封面設計",
        desc: "一致的視覺語言，讓頻道的每個角落都有你的故事。"
      },
      {
        title: "活動企劃支援",
        desc: "企劃腳本、視覺主視覺、合作對接與流程控場，讓每次聯動都更順手。"
      }
    ],
    type: "service"
  },
  {
    title: "我們如何與你一起創作",
    text: `傾聽與定位：聊你的願望清單、忌雷與舞台目標，確立風格座標。\n視覺提案：Moodboard／配色／服裝版型與表情設定，一次看清未來的你。\n打樣與調整：小步快迭，讓每一次修改都有理由、有方向。\n上線與優化：提供開台前檢查表、設備與 OBS 建議，並在前幾場演出持續陪跑。\n長期陪伴：內容節奏、成長節點與活動規畫，成為你後台最安穩的一盞燈。`
  },
  {
    title: "我們在意的細節",
    text: `角色一致性：外觀、待機、情緒與宣傳圖統一語言，形成記憶點。\n表情表現力：不只可愛，要能「演」。失落、得意、調皮都要成立。\n可維運性：日常好用、檔案清楚、之後好擴充，不把複雜留給你。\n真實支持：你需要的是能用三年的品質，而不是三天的新鮮感。`
  },
  {
    title: "與我們合作",
    content: [
      "正在準備首發、希望「一次到位」的創作者",
      "已營運一段時間、想升級視覺與內容節奏的 VTuber",
      "欲啟動聯動或商品化的團隊／品牌／企劃單位"
    ],
    type: "target"
  },
  {
    title: "旅程的開始",
    content: `你帶來故事與聲音；\n我們負責把它雕成形、點上光。\n當直播燈亮起、彈幕緩緩浮現，你會知道——\n這個舞台，終於是你的了。`,
    type: "ending"
  },
  {
    title: "聯絡我們",
    content: `📩 來信／私訊：留下你的想法，我們回信帶你進場。\n\n請告訴我們：\n- 想做的風格\n- 預算帶\n- 期望上線時間\n- 是否需要周邊、影片剪輯或活動企劃\n- 參考範例（若有）`,
    type: "contact"
  }
];

function App() {
  const observerRef = useRef([]);
  
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section').forEach((section) => {
      observerRef.current.observe(section);
    });

    return () => observerRef.current.disconnect();
  }, []);

  const renderSection = (item, index) => {
    switch (item.type) {
      case "hero":
        return (
          <section className="min-h-screen flex flex-col justify-center items-center text-center p-8 hero-gradient text-gray-800 opacity-0">
            <h1 className="text-4xl md:text-6xl font-bold mb-12 tracking-widest hover-scale" style={{ writingMode: 'vertical-rl' }}>{item.title}</h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-600 hover-scale tracking-wide leading-loose">{item.subtitle}</p>
          </section>
        );

      case "belief":
        return (
          <section className="py-20 px-8 bg-white">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{item.title}</h2>
              {item.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-lg leading-relaxed mb-6 text-gray-700">{paragraph}</p>
              ))}
            </div>
          </section>
        );

      case "service":
        return (
          <section className="py-20 px-8 paper-texture opacity-0">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center hover-scale tracking-wider">{item.title}</h2>
              <p className="text-lg text-gray-600 mb-16 text-center tracking-wide">{item.subtitle}</p>
              <div className="grid md:grid-cols-2 gap-12">
                {item.content.map((service, i) => (
                  <div key={i} className="p-8 ink-border hover-scale bg-white/80 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold mb-6 tracking-wide">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed tracking-wide">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "style":
        return (
          <section className="py-20 px-8 paper-texture">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center tracking-wider">{item.title}</h2>
              <p className="text-lg text-gray-600 mb-16 text-center tracking-wide">{item.subtitle}</p>
              <div className="grid md:grid-cols-3 gap-12">
                {item.content.map((style, i) => (
                  <div key={i} className="p-8 ink-border hover-scale bg-white/80 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold mb-6 tracking-wide">{style.title}</h3>
                    <p className="text-gray-600 leading-relaxed tracking-wide">{style.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "target":
        return (
          <section className="py-20 px-8 bg-gray-900 text-white">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{item.title}</h2>
              <div className="space-y-6">
                {item.content.map((text, i) => (
                  <p key={i} className="text-lg text-gray-300 text-center">{text}</p>
                ))}
              </div>
            </div>
          </section>
        );

      case "ending":
        return (
          <section className="py-20 px-8 hero-gradient">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 tracking-wider text-gray-800">{item.title}</h2>
              {item.content.split("\n").map((line, i) => (
                <p key={i} className="text-lg mb-6 tracking-wide leading-loose text-gray-700">{line}</p>
              ))}
            </div>
          </section>
        );

      case "contact":
        return (
          <section className="py-20 px-8 paper-texture">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center tracking-wider">{item.title}</h2>
              <form 
                name="hitsubokuForm"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const data = {
                    timestamp: new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' }),
                    name: formData.get('name'),
                    email: formData.get('email'),
                    contact: formData.get('contact'),
                    services: formData.get('services'),
                    budget: formData.get('budget'),
                    notes: formData.get('notes')
                  };
                  
                  try {
                    const response = await fetch('/api/submit-form', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify(data)
                    });
                    
                    if (response.ok) {
                      alert('感謝您的訊息！我們會盡快回覆。');
                      e.target.reset();
                    } else {
                      throw new Error('提交失敗');
                    }
                  } catch (error) {
                    alert('抱歉，提交時發生錯誤。請稍後再試或直接聯繫我們。');
                    console.error('提交表單時發生錯誤:', error);
                  }
                }} 
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="group">
                      <label className="block mb-2 font-medium text-gray-700 tracking-wide">稱呼</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide transition-all duration-300 hover:bg-white/90"
                        placeholder="您的稱呼"
                      />
                    </div>
                    <div className="group">
                      <label className="block mb-2 font-medium text-gray-700 tracking-wide">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide transition-all duration-300 hover:bg-white/90"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="group">
                      <label className="block mb-2 font-medium text-gray-700 tracking-wide">其他聯絡方式（選填）</label>
                      <input
                        type="text"
                        name="contact"
                        className="block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide transition-all duration-300 hover:bg-white/90"
                        placeholder="Discord / Twitter / ..."
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-gray-700 tracking-wide">想做的風格與設定</span>
                      <textarea
                        name="services"
                        required
                        className="mt-1 block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide"
                        rows="3"
                        placeholder="請描述您期望的角色風格、性格特點、場景設定等..."
                      ></textarea>
                    </label>
                    <label className="block">
                      <span className="text-gray-700 tracking-wide">預算範圍與考量</span>
                      <textarea
                        name="budget"
                        required
                        className="mt-1 block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide"
                        rows="2"
                        placeholder="請說明您的預算範圍與特別考量的部分..."
                      ></textarea>
                    </label>
                    <label className="block">
                      <span className="text-gray-700 tracking-wide">期望上線時間與規劃</span>
                      <textarea
                        name="notes"
                        required
                        className="mt-1 block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide"
                        rows="2"
                        placeholder="請說明您的預計上線時間與階段性規劃..."
                      ></textarea>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block">
                    <span className="text-gray-700 tracking-wide">需要的服務項目（可複選）</span>
                    <div className="mt-2 grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <h3 className="font-semibold text-gray-800">一條龍製作</h3>
                        <label className="inline-flex items-center">
                          <input type="checkbox" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">人物設計</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input type="checkbox" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">立繪製作</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input type="checkbox" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">Live2D拆件</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input type="checkbox" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">Live2D建模</span>
                        </label>
                      </div>
                      <div className="space-y-3">
                        <h3 className="font-semibold text-gray-800">營運支援</h3>
                        <label className="inline-flex items-center">
                          <input type="checkbox" name="entry.1234567897" value="精華影片剪輯" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">精華影片剪輯</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input type="checkbox" name="entry.1234567897" value="周邊商品設計" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">周邊商品設計</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input type="checkbox" name="entry.1234567897" value="場景與封面設計" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">場景與封面設計</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input type="checkbox" name="entry.1234567897" value="活動企劃支援" className="form-checkbox text-gray-600"/>
                          <span className="ml-2 text-gray-700 tracking-wide">活動企劃支援</span>
                        </label>
                      </div>
                    </div>
                  </label>

                    <div className="group mb-6">
                      <label className="block mb-2 font-medium text-gray-700 tracking-wide">風格參考與補充說明</label>
                      <textarea
                        name="entry.1234567896"
                        className="block w-full px-4 py-3 bg-white/80 border border-gray-200 ink-border focus:outline-none focus:ring-1 focus:ring-gray-400 tracking-wide transition-all duration-300 hover:bg-white/90"
                        rows="4"
                        placeholder="請分享您喜歡的參考作品連結、特別需求、或任何補充說明..."
                      ></textarea>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-8">
                  <button 
                    type="submit" 
                    className="px-12 py-4 bg-gray-800 text-white tracking-wider hover:bg-gray-700 transition-colors duration-300 ink-border text-lg hover:scale-105 transform"
                  >
                    開啟創作之旅
                  </button>
                  <span className="text-sm text-gray-500 italic">我們會在 3-5 個工作天內回覆</span>
                </div>
              </form>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="font-sans">
      {content.map((item, index) => renderSection(item, index))}
    </div>
  );
}

export default App;
