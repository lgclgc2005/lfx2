import React, { useEffect, useState } from 'react';
import { X, Send, Sparkles, Calendar, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { askAIServiceChat } from '../services/aiService';

interface ServiceMsg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  notice?: string;
}

const QUICK_QUESTIONS = [
  '黄金饰品可以申请清洗保养吗？',
  '项链搭扣松动怎么预约维修？',
  '以旧换新需要携带哪些资料？',
  '如何核验商品证书与印记？',
];

export const ServiceChatModal: React.FC = () => {
  const { serviceChatTopic, closeServiceChat, openBookingModal } = useApp();
  const [messages, setMessages] = useState<ServiceMsg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (serviceChatTopic) {
      setMessages([
        {
          id: 'svc-welcome',
          role: 'assistant',
          text: `您好！欢迎咨询老凤祥「${serviceChatTopic}」。我是24小时AI智能客服，可为您解答保养清洗、维修检测、以旧换新、证书查验及门店预约指引。请问有什么可以帮您？`,
        },
      ]);
      setInput('');
    }
  }, [serviceChatTopic]);

  if (!serviceChatTopic) return null;

  const sendQuestion = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }]);
    setInput('');
    setLoading(true);
    try {
      const res = await askAIServiceChat(clean, serviceChatTopic);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: res.reply,
          notice: res.notice,
        },
      ]);
    } catch (err: unknown) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: err instanceof Error ? err.message : '在线客服暂时繁忙，您可直接点击下方按钮预约门店服务。',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-[#282622]/45 backdrop-blur-xs"
        onClick={closeServiceChat}
      />

      <div className="relative w-full sm:max-w-[460px] h-[80vh] sm:h-[600px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#F5F0E5] to-[#EFE5CE] border-b border-[#E8D5A8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full gold-button-gradient flex items-center justify-center text-[#FAF7EF]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[15.5px] font-serif-brand font-semibold text-[#282622]">
                老凤祥 AI 智能客服
              </h2>
              <p className="text-[11.5px] text-[#73552D]">专属售后与门店咨询 · 24小时在线</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeServiceChat}
            aria-label="关闭客服窗口"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#73552D] hover:bg-white/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#B18A42] text-[#FAF7EF] rounded-tr-sm'
                    : 'bg-white border border-[#E8D5A8]/70 text-[#282622] rounded-tl-sm shadow-xs'
                }`}
              >
                <p>{msg.text}</p>
                {msg.notice && (
                  <p className="mt-2 pt-1.5 border-t border-[#E8D5A8]/50 text-[11px] text-[#8C877D]">
                    {msg.notice}
                  </p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-[12.5px] text-[#8C877D] px-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#B18A42]" />
              正在为您查询老凤祥服务指引...
            </div>
          )}
        </div>

        {/* Quick prompts */}
        <div className="px-4 py-2 border-t border-[#E8D5A8]/50 bg-[#F5F0E5]/55 flex gap-2 overflow-x-auto no-scrollbar">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              className="px-3 py-1.5 rounded-full bg-white border border-[#E8D5A8] text-[12px] text-[#73552D] whitespace-nowrap shrink-0 hover:border-[#B18A42] cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className="p-3 bg-[#FAF7EF] border-t border-[#E8D5A8]/70 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => {
              closeServiceChat();
              openBookingModal({ type: '珠宝清洁保养' });
            }}
            title="转预约门店"
            className="w-10 h-10 rounded-full border border-[#E8D5A8] bg-white flex items-center justify-center text-[#B18A42] shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="请输入保养、维修、换新或门店问题..."
            className="flex-1 h-10 px-3.5 rounded-full bg-white border border-[#E8D5A8] text-[13.5px] focus:outline-none focus:border-[#B18A42]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="发送"
            className="w-10 h-10 rounded-full gold-button-gradient text-[#FAF7EF] flex items-center justify-center shrink-0 disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
