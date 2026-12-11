import React, { useState } from 'react';
import {
  Sparkles,
  Wrench,
  FileSearch,
  RefreshCw,
  ShieldCheck,
  ChevronRight,
  Calendar,
  SearchCheck,
  Hammer,
  ShoppingBag,
  PhoneCall,
  ChevronDown,
  X,
  Info,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { BRAND_ASSETS } from '../data/assets';
import {
  SERVICE_ITEMS,
  SERVICE_PROCESS_STEPS,
  SERVICE_FAQS,
  ServiceItem,
} from '../data/services';
import { useApp } from '../context/AppContext';

const SERVICE_ICONS = {
  clean: Sparkles,
  repair: Wrench,
  cert: FileSearch,
  tradein: RefreshCw,
  track: ShieldCheck,
};

const STEP_ICONS = {
  calendar: Calendar,
  inspect: SearchCheck,
  craft: Hammer,
  pickup: ShoppingBag,
};

export const Services: React.FC = () => {
  const { openBookingModal, openServiceChat, appointments } = useApp();
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(['faq-1', 'faq-2']);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [promiseOpen, setPromiseOpen] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header showBack pageLabel="尊享服务" rightMode="services" />

      {/* HERO BANNER matching Reference Image 1 (Services mockup) */}
      <section className="relative bg-[#4A3620] overflow-hidden min-h-[225px] sm:min-h-[280px] lg:min-h-[380px] flex items-center">
        <SmartImage
          src={BRAND_ASSETS.serviceAdvisorScene}
          alt="老凤祥珠宝顾问为客户提供专业售后服务"
          loading="eager"
          className="absolute right-0 top-0 bottom-0 w-full sm:w-[72%] lg:w-[60%] h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3D2B17]/95 via-[#513B21]/78 to-[#3D2B17]/15" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 lg:px-8 py-8 lg:py-14">
          <div className="max-w-lg space-y-2 lg:space-y-3.5">
            <p className="text-[12.5px] lg:text-[15px] text-[#E8D5A8] tracking-[0.08em]">
              不止于购买，更在于长久陪伴
            </p>
            <h1 className="font-serif-brand text-[25px] sm:text-[32px] lg:text-[42px] font-semibold text-[#FFFDF7] leading-tight tracking-[0.03em]">
              百年传情 · 伴您岁岁相随
            </h1>
            <p className="text-[13px] lg:text-[15px] text-[#F5ECD9]/90">
              老凤祥全方位尊贵售后服务体系
            </p>
            <div className="pt-1.5">
              <button
                type="button"
                onClick={() => setPromiseOpen(true)}
                className="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-[#D8B872] hover:bg-[#E2C584] text-[#352512] text-[13px] font-medium transition-colors cursor-pointer"
              >
                了解服务承诺
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-6 lg:pt-12 space-y-7 lg:space-y-12">
        {/* 专业服务项目 — Exact 2-column card grid matching Reference Image 1 */}
        <section>
          <div className="mb-3.5 lg:mb-5">
            <h2 className="font-serif-brand text-[19px] lg:text-[26px] font-semibold text-[#282622]">
              专业服务项目
            </h2>
            <p className="text-[12.5px] lg:text-[14px] text-[#73552D] mt-0.5">
              百年匠心服务 · 守护珠宝华彩
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 lg:gap-4">
            {SERVICE_ITEMS.map((item) => {
              const Icon = SERVICE_ICONS[item.iconKey];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedService(item)}
                  className="group text-left bg-white hover:bg-[#FFFDF8] rounded-xl lg:rounded-2xl border border-[#E8D5A8]/75 px-3 py-3.5 sm:px-4 sm:py-4 flex items-center justify-between gap-2 silk-card-shadow transition-all hover:border-[#C7A45B] cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FAF4E4] border border-[#E8D5A8]/60 flex items-center justify-center text-[#B18A42] shrink-0">
                      <Icon className="w-[19px] h-[19px]" strokeWidth={1.55} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-[#282622] truncate">
                        {item.title}
                      </h3>
                      <p className="text-[11px] sm:text-[12px] text-[#8C877D] mt-0.5 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#C7A45B] group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              );
            })}
          </div>
        </section>

        {/* 服务流程 · 简单四步 — Horizontal 4 steps connected by golden line matching Reference Image 1 */}
        <section>
          <h2 className="font-serif-brand text-[19px] lg:text-[26px] font-semibold text-[#282622] mb-4 lg:mb-6">
            服务流程 · 简单四步
          </h2>

          <div className="bg-white/75 rounded-2xl border border-[#E8D5A8]/65 px-3 py-5 sm:px-6 sm:py-7 silk-card-shadow">
            <div className="relative">
              {/* Connecting Gold Line */}
              <div className="hidden sm:block absolute top-[20px] left-[12%] right-[12%] h-[1px] bg-[#D8BC82]" />
              <div className="sm:hidden absolute top-[18px] left-[10%] right-[10%] h-[1px] bg-[#D8BC82]" />

              <div className="grid grid-cols-4 gap-1.5 sm:gap-4 relative z-10">
                {SERVICE_PROCESS_STEPS.map((step) => {
                  const Icon = STEP_ICONS[step.iconKey];
                  return (
                    <div key={step.step} className="flex flex-col items-center text-center">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF7EF] border border-[#C7A45B]/75 flex items-center justify-center text-[#B18A42] shadow-2xs">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} />
                      </div>
                      <p className="mt-2.5 text-[11.5px] sm:text-[14px] font-semibold text-[#282622] leading-snug">
                        <span className="text-[#B18A42] tabular-nums mr-0.5">{step.step}</span>
                        {step.title}
                      </p>
                      <p className="mt-1 text-[10px] sm:text-[12px] text-[#8C877D] leading-snug">
                        {step.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Desktop 2-column split for FAQ + AI Customer Service / Mobile stacked matching Reference Image 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* 常见问题 FAQ Accordion */}
          <section className="lg:col-span-7">
            <h2 className="font-serif-brand text-[19px] lg:text-[24px] font-semibold text-[#282622] mb-3.5">
              常见问题 FAQ
            </h2>

            <div className="bg-white rounded-2xl border border-[#E8D5A8]/75 divide-y divide-[#F1E7D2] silk-card-shadow overflow-hidden">
              {SERVICE_FAQS.map((faq) => {
                const isOpen = openFaqIds.includes(faq.id);
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-[#FAF7EF]/60 transition-colors cursor-pointer"
                    >
                      <span className="text-[14px] sm:text-[15px] font-semibold text-[#282622]">
                        Q：{faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#B18A42] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-[13px] sm:text-[13.5px] leading-relaxed text-[#73552D]">
                        A：{faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11.5px] text-[#8C877D] flex items-start gap-1">
              <Info className="w-3.5 h-3.5 text-[#B18A42] shrink-0 mt-0.5" />
              <span>
                温馨提示：以上服务政策、免费保养范围、维修周期及鉴定项目说明均为展示引导内容，正式承诺与收费标准以老凤祥线下门店最新公示为准。
              </span>
            </p>
          </section>

          {/* AI 智能客服 + Bottom Dual Entry Card matching Reference Image 1 */}
          <section className="lg:col-span-5 space-y-3.5">
            <h2 className="font-serif-brand text-[19px] lg:text-[24px] font-semibold text-[#282622]">
              AI 智能客服
            </h2>

            {/* Champagne Gold AI Support Card */}
            <div className="rounded-2xl border border-[#C7A45B]/80 bg-gradient-to-r from-[#FAF3E1] via-[#F2E2BC] to-[#EAD3A0] p-4 sm:p-5 flex items-center justify-between gap-3 silk-card-shadow">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[14.5px] sm:text-[15.5px] font-semibold text-[#282622]">
                  <Sparkles className="w-4 h-4 text-[#B18A42] shrink-0" />
                  <span className="truncate">AI智能客服 | 专属顾问 24 小时在线解答</span>
                </div>
                <p className="text-[12px] sm:text-[12.5px] text-[#73552D] mt-1">
                  为您即时解答保养、维保、以旧换新及网点查询
                </p>
              </div>
              <button
                type="button"
                onClick={() => openServiceChat('尊享售后服务与保养咨询')}
                className="inline-flex items-center gap-0.5 px-4 py-2 rounded-full bg-[#DFC387] hover:bg-[#D5B572] border border-[#B18A42]/50 text-[#3B2B15] text-[12.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                立即咨询
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Dual Entry Card: Online Support | Book Store Visit */}
            <div className="bg-white rounded-2xl border border-[#E8D5A8]/75 grid grid-cols-2 divide-x divide-[#F1E7D2] silk-card-shadow overflow-hidden">
              <button
                type="button"
                onClick={() => openServiceChat('在线售后顾问咨询')}
                className="p-4 flex items-center justify-between gap-2 text-left hover:bg-[#FAF7EF] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <PhoneCall className="w-5 h-5 text-[#B18A42] shrink-0" strokeWidth={1.6} />
                  <div className="min-w-0">
                    <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#282622] truncate">
                      在线客服咨询
                    </p>
                    <p className="text-[11px] sm:text-[12px] text-[#8C877D] truncate">
                      专业客服实时解答
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#C7A45B] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => openBookingModal({ type: '珠宝清洁保养' })}
                className="p-4 flex items-center justify-between gap-2 text-left hover:bg-[#FAF7EF] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Calendar className="w-5 h-5 text-[#B18A42] shrink-0" strokeWidth={1.6} />
                  <div className="min-w-0">
                    <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#282622] truncate">
                      预约到店服务
                    </p>
                    <p className="text-[11px] sm:text-[12px] text-[#8C877D] truncate">
                      尊享专属到店通道
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#C7A45B] shrink-0" />
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Service Item Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setSelectedService(null)} />
          <div className="relative w-full sm:max-w-[460px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8D5A8]/60 pb-3">
              <div>
                <h3 className="font-serif-brand text-[19px] font-semibold text-[#282622]">
                  {selectedService.title}
                </h3>
                <p className="text-[12px] text-[#B18A42]">{selectedService.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[14px] leading-relaxed text-[#4E463C]">
              {selectedService.description}
            </p>

            {selectedService.id === 'after-sales-query' && (
              <div className="bg-white rounded-xl border border-[#E8D5A8]/70 p-3.5 space-y-2 max-h-48 overflow-y-auto">
                <p className="text-[12.5px] font-semibold text-[#73552D]">
                  当前本地预约 / 维保记录（{appointments.length} 笔）
                </p>
                {appointments.length === 0 ? (
                  <p className="text-[12.5px] text-[#8C877D]">暂无服务记录</p>
                ) : (
                  appointments.map((apt) => (
                    <div key={apt.id} className="text-[12px] py-1.5 border-t border-[#F5F0E5]">
                      <p className="font-medium text-[#282622]">
                        {apt.type} · {apt.status}
                      </p>
                      <p className="text-[#8C877D]">
                        {apt.storeName}（{apt.date} {apt.timeSlot}）
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            <p className="text-[12px] text-[#8C877D] bg-[#F5F0E5] rounded-xl p-3">
              政策说明：{selectedService.disclaimer}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  const topic = selectedService.title;
                  setSelectedService(null);
                  openServiceChat(topic);
                }}
                className="py-2.5 rounded-full border border-[#C7A45B] bg-white text-[#73552D] text-[13.5px] font-medium cursor-pointer"
              >
                咨询 AI 客服
              </button>
              <button
                type="button"
                onClick={() => {
                  const mapType =
                    selectedService.id === 'repair'
                      ? '维修评估咨询'
                      : selectedService.id === 'trade-in'
                      ? '以旧换新咨询'
                      : '珠宝清洁保养';
                  setSelectedService(null);
                  openBookingModal({ type: mapType, targetName: selectedService.title });
                }}
                className="py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[13.5px] font-medium cursor-pointer"
              >
                {selectedService.ctaLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Service Promise Modal */}
      {promiseOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setPromiseOpen(false)} />
          <div className="relative w-full sm:max-w-[460px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-brand text-[19px] font-semibold">老凤祥尊享服务理念</h3>
              <button
                type="button"
                onClick={() => setPromiseOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4E463C]">
              <p>1. <strong>透明评估</strong>：到店维保、清洁与以旧换新咨询均在客户确认后执行。</p>
              <p>2. <strong>匠心呵护</strong>：针对不同贵金属与宝石材质提供差异化清洁与修复建议。</p>
              <p>3. <strong>便捷预约</strong>：线上预约全国重点门店，减少等候时间，享顾问一对一接待。</p>
              <p className="text-[12px] text-[#8C877D] pt-2 border-t border-[#E8D5A8]/60">
                注：各项售后服务具体适用条件、是否免费及工期标准均为待核实配置项，请以老凤祥当地门店正式公布细则为准。
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPromiseOpen(false);
                openBookingModal({ type: '珠宝清洁保养' });
              }}
              className="w-full py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[14px] font-medium cursor-pointer"
            >
              立即预约到店服务
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
