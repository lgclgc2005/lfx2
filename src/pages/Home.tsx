import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Gem,
  ShieldCheck,
  Crown,
  Headphones,
  ChevronRight,
  Sparkles,
  MapPin,
  Wrench,
  FileCheck2,
  RefreshCw,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { BRAND_ASSETS } from '../data/assets';
import { HOME_CATEGORY_SHOWCASE, PRODUCTS } from '../data/products';
import { STORES } from '../data/stores';
import { useApp } from '../context/AppContext';

const ADVANTAGES = [
  {
    icon: Gem,
    title: '百年品牌',
    subtitle: '始于1848',
    to: '/brand',
  },
  {
    icon: ShieldCheck,
    title: '品质臻选',
    subtitle: '匠心传承',
    to: '/craftsmanship',
  },
  {
    icon: Crown,
    title: '国礼臻品',
    subtitle: '东方珠宝美学',
    to: '/products',
  },
  {
    icon: Headphones,
    title: '贴心服务',
    subtitle: '安心之选',
    to: '/services',
  },
];

const HOME_SERVICES = [
  { icon: Sparkles, title: '珠宝清洁保养', desc: '超声清洗 · 历久弥新', to: '/services' },
  { icon: Wrench, title: '维修咨询', desc: '精工复原 · 链扣修复', to: '/services' },
  { icon: FileCheck2, title: '鉴定相关服务', desc: '字印核验 · 证书指引', to: '/services' },
  { icon: RefreshCw, title: '以旧换新咨询', desc: '旧金评估 · 焕新升级', to: '/services' },
  { icon: Calendar, title: '门店预约', desc: '尊享一对一顾问接待', action: 'booking' as const },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { openBookingModal } = useApp();
  const flagship = STORES[0];
  const featuredPieces = PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      {/* Desktop sticky top bar + Mobile transparent overlay header */}
      <Header variant="overlay" rightMode="home" />

      {/* HERO CAMPAIGN BANNER */}
      <section className="relative overflow-hidden">
        {/* Mobile Hero (Faithful to reference mockup) */}
        <div className="lg:hidden relative min-h-[500px] sm:min-h-[560px] flex flex-col justify-end bg-gradient-to-br from-[#6B502F] via-[#9C7B48] to-[#D9BD89]">
          {/* Sunlit ambient backdrop + model on right matching reference composition */}
          <div className="absolute inset-0 overflow-hidden">
            <SmartImage
              src={BRAND_ASSETS.homeHeroDesktop}
              alt="老凤祥旗舰店金色光影背景"
              loading="eager"
              className="w-full h-full object-cover object-left opacity-55 scale-105"
            />
            <SmartImage
              src={BRAND_ASSETS.homeHeroMobile}
              alt="老凤祥东方珠宝模特佩戴凤舞黄金项链"
              loading="eager"
              className="absolute right-0 top-0 h-full w-[66%] object-cover object-top"
            />
            {/* Seamless warm champagne blending scrim so left text has crisp WCAG AA legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#4A351B]/82 via-[#6D502A]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF7EF] via-[#EFE2C6]/65 to-transparent" />
          </div>

          {/* Flowing golden silk light ribbon accent */}
          <svg
            viewBox="0 0 400 70"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-10 w-full h-16 opacity-80"
            preserveAspectRatio="none"
          >
            <path
              d="M0 12C85 52 195 62 400 28"
              stroke="url(#goldRibbon)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0 24C115 62 245 58 400 18"
              stroke="#FFF6DF"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <defs>
              <linearGradient id="goldRibbon" x1="0" y1="0" x2="400" y2="0">
                <stop offset="0%" stopColor="#F8E7B9" />
                <stop offset="50%" stopColor="#D6AE5E" />
                <stop offset="100%" stopColor="#FFF7E2" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 px-5 pt-24 pb-20 max-w-[260px]">
            <h1 className="font-serif-brand text-[34px] leading-[1.18] font-semibold tracking-[0.06em] text-[#FFF9EC] drop-shadow-[0_2px_10px_rgba(40,30,15,0.45)]">
              百年匠心
              <br />
              与时代同行
            </h1>
            <p className="mt-3 text-[13.5px] tracking-[0.14em] text-[#F7EBD1]">
              传承经典 · 创新未来
            </p>
            <div className="w-6 h-[1.5px] bg-[#E8D5A8]/80 my-3.5" />
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#4D391D]/65 hover:bg-[#4D391D]/80 border border-[#E8D5A8]/85 text-[#FFF9EC] text-[13.5px] font-medium tracking-[0.08em] backdrop-blur-xs transition-all"
            >
              探索老凤祥
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Desktop Widescreen Luxury Campaign Hero (lg and up) */}
        <div className="hidden lg:block relative min-h-[600px] xl:min-h-[660px] bg-[#3A2B18]">
          <SmartImage
            src={BRAND_ASSETS.homeHeroDesktop}
            alt="老凤祥百年东方珠宝视觉大片"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#282015]/85 via-[#3B2B17]/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF7EF] to-transparent" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-8 pt-24 pb-32 flex items-center min-h-[600px] xl:min-h-[660px]">
            <div className="max-w-xl space-y-6">
              <p className="text-[13px] tracking-[0.24em] text-[#E8D5A8] uppercase">
                LAO FENG XIANG · SINCE 1848
              </p>
              <h1 className="font-serif-brand text-[56px] xl:text-[62px] leading-[1.14] font-semibold tracking-[0.06em] text-[#FAF7EF]">
                百年匠心
                <br />
                与时代同行
              </h1>
              <p className="text-[18px] tracking-[0.16em] text-[#F5ECD9]/90">
                传承经典 · 创新未来
              </p>
              <p className="text-[15px] leading-relaxed text-[#F5ECD9]/80 max-w-md">
                融合海派非遗金银细工与AI智能珠宝顾问体验，在温润金光与当代审美之间，为您甄选值得珍藏一生的东方华彩。
              </p>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[14.5px] font-medium tracking-[0.08em] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  探索老凤祥
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ai-stylist"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF7EF]/15 hover:bg-[#FAF7EF]/25 border border-[#E8D5A8]/80 text-[#FAF7EF] text-[14.5px] tracking-[0.06em] backdrop-blur-xs transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#E8D5A8]" />
                  体验 AI 珠宝顾问
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING 4-PILLAR BRAND ADVANTAGES (Straddling Hero & Content like mockup) */}
      <section className="relative z-20 -mt-12 lg:-mt-16 px-4 lg:px-8 max-w-[1440px] mx-auto">
        <div className="bg-[#FAF7EF]/92 backdrop-blur-md rounded-2xl border border-[#E8D5A8]/80 silk-card-shadow grid grid-cols-4 divide-x divide-[#E8D5A8]/55 py-4 lg:py-6">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col items-center text-center px-1.5 sm:px-4 transition-colors"
              >
                <Icon
                  className="w-6 h-6 lg:w-7 lg:h-7 text-[#B18A42] group-hover:scale-105 transition-transform"
                  strokeWidth={1.55}
                />
                <span className="mt-2 text-[12.5px] sm:text-[14px] lg:text-[15px] font-medium text-[#5C4523] group-hover:text-[#B18A42] whitespace-nowrap">
                  {item.title}
                </span>
                <span className="mt-0.5 text-[10.5px] sm:text-[12px] text-[#73552D]/85 line-clamp-1">
                  {item.subtitle}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4 MAIN PRODUCT CATEGORIES (2x2 on Mobile matching mockup, 4-col on Desktop) */}
      <section className="px-4 lg:px-8 mt-5 lg:mt-12 max-w-[1440px] mx-auto">
        <div className="hidden lg:flex items-end justify-between mb-6">
          <div>
            <p className="text-[12px] tracking-[0.2em] text-[#B18A42] uppercase">COLLECTIONS</p>
            <h2 className="text-[28px] font-serif-brand font-semibold text-[#282622] mt-1">
              臻选珠宝品类
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-[14px] text-[#73552D] hover:text-[#B18A42] transition-colors"
          >
            浏览全部臻品
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {HOME_CATEGORY_SHOWCASE.map((cat) => (
            <Link
              key={cat.category}
              to={`/products?category=${encodeURIComponent(cat.category)}`}
              className="group relative aspect-[16/10] sm:aspect-[16/11] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-[#E8D5A8]/65 silk-card-shadow bg-[#EFE6D5]"
            >
              <SmartImage
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#3A2B18]/72 via-[#3A2B18]/25 to-transparent" />
              <div className="absolute inset-0 p-3 sm:p-4 lg:p-5 flex flex-col justify-end items-end text-right">
                <h3 className="font-serif-brand text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#FFFDF7] tracking-wide drop-shadow-xs">
                  {cat.title}
                </h3>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="text-[11px] sm:text-[12px] text-[#F5ECD9]/95">
                    {cat.subtitle}
                  </span>
                  <span className="w-5 h-5 rounded-full border border-[#FAF7EF]/75 bg-[#282622]/25 flex items-center justify-center text-[#FAF7EF] group-hover:bg-[#C7A45B] group-hover:border-[#C7A45B] transition-colors">
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI JEWELRY STYLIST SPOTLIGHT */}
      <section className="px-4 lg:px-8 mt-8 lg:mt-16 max-w-[1440px] mx-auto">
        <div className="relative rounded-[22px] overflow-hidden border border-[#E8D5A8]/85 bg-gradient-to-r from-[#FAF5E8] via-[#F4E9D2] to-[#ECD9B3] silk-card-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 space-y-3.5">
              <p className="text-[12px] tracking-[0.16em] text-[#B18A42] font-medium">
                AI 智能珠宝顾问 · 专属定制推荐
              </p>
              <h2 className="font-serif-brand text-[24px] sm:text-[28px] lg:text-[34px] font-semibold text-[#282622] leading-snug">
                找到真正适合你的珠宝
              </h2>
              <p className="text-[14px] lg:text-[15.5px] text-[#73552D] leading-relaxed max-w-lg">
                AI智能推荐，让珠宝选择更简单。无论是日常优雅通勤、东方婚嫁礼俗，还是甄选长辈与挚爱佳礼，皆可与老凤祥AI顾问畅谈或上传穿搭获取专属搭配方案。
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/ai-stylist')}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 lg:py-3 rounded-full gold-button-gradient text-[#FAF7EF] text-[14px] font-medium shadow-sm cursor-pointer"
                >
                  立即体验
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 text-[12px] text-[#73552D]/85">
                  <span>日常佩戴</span>
                  <span>·</span>
                  <span>婚嫁珠宝</span>
                  <span>·</span>
                  <span>长辈礼赠</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-[220px] sm:h-[260px] lg:h-[340px] flex items-end justify-center lg:justify-end px-6 overflow-hidden">
              <div className="relative w-[200px] sm:w-[240px] lg:w-[270px] h-full rounded-t-[135px] border-t border-x border-[#C7A45B]/60 overflow-hidden bg-[#FAF7EF]/50 shadow-inner">
                <SmartImage
                  src={BRAND_ASSETS.aiStylistPortrait}
                  alt="老凤祥虚拟AI珠宝顾问形象"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SIGNATURE WORKS (Desktop & Mobile curation) */}
      <section className="px-4 lg:px-8 mt-9 lg:mt-16 max-w-[1440px] mx-auto">
        <div className="flex items-end justify-between mb-4 lg:mb-6">
          <div>
            <p className="text-[11.5px] tracking-[0.18em] text-[#B18A42] uppercase">SIGNATURE</p>
            <h2 className="font-serif-brand text-[21px] lg:text-[28px] font-semibold text-[#282622]">
              传世典藏 · 热门臻选
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-[13px] lg:text-[14px] text-[#73552D] hover:text-[#B18A42]"
          >
            全部作品
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {featuredPieces.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5A8]/55 silk-card-shadow transition-transform hover:-translate-y-0.5"
            >
              <div className="aspect-[16/11] bg-[#F5F0E5] overflow-hidden">
                <SmartImage
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3 sm:p-4">
                <h3 className="text-[14px] sm:text-[15px] font-medium text-[#282622] line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-[11.5px] text-[#8C877D] mt-0.5 line-clamp-1">
                  {item.craft}
                </p>
                <p className="mt-2 text-[14px] font-semibold text-[#73552D] tabular-nums">
                  {item.priceDisplay}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BRAND STORY & CRAFTSMANSHIP DUAL PREVIEW */}
      <section className="px-4 lg:px-8 mt-9 lg:mt-16 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <Link
            to="/brand"
            className="group relative rounded-2xl overflow-hidden border border-[#E8D5A8]/70 min-h-[210px] lg:min-h-[280px] flex flex-col justify-end p-5 lg:p-8 bg-[#362818]"
          >
            <SmartImage
              src={BRAND_ASSETS.brandBoutiqueHero}
              alt="百年凤祥品牌历史与东方珠宝美学"
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241A0F]/90 via-[#241A0F]/45 to-transparent" />
            <div className="relative z-10 space-y-2">
              <p className="text-[11.5px] tracking-[0.18em] text-[#E8D5A8]">始于 1848 · 品牌故事</p>
              <h3 className="font-serif-brand text-[22px] lg:text-[26px] font-semibold text-[#FAF7EF]">
                百年凤祥，传承东方之美
              </h3>
              <p className="text-[13px] text-[#F5ECD9]/85 max-w-md">
                从清道光二十八年上海银楼启程，见证海派金银细工跨越三个世纪的风华传承。
              </p>
              <span className="inline-flex items-center gap-1 pt-1 text-[13px] text-[#E8D5A8] group-hover:translate-x-1 transition-transform">
                探索品牌缘起 <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          <Link
            to="/craftsmanship"
            className="group relative rounded-2xl overflow-hidden border border-[#E8D5A8]/70 min-h-[210px] lg:min-h-[280px] flex flex-col justify-end p-5 lg:p-8 bg-[#362818]"
          >
            <SmartImage
              src={BRAND_ASSETS.brandCraftHands}
              alt="老凤祥非遗金银细工匠心工艺"
              className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241A0F]/90 via-[#241A0F]/45 to-transparent" />
            <div className="relative z-10 space-y-2">
              <p className="text-[11.5px] tracking-[0.18em] text-[#E8D5A8]">非遗技艺 · 匠心工艺</p>
              <h3 className="font-serif-brand text-[22px] lg:text-[26px] font-semibold text-[#FAF7EF]">
                一件珠宝，一份匠心
              </h3>
              <p className="text-[13px] text-[#F5ECD9]/85 max-w-md">
                锤揲塑形、毫厘錾刻、抽丝花丝与精密镶嵌，以手作温度赋予金石永恒灵魂。
              </p>
              <span className="inline-flex items-center gap-1 pt-1 text-[13px] text-[#E8D5A8] group-hover:translate-x-1 transition-transform">
                走进匠心工坊 <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* BRAND SERVICES & NEARBY STORE ENTRY */}
      <section className="px-4 lg:px-8 mt-9 lg:mt-16 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Brand services */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E8D5A8]/65 p-5 lg:p-7 silk-card-shadow flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-serif-brand text-[19px] lg:text-[22px] font-semibold text-[#282622]">
                  尊享品牌服务
                </h2>
                <p className="text-[12.5px] text-[#8C877D] mt-0.5">
                  不止于购买，更在于长久陪伴
                </p>
              </div>
              <Link
                to="/services"
                className="text-[13px] text-[#B18A42] hover:text-[#73552D] inline-flex items-center gap-0.5"
              >
                全部服务 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 lg:gap-3">
              {HOME_SERVICES.map((svc) => {
                const Icon = svc.icon;
                const handleClick = () => {
                  if (svc.action === 'booking') {
                    openBookingModal({ type: '门店品鉴预约' });
                  } else if (svc.to) {
                    navigate(svc.to);
                  }
                };
                return (
                  <button
                    key={svc.title}
                    type="button"
                    onClick={handleClick}
                    className="text-left p-3.5 rounded-xl bg-[#FAF7EF] hover:bg-[#F5F0E5] border border-[#E8D5A8]/55 transition-colors cursor-pointer"
                  >
                    <Icon className="w-5 h-5 text-[#B18A42]" strokeWidth={1.6} />
                    <p className="mt-2 text-[13.5px] font-medium text-[#282622]">{svc.title}</p>
                    <p className="mt-0.5 text-[11.5px] text-[#8C877D]">{svc.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Store locator spotlight */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E8D5A8]/65 p-5 lg:p-7 silk-card-shadow flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-serif-brand text-[19px] lg:text-[22px] font-semibold text-[#282622]">
                  寻找身边的老凤祥
                </h2>
                <p className="text-[12.5px] text-[#8C877D] mt-0.5">
                  全国门店网络 · 欢迎预约到店品鉴
                </p>
              </div>
              <Link
                to="/stores"
                className="text-[13px] text-[#B18A42] hover:text-[#73552D] inline-flex items-center gap-0.5"
              >
                门店查询 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#FAF7EF] border border-[#E8D5A8]/60">
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#EFE6D5]">
                <SmartImage
                  src={flagship.image}
                  alt={flagship.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-[#282622] truncate">
                  {flagship.name}
                </p>
                <p className="text-[12px] text-[#73552D] mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B18A42] shrink-0" />
                  <span className="truncate">{flagship.address}</span>
                </p>
                <p className="text-[11.5px] text-[#8C877D] mt-0.5">
                  营业时间：{flagship.hours}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                to="/stores"
                className="py-2.5 rounded-full text-center text-[13px] font-medium text-[#73552D] border border-[#C7A45B] hover:bg-[#FAF7EF] transition-colors"
              >
                查看附近门店
              </Link>
              <button
                type="button"
                onClick={() => openBookingModal({ type: '门店品鉴预约', storeName: flagship.name })}
                className="py-2.5 rounded-full text-center text-[13px] font-medium text-[#FAF7EF] gold-button-gradient cursor-pointer"
              >
                预约旗舰店体验
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
