import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { openBookingModal, openServiceChat } = useApp();

  return (
    <footer className="bg-[#F5F0E5]/85 border-t border-[#E8D5A8]/65 text-[#73552D] mt-10 pb-20 lg:pb-8">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 lg:py-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E8D5A8]/55">
          <div className="flex items-center gap-3">
            <BrandLogo variant="dark" size="sm" showSubtitle={false} />
            <span className="text-[12px] text-[#8C877D] hidden sm:inline">
              始于1848 · 百年东方珠宝品牌
            </span>
          </div>

          <nav
            aria-label="页脚快捷导航"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#73552D]"
          >
            <Link to="/products" className="hover:text-[#B18A42] transition-colors">
              臻选珠宝
            </Link>
            <Link to="/brand" className="hover:text-[#B18A42] transition-colors">
              品牌故事
            </Link>
            <Link to="/craftsmanship" className="hover:text-[#B18A42] transition-colors">
              匠心工艺
            </Link>
            <Link to="/ai-stylist" className="hover:text-[#B18A42] transition-colors">
              AI顾问
            </Link>
            <Link to="/stores" className="hover:text-[#B18A42] transition-colors">
              门店查询
            </Link>
            <Link to="/services" className="hover:text-[#B18A42] transition-colors">
              尊享服务
            </Link>
            <button
              type="button"
              onClick={() => openBookingModal({ type: '门店品鉴预约' })}
              className="hover:text-[#B18A42] transition-colors cursor-pointer"
            >
              预约到店
            </button>
            <button
              type="button"
              onClick={() => openServiceChat('尊享售后咨询')}
              className="hover:text-[#B18A42] transition-colors cursor-pointer"
            >
              在线客服
            </button>
          </nav>
        </div>

        <div className="pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] text-[#8C877D]">
          <p>© 老凤祥 LAO FENG XIANG · 演示参考价格及服务细则以线下门店正式公示为准</p>
          <p className="shrink-0">贵宾热线（演示）：400-820-1848</p>
        </div>
      </div>
    </footer>
  );
};
