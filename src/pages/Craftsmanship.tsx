import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Award, ShieldCheck, Gem } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { BRAND_ASSETS } from '../data/assets';
import { CRAFT_TECHNIQUES } from '../data/brand';

export const Craftsmanship: React.FC = () => {
  const [activeCraftId, setActiveCraftId] = useState(CRAFT_TECHNIQUES[2].id);
  const activeCraft =
    CRAFT_TECHNIQUES.find((c) => c.id === activeCraftId) || CRAFT_TECHNIQUES[0];

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header showBack rightMode="home" />

      {/* Documentary Craftsman Hero matching Mockup #8 */}
      <section className="relative bg-[#332214] overflow-hidden min-h-[260px] sm:min-h-[340px] lg:min-h-[440px] flex items-center">
        <SmartImage
          src={BRAND_ASSETS.craftMasterHammer}
          alt="老凤祥非遗金银细工大师锤揲制作场景"
          loading="eager"
          className="absolute right-0 top-0 bottom-0 w-full sm:w-[70%] lg:w-[60%] h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#26190E]/95 via-[#382515]/75 to-[#26190E]/20" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 lg:px-8 py-10 lg:py-16">
          <div className="max-w-lg space-y-2.5 lg:space-y-4">
            <p className="text-[13px] lg:text-[15px] text-[#E8D5A8] tracking-[0.12em]">
              一件珠宝，一份匠心
            </p>
            <h1 className="font-serif-brand text-[28px] sm:text-[36px] lg:text-[46px] font-semibold text-[#FFFDF7] leading-tight tracking-[0.04em]">
              匠心淬炼 · 金艺传承
            </h1>
            <p className="text-[13px] lg:text-[15.5px] text-[#F5E8CA]/90">
              国家级非物质文化遗产 · 金银细工制作技艺
            </p>
            <div className="pt-2">
              <a
                href="#macro-journey"
                className="inline-flex items-center gap-1 px-5 py-2.5 rounded-full bg-[#D7B772] hover:bg-[#E1C484] text-[#352512] text-[13.5px] font-medium transition-colors"
              >
                探索匠人故事
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Craftsmanship Pillars matching Mockup #8 */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-7 lg:pt-14">
        <div className="text-center space-y-1.5 mb-5 lg:mb-8">
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 sm:w-16 h-[1px] bg-[#E8D5A8]" />
            <h2 className="font-serif-brand text-[22px] lg:text-[30px] font-semibold text-[#282622]">
              工艺专题 · 传世技艺
            </h2>
            <span className="w-10 sm:w-16 h-[1px] bg-[#E8D5A8]" />
          </div>
          <p className="text-[13px] lg:text-[14.5px] text-[#73552D]">
            非遗精雕细琢，承载百年匠心温度
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {CRAFT_TECHNIQUES.map((tech) => {
            const active = tech.id === activeCraft.id;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => setActiveCraftId(tech.id)}
                className={`text-center bg-white rounded-2xl overflow-hidden border transition-all cursor-pointer silk-card-shadow ${
                  active
                    ? 'border-[#B18A42] ring-1 ring-[#C7A45B]'
                    : 'border-[#E8D5A8]/70 hover:border-[#C7A45B]'
                }`}
              >
                <div className="aspect-[5/4] bg-[#EFE6D5] overflow-hidden">
                  <SmartImage
                    src={tech.image}
                    alt={tech.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-2.5 sm:p-3.5">
                  <h3 className="font-serif-brand text-[15px] sm:text-[17px] font-semibold text-[#282622]">
                    {tech.title}
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#73552D] mt-0.5 line-clamp-1">
                    {tech.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Craftsmanship Deep-Dive Card */}
        <div className="mt-4 lg:mt-6 bg-white rounded-2xl border border-[#E8D5A8]/75 p-5 lg:p-7 silk-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-4 aspect-[16/10] rounded-xl overflow-hidden bg-[#EFE6D5]">
            <SmartImage
              src={activeCraft.image}
              alt={activeCraft.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-8 space-y-2.5">
            <div className="flex items-center gap-2 text-[12px] text-[#B18A42]">
              <span>工艺解析</span>
              <span>·</span>
              <span>{activeCraft.subtitle}</span>
            </div>
            <h3 className="font-serif-brand text-[21px] lg:text-[24px] font-semibold text-[#282622]">
              {activeCraft.title}
            </h3>
            <p className="text-[14px] leading-relaxed text-[#4E463C]">{activeCraft.summary}</p>
            <ul className="space-y-1.5 pt-1 text-[13px] text-[#73552D]">
              {activeCraft.details.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C7A45B] shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-3 text-center text-[11.5px] text-[#8C877D]">
          ※ 具体工艺参数及非遗档案介绍以品牌实际公布资料为准
        </p>
      </section>

      {/* Macro Craftsmanship Diptych matching Mockup #8 */}
      <section id="macro-journey" className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-8 lg:mt-14">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="w-10 sm:w-16 h-[1px] bg-[#E8D5A8]" />
          <h2 className="font-serif-brand text-[22px] lg:text-[28px] font-semibold text-[#282622]">
            微距金艺 · 匠心历程
          </h2>
          <span className="w-10 sm:w-16 h-[1px] bg-[#E8D5A8]" />
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#E8D5A8]/80 bg-white silk-card-shadow">
          <div className="grid grid-cols-2 gap-[2px] bg-[#FAF7EF]">
            <div className="aspect-[16/10] bg-[#EFE6D5] overflow-hidden">
              <SmartImage
                src={BRAND_ASSETS.craftMacroPhoenix}
                alt="微距金艺花丝凤凰细节"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[16/10] bg-[#EFE6D5] overflow-hidden">
              <SmartImage
                src={BRAND_ASSETS.craftMasterInspect}
                alt="老凤祥工艺师端详金凤成器"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="py-3.5 px-4 bg-[#FAF7EF] text-center">
            <p className="text-[13.5px] lg:text-[15px] text-[#5C4523] tracking-[0.04em]">
              从一缕金丝到传世重器，历经百道工序，精益求精。
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Gold Heritage Commitment Banner matching Mockup #8 */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-7 lg:mt-12">
        <div className="rounded-2xl p-1.5 gold-shimmer-card border border-[#C7A45B]/75 silk-card-shadow">
          <div className="rounded-xl border border-[#9E7B3B]/35 py-6 px-4 sm:px-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 sm:w-14 h-[1px] bg-[#8C672A]/40" />
              <h2 className="font-serif-brand text-[20px] sm:text-[24px] font-semibold text-[#3B2B15]">
                以手传心 · 百年品质承诺
              </h2>
              <span className="w-8 sm:w-14 h-[1px] bg-[#8C672A]/40" />
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#8C672A]/25 max-w-2xl mx-auto">
              <Link to="/brand" className="px-2 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[#3B2B15] hover:text-[#73552D]">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#73552D] shrink-0" />
                <span className="text-[12.5px] sm:text-[14px] font-medium">非遗技艺传承</span>
              </Link>
              <Link to="/products" className="px-2 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[#3B2B15] hover:text-[#73552D]">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#73552D] shrink-0" />
                <span className="text-[12.5px] sm:text-[14px] font-medium">严苛质检标准</span>
              </Link>
              <Link to="/services" className="px-2 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[#3B2B15] hover:text-[#73552D]">
                <Gem className="w-4 h-4 sm:w-5 sm:h-5 text-[#73552D] shrink-0" />
                <span className="text-[12.5px] sm:text-[14px] font-medium">尊享养护服务</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
