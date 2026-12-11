import React from 'react';
import { ChevronRight, Crown } from 'lucide-react';
import { DEMO_MEMBER_PROFILE } from '../data/membership';
import { BrandLogo } from './BrandLogo';
import { SmartImage } from './SmartImage';

interface MembershipCardProps {
  onOpenBenefits: () => void;
}

export const MembershipCard: React.FC<MembershipCardProps> = ({ onOpenBenefits }) => {
  return (
    <div className="relative rounded-[20px] p-[6px] gold-shimmer-card shadow-[0_10px_28px_-6px_rgba(140,104,45,0.28)] border border-[#C7A45B]/75 overflow-hidden">
      {/* Ornate double filigree corner frame matching reference image */}
      <div className="relative rounded-[15px] border border-[#9E7B3B]/45 px-4 sm:px-6 pt-4 pb-5 overflow-hidden">
        {/* Corner geometric brackets */}
        <span className="pointer-events-none absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#9E7B3B]/45 rounded-tl-sm" />
        <span className="pointer-events-none absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#9E7B3B]/45 rounded-tr-sm" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#9E7B3B]/45 rounded-bl-sm" />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#9E7B3B]/45 rounded-br-sm" />

        {/* Embossed Golden Phoenix Relief SVG on the Right */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-2 w-[178px] sm:w-[215px] h-[215px] opacity-55"
        >
          <defs>
            <linearGradient id="phoenixRelief" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#D7B670" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#8C672A" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {/* Tail plumes sweeping upward */}
          <path
            d="M175 215C205 170 218 115 190 55C180 85 162 108 140 124C165 82 162 34 128 8C132 45 112 78 82 95C116 86 146 98 158 128"
            stroke="url(#phoenixRelief)"
            strokeWidth="2.2"
            fill="url(#phoenixRelief)"
            fillOpacity="0.22"
          />
          <path
            d="M68 35C95 55 118 82 128 118M95 22C120 48 136 78 142 115M155 24C168 58 168 95 154 134M198 68C194 108 182 146 162 178"
            stroke="#FFF8E6"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Phoenix head, crest and curved wings */}
          <path
            d="M118 146C112 132 116 118 128 112C122 104 112 104 105 111C112 114 114 122 108 128C101 135 98 148 106 162C115 178 108 198 92 212C122 216 156 205 176 184C194 165 196 138 180 120C165 138 142 148 118 146Z"
            fill="url(#phoenixRelief)"
            fillOpacity="0.38"
            stroke="#FFF4D8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M118 162C136 164 156 156 172 140M115 178C136 182 160 174 178 156M110 194C132 198 156 192 174 174"
            stroke="#8B682E"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="117" cy="122" r="2.2" fill="#73552D" opacity="0.6" />
        </svg>

        {/* Top row: Brand title + Benefits link */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BrandLogo variant="dark" size="sm" showSubtitle={false} />
            <span className="text-[#5C4523] font-serif-brand font-semibold text-[15px] sm:text-[17px] tracking-[0.08em]">
              · 尊享会籍
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenBenefits}
            className="inline-flex items-center gap-0.5 pl-3 pr-2 py-1 rounded-full bg-[#FAF7EF]/55 hover:bg-[#FAF7EF]/80 border border-[#B18A42]/30 text-[12px] font-medium text-[#5C4523] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            权益详情
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Middle row: Avatar + User name + Tier */}
        <div className="relative z-10 mt-5 flex items-center gap-3.5">
          <div className="w-[58px] h-[58px] sm:w-[66px] sm:h-[66px] rounded-full p-[2px] bg-gradient-to-br from-[#FFF6DF] via-[#C7A45B] to-[#8C672A] shadow-sm shrink-0">
            <SmartImage
              src={DEMO_MEMBER_PROFILE.avatar}
              alt="会员头像"
              className="w-full h-full rounded-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-[22px] sm:text-[24px] font-semibold text-[#282622] tracking-wide leading-tight">
                {DEMO_MEMBER_PROFILE.displayName}
              </span>
              <span className="text-[14px] text-[#3F3629]">
                {DEMO_MEMBER_PROFILE.salutation}
              </span>
              <span className="text-[11px] text-[#73552D]/80">（演示账号）</span>
            </div>

            <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B18A42]/22 border border-[#9E7B3B]/35 text-[12px] font-medium text-[#5C4523]">
              <Crown className="w-3.5 h-3.5 text-[#73552D]" />
              <span>{DEMO_MEMBER_PROFILE.tierName}</span>
            </div>
          </div>
        </div>

        {/* Bottom row: Member code + points */}
        <div className="relative z-10 mt-5 space-y-1">
          <p className="text-[15px] sm:text-[16px] font-semibold tracking-[0.06em] text-[#282622] tabular-nums">
            {DEMO_MEMBER_PROFILE.memberCodeShort}
          </p>
          <p className="text-[12.5px] sm:text-[13px] text-[#4C3B21] tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span>积分：{DEMO_MEMBER_PROFILE.points.toLocaleString()}</span>
            <span className="opacity-45">|</span>
            <span>距下一等级：{DEMO_MEMBER_PROFILE.nextTierGap.toLocaleString()}成长值</span>
          </p>
        </div>
      </div>
    </div>
  );
};
