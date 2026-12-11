import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  Camera,
  Send,
  Mic,
  ChevronRight,
  Gem,
  HeartHandshake,
  Gift,
  CloudSun,
  UserCheck,
  Loader2,
  RotateCcw,
  X,
  Info,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { BRAND_ASSETS } from '../data/assets';
import { useApp } from '../context/AppContext';
import { askAIStylist, ChatMessage } from '../services/aiService';
import { getProductById, getProductsByIds } from '../services/productService';

const SCENARIOS = [
  { key: '日常佩戴', label: '日常佩戴', icon: Gem, prompt: '请为我推荐适合日常通勤和休闲穿搭佩戴的老凤祥珠宝' },
  { key: '婚嫁珠宝', label: '婚嫁珠宝', icon: HeartHandshake, prompt: '准备挑选婚嫁三金与钻戒，请推荐典雅大气的老凤祥婚嫁臻品' },
  { key: '节日礼物', label: '节日礼物', icon: Gift, prompt: '想在节日或纪念日送给心爱的人一件有东方寓意的珠宝礼物，请推荐' },
  { key: '长辈礼赠', label: '长辈礼赠', icon: CloudSun, prompt: '想给母亲或长辈挑选寓意安康的黄金手镯或翡翠玉器，有什么推荐？' },
  { key: '个性搭配', label: '个性搭配', icon: UserCheck, prompt: '我想尝试新中式与现代轻奢混搭叠戴，请推荐灵动精致的款式' },
] as const;

const VOICE_QUICK_HINTS = [
  '预算5000左右送女友什么黄金吊坠合适？',
  '适合送妈妈的古法黄金手镯怎么选？',
  '新中式香槟色礼服怎么搭配老凤祥首饰？',
];

export const AIStylist: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    chatMessages,
    setChatMessages,
    clearChatHistory,
    openBookingModal,
    openServiceChat,
  } = useApp();

  const [input, setInput] = useState('');
  const [activeScenario, setActiveScenario] = useState<string>('日常佩戴');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showVoiceHints, setShowVoiceHints] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const handledProductRef = useRef<string | null>(null);

  const productParam = searchParams.get('product');

  const sendMessage = async (opts: {
    text: string;
    scenario?: string;
    productContext?: string;
  }) => {
    const cleanText = opts.text.trim();
    if (!cleanText && !opts.scenario) return;
    if (loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: cleanText || `查看「${opts.scenario}」推荐`,
      timestamp: '刚刚',
    };

    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setInput('');
    setShowVoiceHints(false);
    setLoading(true);

    try {
      const res = await askAIStylist({
        message: cleanText,
        scenario: opts.scenario,
        productContext: opts.productContext,
        history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      });

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        recommendedIds: res.recommendedIds,
        stylingTips: res.stylingTips,
        mode: res.mode,
        notice: res.notice,
        timestamp: '刚刚',
      };
      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'AI 珠宝顾问暂时繁忙，请稍后再试。';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  // Auto-handle product pairing deep-link from ProductDetail ("看看它适合怎样搭配")
  useEffect(() => {
    if (productParam && handledProductRef.current !== productParam) {
      handledProductRef.current = productParam;
      const product = getProductById(productParam);
      if (product) {
        sendMessage({
          text: `我刚刚查看了「${product.name}」，请告诉我它适合怎样的穿搭风格与场合，以及推荐搭配哪些老凤祥饰品？`,
          productContext: `${product.name}（${product.category}，${product.craft}）`,
        });
        setSearchParams({}, { replace: true });
      }
    }
  }, [productParam]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [chatMessages.length, loading]);

  const latestWithRecs =
    [...chatMessages].reverse().find((m) => m.role === 'assistant' && m.recommendedIds && m.recommendedIds.length > 0) ||
    chatMessages[0];
  const recommendedProducts = getProductsByIds(latestWithRecs?.recommendedIds || ['lfx-fwxr-05']);

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622] pb-32 lg:pb-0">
      <Header
        showBack
        inlineTitle="AI智能珠宝顾问"
        rightMode="ai"
        onActionClick={(action) => {
          if (action === 'history') setHistoryOpen((v) => !v);
        }}
      />

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-4 lg:pt-8">
        {/* Top Title matching Mockup #3 */}
        <section className="text-center space-y-1.5 mb-4 lg:mb-8">
          <h1 className="font-serif-brand text-[28px] sm:text-[32px] lg:text-[40px] font-semibold text-[#282622] tracking-[0.04em]">
            遇见属于你的珠宝
          </h1>
          <p className="text-[13.5px] sm:text-[15px] text-[#73552D]">
            「AI懂你，更懂珠宝」· 开启专属珠宝定制与搭配建议
          </p>
        </section>

        {/* Desktop Dual-Column Architecture: Left = Virtual Stylist + Chat | Right = Recommendations + Separate Entry to /ai-matching */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* LEFT COLUMN (7 cols on Desktop) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Greeting + Oriental Virtual Stylist Portrait matching Mockup #3 */}
            <div className="relative rounded-2xl bg-gradient-to-br from-[#FAF6EC] via-[#F6EEDF] to-[#EFE2C6]/65 border border-[#E8D5A8]/70 px-4 pt-4 pb-0 overflow-hidden silk-card-shadow">
              <div className="grid grid-cols-12 items-end gap-2">
                <div className="col-span-7 pb-5 self-center">
                  <div className="bg-white/95 rounded-2xl rounded-br-sm border border-[#E8D5A8]/75 p-3.5 sm:p-4 shadow-xs">
                    <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#282622]">
                      你好！我是老凤祥AI珠宝顾问。今天想为自己或心爱的人，挑选一件怎样的珠宝？
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px] sm:text-[12px]">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5F0E5] text-[#B18A42]">
                        {loading ? '正在为您推演方案...' : '智能聆听中...'}
                      </span>
                      <span className="text-[#8C877D]">AI在线服务</span>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 flex justify-end">
                  <div className="relative w-[138px] sm:w-[175px] aspect-[4/5] rounded-t-[90px] border-t-2 border-x-2 border-[#D7B977]/75 bg-[#FAF7EF] overflow-hidden shadow-inner">
                    <SmartImage
                      src={BRAND_ASSETS.aiStylistPortrait}
                      alt="老凤祥虚拟AI珠宝顾问"
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Scenario Quick-Select Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              {SCENARIOS.map((sc) => {
                const Icon = sc.icon;
                const active = activeScenario === sc.key;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    onClick={() => {
                      setActiveScenario(sc.key);
                      sendMessage({ text: sc.prompt, scenario: sc.key });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F5EBD4] border-[#C7A45B] text-[#73552D] font-medium shadow-xs'
                        : 'bg-white border-[#E8D5A8]/80 text-[#282622] hover:border-[#C7A45B]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#B18A42]" />
                    {sc.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive Conversation Stream */}
            <div className="bg-white rounded-2xl border border-[#E8D5A8]/70 silk-card-shadow overflow-hidden">
              <div className="px-4 py-3 border-b border-[#F5F0E5] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[13.5px] font-medium text-[#73552D]">
                  <Sparkles className="w-4 h-4 text-[#B18A42]" />
                  <span>智能对话咨询</span>
                </div>
                <button
                  type="button"
                  onClick={clearChatHistory}
                  className="inline-flex items-center gap-1 text-[12px] text-[#8C877D] hover:text-[#B18A42] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重新开始
                </button>
              </div>

              <div className="p-4 space-y-3.5 max-h-[380px] lg:max-h-[430px] overflow-y-auto">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#B18A42] text-[#FAF7EF] rounded-tr-sm'
                          : 'bg-[#FAF7EF] border border-[#E8D5A8]/70 text-[#282622] rounded-tl-sm'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>

                      {msg.stylingTips && msg.stylingTips.length > 0 && (
                        <ul className="mt-2.5 pt-2 border-t border-[#E8D5A8]/60 space-y-1 text-[12px] text-[#73552D]">
                          {msg.stylingTips.map((tip) => (
                            <li key={tip} className="flex items-start gap-1.5">
                              <span className="mt-1.5 w-1 h-1 rounded-full bg-[#B18A42] shrink-0" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {msg.notice && (
                        <p className="mt-2 pt-1.5 border-t border-[#E8D5A8]/50 text-[11px] text-[#8C877D] flex items-start gap-1">
                          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B18A42]" />
                          <span>{msg.notice}</span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-2 text-[13px] text-[#73552D] px-2 py-1">
                    <Loader2 className="w-4 h-4 animate-spin text-[#B18A42]" />
                    <span>老凤祥AI珠宝顾问正在结合百年美学库为您臻选...</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] text-red-800">
                    {errorMsg}
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Desktop Inline Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage({ text: input, scenario: activeScenario });
                }}
                className="hidden lg:flex items-center gap-2.5 p-3.5 border-t border-[#E8D5A8]/60 bg-[#FAF7EF]"
              >
                <button
                  type="button"
                  onClick={() => navigate('/ai-matching')}
                  title="前往上传穿搭照片搭配页"
                  className="w-10 h-10 rounded-full border border-[#E8D5A8] bg-white hover:border-[#B18A42] flex items-center justify-center text-[#73552D] cursor-pointer shrink-0"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="输入您的问题，如“适合送长辈的黄金手镯”或“新中式穿搭推荐”..."
                  className="flex-1 h-11 px-4 rounded-full bg-white border border-[#E8D5A8] text-[14px] focus:outline-none focus:border-[#B18A42]"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="px-5 h-11 rounded-full gold-button-gradient text-[#FAF7EF] text-[14px] font-medium flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                  发送
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols on Desktop): AI Recommendations + Entry Card to Separate Photo Matching Page */}
          <div className="lg:col-span-5 space-y-4">
            {/* AI Recommended Jewelry Card matching Mockup #3 */}
            <section className="bg-white rounded-2xl border border-[#E8D5A8]/75 p-4 sm:p-5 silk-card-shadow space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#C7A45B]" />
                  <h2 className="font-serif-brand text-[17px] sm:text-[18px] font-semibold text-[#282622]">
                    AI为你推荐 · 臻选好礼
                  </h2>
                </div>
                <span className="text-[11.5px] text-[#8C877D]">
                  共 {recommendedProducts.length} 款甄选
                </span>
              </div>

              <div className="space-y-4 divide-y divide-[#F5F0E5]">
                {recommendedProducts.map((item, idx) => (
                  <div key={item.id} className={idx > 0 ? 'pt-4' : ''}>
                    <div className="flex items-start gap-3.5">
                      <Link
                        to={`/product/${item.id}`}
                        className="w-[96px] h-[96px] sm:w-[108px] sm:h-[108px] rounded-xl overflow-hidden bg-[#F5F0E5] border border-[#E8D5A8]/60 shrink-0"
                      >
                        <SmartImage
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/product/${item.id}`}
                          className="font-serif-brand text-[16px] font-semibold text-[#282622] hover:text-[#B18A42] transition-colors line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-[12.5px] text-[#73552D] leading-relaxed line-clamp-3">
                          <strong className="font-medium text-[#282622]">【AI推荐理由】</strong>
                          {item.designMeaning}
                        </p>
                        <p className="mt-1 text-[11.5px] text-[#8C877D]">
                          适用场景：{item.occasions.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[12px] text-[#8C877D]">参考价</span>
                        <span className="text-[16px] font-semibold text-[#73552D] tabular-nums">
                          {item.priceDisplay}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/product/${item.id}`}
                          className="inline-flex items-center gap-0.5 px-3.5 py-1.5 rounded-full border border-[#C7A45B] bg-white hover:bg-[#FAF7EF] text-[12.5px] font-medium text-[#73552D] whitespace-nowrap"
                        >
                          查看详情
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openBookingModal({
                              type: '门店品鉴预约',
                              targetName: item.name,
                            })
                          }
                          className="inline-flex items-center gap-0.5 px-3.5 py-1.5 rounded-full gold-button-gradient text-[12.5px] font-medium text-[#FAF7EF] whitespace-nowrap cursor-pointer"
                        >
                          立即咨询
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Separate Page Entry Card for Outfit Photo Matching (navigates to /ai-matching) */}
            <section className="rounded-2xl border border-[#C7A45B]/75 bg-gradient-to-br from-[#FAF4E5] via-[#F4E8CD] to-[#EFE0BE] p-5 text-center silk-card-shadow space-y-2.5">
              <div className="flex items-center justify-center gap-2">
                <Camera className="w-5 h-5 text-[#73552D]" />
                <h2 className="font-serif-brand text-[17.5px] sm:text-[19px] font-semibold text-[#282622]">
                  上传穿搭照片，获取珠宝搭配建议
                </h2>
              </div>
              <p className="text-[13px] text-[#73552D]">
                AI智能视觉分析，为您定制专属珠宝搭配方案
              </p>
              <div className="pt-1">
                <Link
                  to="/ai-matching"
                  className="inline-flex items-center justify-center gap-1 px-6 py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[13.5px] font-medium shadow-sm"
                >
                  点击上传穿搭 / 拍照测评
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </section>

            {/* Quick Human Consultant Bridge */}
            <div className="bg-white rounded-2xl border border-[#E8D5A8]/65 px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13.5px] font-medium text-[#282622]">需要线下真品试戴或定制咨询？</p>
                <p className="text-[12px] text-[#8C877D]">预约老凤祥门店尊享一对一珠宝顾问服务</p>
              </div>
              <button
                type="button"
                onClick={() => openServiceChat('AI搭配转人工与门店咨询')}
                className="px-3.5 py-1.5 rounded-full border border-[#C7A45B] text-[12.5px] text-[#73552D] hover:bg-[#FAF7EF] whitespace-nowrap cursor-pointer"
              >
                联系顾问
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile History Drawer */}
      {historyOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex items-end">
          <div className="absolute inset-0 bg-[#282622]/40" onClick={() => setHistoryOpen(false)} />
          <div className="relative w-full bg-[#FAF7EF] rounded-t-3xl border-t border-[#E8D5A8] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-brand text-[17px] font-semibold">对话上下文管理</h3>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[13px] text-[#73552D]">
              当前已保存 {chatMessages.length} 条连续对话记录，支持结合上下文继续追问。
            </p>
            <button
              type="button"
              onClick={() => {
                clearChatHistory();
                setHistoryOpen(false);
              }}
              className="w-full py-2.5 rounded-full border border-[#C7A45B] text-[#73552D] text-[13.5px] font-medium cursor-pointer"
            >
              清空记录并开启新对话
            </button>
          </div>
        </div>
      )}

      {/* Mobile Floating Chat Input Bar pinned cleanly above BottomNav */}
      <div className="lg:hidden fixed bottom-[58px] left-0 right-0 z-30 bg-[#FAF7EF]/95 backdrop-blur-md border-t border-[#E8D5A8]/70 px-3 py-2">
        {showVoiceHints && (
          <div className="mb-2 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {VOICE_QUICK_HINTS.map((hint) => (
              <button
                key={hint}
                type="button"
                onClick={() => sendMessage({ text: hint, scenario: activeScenario })}
                className="px-3 py-1.5 rounded-full bg-white border border-[#E8D5A8] text-[12px] text-[#73552D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {hint}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage({ text: input, scenario: activeScenario });
          }}
          className="flex items-center gap-2 max-w-[640px] mx-auto"
        >
          <button
            type="button"
            onClick={() => setShowVoiceHints((v) => !v)}
            aria-label="快捷提问示例"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#73552D] hover:bg-[#F5F0E5] shrink-0 cursor-pointer"
          >
            <Mic className="w-5 h-5" strokeWidth={1.6} />
          </button>

          <div className="flex-1 flex items-center gap-2 h-10 px-3 rounded-full bg-white border border-[#E8D5A8]">
            <Sparkles className="w-4 h-4 text-[#C7A45B] shrink-0" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="输入您的问题，如“适合送长辈的黄金手镯”..."
              className="w-full bg-transparent text-[13px] text-[#282622] placeholder:text-[#8C877D] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="发送问题"
              className="text-[#B18A42] disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};
