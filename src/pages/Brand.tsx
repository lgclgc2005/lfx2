import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { BRAND_ASSETS } from '../data/assets';
import { BRAND_MILESTONES } from '../data/brand';
import { PRODUCTS } from '../data/products';

export const Brand: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMilestone = BRAND_MILESTONES[selectedIdx];
  const classicWorks = PRODUCTS.filter((p) =>
    ['lfx-fwdf-08', 'lfx-jx-12', 'lfx-xy-02'].includes(p.id)
  );

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header variant="overlay" showBack rightMode="home" />

      {/* Immersive Heritage Hero matching Mockup #6 */}
      <section className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[520px] flex flex-col justify-end bg-[#2C1F12] overflow-hidden">
        <SmartImage
          src={BRAND_ASSETS.brandBoutiqueHero}
          alt="老凤祥百年东方珠宝典藏空间"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24180D]/92 via-[#2A1D10]/45 to-[#24180D]/45" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 lg:px-8 pt-24 pb-10 lg:pb-14">
          <div className="max-w-xl space-y-2.5 lg:space-y-4">
            <p className="text-[13px] lg:text-[15px] tracking-[0.14em] text-[#E8D5A8]">
              百年凤祥 · 传承东方之美
            </p>
            <h1 className="font-serif-brand text-[32px] sm:text-[38px] lg:text-[48px] font-semibold text-[#FFFDF7] leading-tight tracking-[0.04em]">
              百年匠心，历久弥新
            </h1>
            <p className="text-[14px] lg:text-[16px] text-[#F5E8CA]/90 tracking-[0.1em]">
              始于1848 · 海派金银细工传奇
            </p>
            <div className="pt-2">
              <a
                href="#brand-timeline"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#3A2916]/75 hover:bg-[#4D371D] border border-[#C7A45B] text-[#F5E8CA] text-[13.5px] font-medium transition-colors"
              >
                探索品牌缘起
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Heritage Timeline Section matching Mockup #6 */}
      <section id="brand-timeline" className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-7 lg:pt-14">
        <div className="bg-white/80 rounded-2xl border border-[#E8D5A8]/65 p-5 lg:p-8 silk-card-shadow">
          {/* Upper archival highlight row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-2 border-l-0">
              <p className="font-display text-[44px] lg:text-[54px] font-medium leading-none text-[#B18A42] tabular-nums">
                {activeMilestone.year}
              </p>
              <p className="text-[14px] lg:text-[15px] font-medium text-[#282622]">
                {activeMilestone.label}
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#73552D] pt-1">
                {activeMilestone.description}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 lg:gap-4">
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EFE6D5] border border-[#E8D5A8]/60">
                <SmartImage
                  src={BRAND_ASSETS.brandVintage1848}
                  alt="老凤祥历史银楼风貌档案示意"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EFE6D5] border border-[#E8D5A8]/60">
                <SmartImage
                  src={BRAND_ASSETS.goldCrown}
                  alt="海派金银细工凤凰冠饰典藏"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Horizontal Gold Timeline Rail */}
          <div className="mt-7 pt-2">
            <div className="relative">
              <div className="absolute top-[7px] left-2 right-2 h-[1.5px] bg-[#E8D5A8]" />
              <div className="grid grid-cols-4 gap-2 relative z-10">
                {BRAND_MILESTONES.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className="text-left group cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`block w-3.5 h-3.5 rounded-full border-2 transition-all ${
                          active
                            ? 'bg-[#B18A42] border-[#FAF7EF] ring-2 ring-[#C7A45B]'
                            : 'bg-[#E8D5A8] border-[#FAF7EF] group-hover:bg-[#C7A45B]'
                        }`}
                      />
                      <span
                        className={`block mt-2.5 font-display text-[17px] sm:text-[20px] font-semibold leading-tight tabular-nums ${
                          active ? 'text-[#73552D]' : 'text-[#282622]/75'
                        }`}
                      >
                        {item.year}
                      </span>
                      <span className="block mt-0.5 text-[11px] sm:text-[12px] text-[#73552D]/85 leading-snug line-clamp-2">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="mt-4 text-[11.5px] text-[#8C877D]">
              ※ 点击上方年份节点切换查看品牌历史脉络；详细历史文献与荣誉档案支持后续替换为官方核定资料。
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Culture & Craftsmanship Cards matching Mockup #6 */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-5 lg:mt-10">
        <div className="grid grid-cols-2 gap-3 lg:gap-6">
          <Link
            to="/products"
            className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5A8]/65 silk-card-shadow transition-transform hover:-translate-y-0.5"
          >
            <div className="aspect-[16/10] bg-[#EFE6D5] overflow-hidden">
              <SmartImage
                src={BRAND_ASSETS.brandCultureNecklace}
                alt="东方珠宝文化 · 灵凤呈祥"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3.5 sm:p-5 lg:p-6">
              <h2 className="font-serif-brand text-[16px] sm:text-[19px] lg:text-[22px] font-semibold text-[#282622]">
                东方珠宝文化
              </h2>
              <p className="mt-1.5 text-[12px] sm:text-[13.5px] text-[#73552D] leading-relaxed">
                传世之美 · 灵凤呈祥
                <br />
                以金为墨，书写东方雅致
              </p>
            </div>
          </Link>

          <Link
            to="/craftsmanship"
            className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5A8]/65 silk-card-shadow transition-transform hover:-translate-y-0.5"
          >
            <div className="aspect-[16/10] bg-[#EFE6D5] overflow-hidden">
              <SmartImage
                src={BRAND_ASSETS.brandCraftHands}
                alt="非遗匠心工艺 · 金银细工"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3.5 sm:p-5 lg:p-6">
              <h2 className="font-serif-brand text-[16px] sm:text-[19px] lg:text-[22px] font-semibold text-[#282622]">
                非遗匠心工艺
              </h2>
              <p className="mt-1.5 text-[12px] sm:text-[13.5px] text-[#73552D] leading-relaxed">
                金银细工 · 锤揲琢磨
                <br />
                手作温度，赋予金石以灵魂
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Classic Works & Brand Philosophy */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-8 lg:mt-14">
        <div className="flex items-end justify-between mb-4 lg:mb-6">
          <div>
            <p className="text-[11.5px] tracking-[0.18em] text-[#B18A42] uppercase">HERITAGE COLLECTION</p>
            <h2 className="font-serif-brand text-[21px] lg:text-[28px] font-semibold text-[#282622]">
              经典传世代表作品
            </h2>
          </div>
          <Link to="/products" className="text-[13px] text-[#B18A42] inline-flex items-center gap-0.5">
            进入产品中心 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {classicWorks.map((work) => (
            <Link
              key={work.id}
              to={`/product/${work.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5A8]/65 silk-card-shadow flex md:flex-col"
            >
              <div className="w-32 sm:w-40 md:w-full aspect-square md:aspect-[16/10] bg-[#EFE6D5] shrink-0 overflow-hidden">
                <SmartImage
                  src={work.images[0]}
                  alt={work.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex flex-col justify-center">
                <p className="text-[11.5px] text-[#B18A42]">{work.tag || work.category}</p>
                <h3 className="font-serif-brand text-[16px] lg:text-[18px] font-semibold text-[#282622] mt-0.5">
                  {work.name}
                </h3>
                <p className="text-[12.5px] text-[#73552D] mt-1.5 line-clamp-2 leading-relaxed">
                  {work.designMeaning}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dark Silk Bottom Heritage Banner matching Mockup #6 */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-8 lg:mt-14">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#2D1F12] via-[#4A341E] to-[#2B1D11] border border-[#C7A45B]/50 py-9 px-6 lg:py-12 text-center space-y-3">
          <h2 className="font-serif-brand text-[23px] sm:text-[28px] lg:text-[32px] font-semibold text-[#E8D5A8] tracking-[0.08em]">
            传承经典，创造未来
          </h2>
          <p className="text-[13.5px] sm:text-[15px] text-[#F5ECD9]/85 tracking-[0.06em]">
            让每一件珠宝，承载光阴与温情
          </p>
          <div className="pt-2">
            <Link
              to="/craftsmanship"
              className="inline-flex items-center gap-1 px-6 py-2.5 rounded-full border border-[#C7A45B] bg-[#3A2816]/60 hover:bg-[#B18A42] text-[#F5E8CA] hover:text-[#FAF7EF] text-[13.5px] font-medium transition-colors"
            >
              探索非遗工艺
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
