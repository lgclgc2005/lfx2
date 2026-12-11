import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  UserCheck,
  Gift,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Calendar,
  Heart,
  Trash2,
  X,
  Bell,
  Settings,
  Info,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MembershipCard } from '../components/MembershipCard';
import { SmartImage } from '../components/SmartImage';
import { BRAND_ASSETS } from '../data/assets';
import {
  DEMO_MEMBER_PROFILE,
  MEMBER_PRIVILEGES,
  MEMBER_EVENTS,
  MemberPrivilege,
} from '../data/membership';
import { getProductsByIds } from '../services/productService';
import { useApp } from '../context/AppContext';

const PRIVILEGE_ICONS = {
  concierge: UserCheck,
  birthday: Gift,
  care: ShieldCheck,
  salon: Sparkles,
};

type AccountPanel = 'favorites' | 'appointments' | 'orders' | null;

export const Member: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    favorites,
    toggleFavorite,
    appointments,
    cancelAppointment,
    orders,
    openBookingModal,
    showToast,
  } = useApp();

  const [activePanel, setActivePanel] = useState<AccountPanel>(null);
  const [benefitsModalOpen, setBenefitsModalOpen] = useState(false);
  const [selectedPrivilege, setSelectedPrivilege] = useState<MemberPrivilege | null>(null);
  const [utilityModal, setUtilityModal] = useState<'settings' | 'notifications' | null>(null);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'favorites' || tab === 'appointments' || tab === 'orders') {
      setActivePanel(tab);
    }
  }, [searchParams]);

  const favoriteProducts = getProductsByIds(favorites);

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header
        showBack
        pageLabel="会员中心"
        rightMode="member"
        onActionClick={(action) => {
          if (action === 'settings') setUtilityModal('settings');
          if (action === 'notifications') setUtilityModal('notifications');
        }}
      />

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-4 lg:pt-8 space-y-6 lg:space-y-10">
        {/* Top Section: Desktop 12-Col Split / Mobile Vertical Fidelity to Reference Image 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-7 items-start">
          {/* Champagne Gold Membership Card */}
          <div className="lg:col-span-6 space-y-3">
            <MembershipCard onOpenBenefits={() => setBenefitsModalOpen(true)} />
            <p className="text-[11px] text-[#8C877D] px-1 flex items-start gap-1">
              <Info className="w-3.5 h-3.5 text-[#B18A42] shrink-0 mt-0.5" />
              <span>{DEMO_MEMBER_PROFILE.tierNotice}</span>
            </p>
          </div>

          {/* Right on Desktop / Directly Below Card on Mobile: 3-Column Account Bar + Interactive Panel */}
          <div className="lg:col-span-6 space-y-4">
            {/* 3-Column Account Summary matching Reference Image 2 */}
            <div className="bg-white rounded-2xl border border-[#E8D5A8]/70 grid grid-cols-3 divide-x divide-[#EFE5CE] py-4 silk-card-shadow">
              <button
                type="button"
                onClick={() =>
                  setActivePanel((p) => (p === 'favorites' ? null : 'favorites'))
                }
                className={`flex flex-col items-center justify-center px-2 transition-colors cursor-pointer ${
                  activePanel === 'favorites' ? 'text-[#B18A42]' : ''
                }`}
              >
                <span className="text-[12.5px] text-[#73552D]">我的收藏</span>
                <span className="mt-1 text-[20px] sm:text-[22px] font-semibold text-[#282622] tabular-nums">
                  {favorites.length}
                  <span className="text-[12.5px] font-normal ml-0.5 text-[#73552D]">件</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActivePanel((p) => (p === 'appointments' ? null : 'appointments'))
                }
                className={`flex flex-col items-center justify-center px-2 transition-colors cursor-pointer ${
                  activePanel === 'appointments' ? 'text-[#B18A42]' : ''
                }`}
              >
                <span className="text-[12.5px] text-[#73552D]">我的预约</span>
                <span className="mt-1 text-[20px] sm:text-[22px] font-semibold text-[#282622] tabular-nums">
                  {appointments.length}
                  <span className="text-[12.5px] font-normal ml-0.5 text-[#73552D]">笔</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActivePanel((p) => (p === 'orders' ? null : 'orders'))}
                className={`flex flex-col items-center justify-center px-2 transition-colors cursor-pointer ${
                  activePanel === 'orders' ? 'text-[#B18A42]' : ''
                }`}
              >
                <span className="text-[12.5px] text-[#73552D]">订单查询</span>
                <span className="mt-1 text-[17px] sm:text-[19px] font-semibold text-[#282622]">
                  全部订单
                </span>
              </button>
            </div>

            {/* Expandable Interactive Account Panel (Favorites / Appointments / Orders) */}
            {activePanel && (
              <div className="bg-white rounded-2xl border border-[#C7A45B]/75 p-4 sm:p-5 silk-card-shadow space-y-3">
                <div className="flex items-center justify-between border-b border-[#F5F0E5] pb-2.5">
                  <h3 className="font-serif-brand text-[16px] font-semibold text-[#282622]">
                    {activePanel === 'favorites'
                      ? `我的收藏（${favoriteProducts.length}）`
                      : activePanel === 'appointments'
                      ? `我的预约记录（${appointments.length}）`
                      : `历史订单查询（演示）`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActivePanel(null)}
                    className="text-[12px] text-[#8C877D] hover:text-[#73552D] cursor-pointer"
                  >
                    收起
                  </button>
                </div>

                {activePanel === 'favorites' && (
                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {favoriteProducts.length === 0 ? (
                      <div className="py-6 text-center space-y-2">
                        <p className="text-[13px] text-[#8C877D]">暂无收藏商品</p>
                        <Link
                          to="/products"
                          className="inline-block px-4 py-1.5 rounded-full text-[12.5px] text-[#FAF7EF] gold-button-gradient"
                        >
                          去逛臻选珠宝
                        </Link>
                      </div>
                    ) : (
                      favoriteProducts.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 p-2 rounded-xl bg-[#FAF7EF] border border-[#E8D5A8]/55"
                        >
                          <Link
                            to={`/product/${item.id}`}
                            className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#EFE6D5]"
                          >
                            <SmartImage src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                          </Link>
                          <Link to={`/product/${item.id}`} className="flex-1 min-w-0">
                            <p className="text-[13.5px] font-medium text-[#282622] truncate">
                              {item.name}
                            </p>
                            <p className="text-[12px] text-[#73552D] tabular-nums mt-0.5">
                              {item.priceDisplay}
                            </p>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(item.id)}
                            aria-label="取消收藏"
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#B18A42] hover:bg-white cursor-pointer"
                          >
                            <Heart className="w-4 h-4" fill="#C7A45B" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activePanel === 'appointments' && (
                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {appointments.length === 0 ? (
                      <div className="py-6 text-center space-y-2">
                        <p className="text-[13px] text-[#8C877D]">暂无到店预约记录</p>
                        <button
                          type="button"
                          onClick={() => openBookingModal({ type: '门店品鉴预约' })}
                          className="px-4 py-1.5 rounded-full text-[12.5px] text-[#FAF7EF] gold-button-gradient cursor-pointer"
                        >
                          立即预约门店
                        </button>
                      </div>
                    ) : (
                      appointments.map((apt) => (
                        <div
                          key={apt.id}
                          className="p-3 rounded-xl bg-[#FAF7EF] border border-[#E8D5A8]/60 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5 text-[12.5px]">
                            <p className="font-semibold text-[#282622]">
                              {apt.type}
                              {apt.targetName ? ` · ${apt.targetName}` : ''}
                            </p>
                            <p className="text-[#73552D]">{apt.storeName}</p>
                            <p className="text-[#8C877D] tabular-nums">
                              {apt.date} {apt.timeSlot} · {apt.status}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => cancelAppointment(apt.id)}
                            aria-label="取消预约"
                            className="p-1.5 text-[#8C877D] hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activePanel === 'orders' && (
                  <div className="space-y-2.5">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-3 rounded-xl bg-[#FAF7EF] border border-[#E8D5A8]/60 flex items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5 text-[12.5px]">
                          <Link
                            to={`/product/${ord.productId}`}
                            className="font-semibold text-[#282622] hover:text-[#B18A42]"
                          >
                            {ord.productName}
                          </Link>
                          <p className="text-[#73552D]">{ord.storeName}</p>
                          <p className="text-[#8C877D] tabular-nums">
                            {ord.id} · {ord.date} · {ord.status}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openBookingModal({
                              type: '珠宝清洁保养',
                              targetName: ord.productName,
                            })
                          }
                          className="px-3 py-1.5 rounded-full border border-[#C7A45B] bg-white text-[12px] text-[#73552D] whitespace-nowrap cursor-pointer"
                        >
                          预约保养
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Desktop Member Quick Utilities */}
            <div className="hidden lg:flex items-center justify-between bg-[#F5F0E5]/80 rounded-2xl border border-[#E8D5A8]/60 px-5 py-3.5">
              <div className="text-[13px] text-[#73552D]">
                尊享老凤祥会籍通道 · 预约门店可享一对一顾问服务
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUtilityModal('notifications')}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E8D5A8] text-[12.5px] text-[#73552D] hover:border-[#B18A42] flex items-center gap-1 cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-[#B18A42]" />
                  会员通知
                </button>
                <button
                  type="button"
                  onClick={() => setUtilityModal('settings')}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E8D5A8] text-[12.5px] text-[#73552D] hover:border-[#B18A42] flex items-center gap-1 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5 text-[#B18A42]" />
                  权益说明
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 尊享凤祥礼遇 — 4-Column White Card matching Reference Image 2 */}
        <section>
          <div className="mb-3.5">
            <h2 className="font-serif-brand text-[20px] lg:text-[26px] font-semibold text-[#282622]">
              尊享凤祥礼遇
            </h2>
            <p className="text-[12.5px] lg:text-[14px] text-[#73552D] mt-0.5">
              百年传承 · 贵宾专属奢享服务
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E8D5A8]/70 grid grid-cols-4 divide-x divide-[#F2E9D5] py-4 sm:py-5 silk-card-shadow">
            {MEMBER_PRIVILEGES.map((priv) => {
              const Icon = PRIVILEGE_ICONS[priv.iconKey];
              return (
                <button
                  key={priv.id}
                  type="button"
                  onClick={() => setSelectedPrivilege(priv)}
                  className="group flex flex-col items-center text-center px-1.5 sm:px-4 cursor-pointer"
                >
                  <Icon
                    className="w-6 h-6 sm:w-7 sm:h-7 text-[#C7A45B] group-hover:scale-105 transition-transform"
                    strokeWidth={1.55}
                  />
                  <span className="mt-2.5 text-[12px] sm:text-[14.5px] font-semibold text-[#282622] group-hover:text-[#B18A42] leading-tight">
                    {priv.title}
                  </span>
                  <span className="mt-1 text-[10px] sm:text-[12px] text-[#8C877D] leading-snug line-clamp-1">
                    {priv.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Dual Member Service Cards matching Reference Image 2 */}
        <section className="grid grid-cols-2 gap-3 lg:gap-6">
          {/* Left: 珠宝专业保养服务 */}
          <div className="relative bg-white rounded-2xl border border-[#E8D5A8]/75 overflow-hidden silk-card-shadow min-h-[156px] sm:min-h-[185px] lg:min-h-[210px] flex">
            <div className="relative z-10 p-3.5 sm:p-5 lg:p-7 flex flex-col justify-between w-[72%] sm:w-[64%]">
              <div>
                <h3 className="font-serif-brand text-[14.5px] sm:text-[19px] lg:text-[22px] font-semibold text-[#282622] leading-snug">
                  珠宝专业保养服务
                </h3>
                <p className="mt-1.5 text-[11px] sm:text-[13px] text-[#73552D] leading-relaxed line-clamp-3">
                  珠宝养护 · 历久弥新
                  <br />
                  尊享超声波清洗、抛光翻新与专业预约服务
                </p>
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openBookingModal({ type: '珠宝清洁保养' })}
                  className="inline-flex items-center gap-0.5 px-3 sm:px-4 py-1.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[11px] sm:text-[12.5px] font-medium whitespace-nowrap cursor-pointer"
                >
                  立即预约保养
                  <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-[44%] sm:w-[42%]">
              <SmartImage
                src={BRAND_ASSETS.servicePolishing}
                alt="珠宝专业保养服务"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/35 to-transparent" />
            </div>
          </div>

          {/* Right: AI专属珠宝顾问 */}
          <div className="relative bg-gradient-to-br from-[#FFFDF8] to-[#F6ECD6] rounded-2xl border border-[#E8D5A8]/75 overflow-hidden silk-card-shadow min-h-[156px] sm:min-h-[185px] lg:min-h-[210px] flex">
            <div className="relative z-10 p-3.5 sm:p-5 lg:p-7 flex flex-col justify-between w-[70%] sm:w-[64%]">
              <div>
                <h3 className="font-serif-brand text-[14.5px] sm:text-[19px] lg:text-[22px] font-semibold text-[#282622] leading-snug">
                  AI专属珠宝顾问
                </h3>
                <p className="mt-1.5 text-[11px] sm:text-[13px] text-[#73552D] leading-relaxed line-clamp-3">
                  智能穿搭推荐 · 专属珠宝礼赠顾问
                </p>
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => navigate('/ai-stylist')}
                  className="inline-flex items-center gap-0.5 px-3 sm:px-4 py-1.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[11px] sm:text-[12.5px] font-medium whitespace-nowrap cursor-pointer"
                >
                  立即咨询
                  <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-[44%] sm:w-[40%]">
              <SmartImage
                src={BRAND_ASSETS.aiStylistPortrait}
                alt="AI专属珠宝顾问"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FBF5E8] via-[#FBF5E8]/25 to-transparent" />
            </div>
          </div>
        </section>

        {/* 品牌活动 · 会员专享 matching Reference Image 2 */}
        <section>
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-serif-brand text-[20px] lg:text-[26px] font-semibold text-[#282622]">
              品牌活动 · 会员专享
            </h2>
            <Link to="/services" className="text-[13px] text-[#B18A42] inline-flex items-center gap-0.5">
              尊享售后服务 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:gap-5">
            {MEMBER_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="bg-white rounded-2xl border border-[#E8D5A8]/75 p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 silk-card-shadow"
              >
                <div className="w-[120px] h-[88px] sm:w-[160px] sm:h-[110px] rounded-xl overflow-hidden bg-[#EFE6D5] shrink-0">
                  <SmartImage
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="text-[14.5px] sm:text-[16px] font-semibold text-[#282622] leading-snug line-clamp-1">
                    {ev.title}
                  </h3>
                  <p className="text-[12px] sm:text-[13px] text-[#73552D] line-clamp-1">
                    {ev.subtitle}
                  </p>
                  <p className="text-[11px] text-[#8C877D] line-clamp-1">
                    {ev.timePlaceholder}
                  </p>
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-medium text-[#B18A42]">
                      {ev.statusText}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openBookingModal({
                          type: '会员私享活动',
                          targetName: ev.title,
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF4E4] hover:bg-[#EFE0BE] border border-[#C7A45B]/60 text-[12px] font-medium text-[#73552D] whitespace-nowrap cursor-pointer"
                    >
                      <Calendar className="w-3 h-3 text-[#B18A42]" />
                      预约席位
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Benefits Overview Modal */}
      {benefitsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setBenefitsModalOpen(false)} />
          <div className="relative w-full sm:max-w-[480px] max-h-[85vh] overflow-y-auto bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8D5A8]/60 pb-3">
              <h3 className="font-serif-brand text-[19px] font-semibold">老凤祥尊享会籍权益说明</h3>
              <button
                type="button"
                onClick={() => setBenefitsModalOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              {MEMBER_PRIVILEGES.map((p) => (
                <div key={p.id} className="bg-white rounded-xl border border-[#E8D5A8]/65 p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-[14px] text-[#282622]">{p.title}</p>
                    <span className="text-[11px] text-[#B18A42]">{p.configurableNote}</span>
                  </div>
                  <p className="text-[12.5px] text-[#73552D] leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
            <p className="text-[11.5px] text-[#8C877D]">
              ※ 会员等级门槛、积分规则及具体礼遇支持品牌后台按周期灵活配置，正式生效内容以官方会员章程为准。
            </p>
          </div>
        </div>
      )}

      {/* Single Privilege Detail Modal */}
      {selectedPrivilege && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setSelectedPrivilege(null)} />
          <div className="relative w-full sm:max-w-[420px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-brand text-[18px] font-semibold">{selectedPrivilege.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedPrivilege(null)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[13.5px] text-[#4E463C] leading-relaxed">{selectedPrivilege.detail}</p>
            <p className="text-[11.5px] text-[#8C877D] bg-[#F5F0E5] rounded-xl p-3">
              配置说明：该权益为可配置会员模块，具体细则请以门店正式会员规则为准。
            </p>
            <button
              type="button"
              onClick={() => {
                const title = selectedPrivilege.title;
                setSelectedPrivilege(null);
                openBookingModal({
                  type: title.includes('保养') ? '珠宝清洁保养' : '会员私享活动',
                  targetName: title,
                });
              }}
              className="w-full py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[14px] font-medium cursor-pointer"
            >
              预约体验该项礼遇
            </button>
          </div>
        </div>
      )}

      {/* Settings / Notifications Modal */}
      {utilityModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setUtilityModal(null)} />
          <div className="relative w-full sm:max-w-[420px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-brand text-[18px] font-semibold">
                {utilityModal === 'settings' ? '演示账户与隐私设置' : '会员尊享通知'}
              </h3>
              <button
                type="button"
                onClick={() => setUtilityModal(null)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {utilityModal === 'settings' ? (
              <div className="space-y-3 text-[13px] text-[#73552D]">
                <p>当前展示为本地演示会籍状态，收藏记录、到店预约与AI对话记录均安全保存在您的浏览器本地存储中。</p>
                <button
                  type="button"
                  onClick={() => {
                    showToast('已确认当前隐私与本地演示设置');
                    setUtilityModal(null);
                  }}
                  className="w-full py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] font-medium cursor-pointer"
                >
                  知道了
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 text-[13px]">
                <div className="bg-white rounded-xl border border-[#E8D5A8]/65 p-3">
                  <p className="font-medium text-[#282622]">【活动邀约】1848私享鉴赏会开放意向预约</p>
                  <p className="text-[12px] text-[#8C877D] mt-1">欢迎预约南京东路旗舰店VIP品鉴席位。</p>
                </div>
                <div className="bg-white rounded-xl border border-[#E8D5A8]/65 p-3">
                  <p className="font-medium text-[#282622]">【服务提醒】AI智能珠宝顾问已升级上线</p>
                  <p className="text-[12px] text-[#8C877D] mt-1">支持上传日常穿搭照片获取东方珠宝搭配建议。</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
