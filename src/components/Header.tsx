import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Search,
  Menu,
  X,
  Headphones,
  ShoppingBag,
  Settings,
  Bell,
  Clock,
  Share2,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';

export interface MobileHeaderProps {
  variant?: 'overlay' | 'light';
  showBack?: boolean;
  pageLabel?: string;
  inlineTitle?: string;
  rightMode?: 'home' | 'products' | 'pdp' | 'ai' | 'stores' | 'services' | 'member' | 'search';
  onActionClick?: (action: string) => void;
}

const DESKTOP_NAV = [
  { to: '/', label: '首页' },
  { to: '/products', label: '臻选珠宝' },
  { to: '/brand', label: '品牌故事' },
  { to: '/craftsmanship', label: '匠心工艺' },
  { to: '/ai-stylist', label: 'AI顾问' },
  { to: '/stores', label: '门店查询' },
  { to: '/services', label: '尊享服务' },
  { to: '/member', label: '会员中心' },
];

export const Header: React.FC<MobileHeaderProps> = ({
  variant = 'light',
  showBack = false,
  pageLabel,
  inlineTitle,
  rightMode = 'home',
  onActionClick,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { favorites, openBookingModal, openServiceChat, showToast } = useApp();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const isOverlay = variant === 'overlay';

  return (
    <>
      {/* Desktop Horizontal Luxury Top Bar (lg and up) */}
      <header className="hidden lg:block sticky top-0 z-40 ivory-glass border-b border-[#E8D5A8]/60">
        <div className="max-w-[1440px] mx-auto px-8 h-[72px] flex items-center justify-between gap-8">
          <Link to="/" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A45B] rounded">
            <BrandLogo variant="dark" size="md" showSubtitle />
          </Link>

          <nav className="flex items-center gap-7" aria-label="主导航">
            {DESKTOP_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[14px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#73552D] font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#C7A45B]'
                      : 'text-[#282622]/80 hover:text-[#B18A42]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/search')}
              aria-label="全站搜索"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#282622] hover:bg-[#F5F0E5] hover:text-[#B18A42] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => openBookingModal({ type: '门店品鉴预约' })}
              className="px-5 py-2.5 rounded-full text-[13px] font-medium tracking-[0.06em] text-[#FAF7EF] gold-button-gradient shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              预约到店
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Header (< lg) */}
      <header
        className={`lg:hidden z-40 transition-colors ${
          isOverlay
            ? 'absolute top-0 left-0 right-0 bg-gradient-to-b from-[#282622]/55 via-[#282622]/20 to-transparent text-[#FAF7EF]'
            : 'sticky top-0 bg-[#FAF7EF]/95 backdrop-blur-md border-b border-[#E8D5A8]/60 text-[#282622]'
        }`}
      >
        <div className="h-[56px] px-3 flex items-center justify-between gap-2">
          {/* Left slot */}
          <div className="flex items-center gap-1 min-w-0">
            {showBack && (
              <button
                type="button"
                onClick={handleBack}
                aria-label="返回上一页"
                className={`w-10 h-10 -ml-1 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  isOverlay ? 'text-[#FAF7EF] active:bg-white/15' : 'text-[#282622] active:bg-[#F5F0E5]'
                }`}
              >
                <ChevronLeft className="w-6 h-6 stroke-[1.75]" />
              </button>
            )}

            {(rightMode === 'home' || rightMode === 'products' || rightMode === 'ai') && (
              <Link to="/" className="flex items-center gap-2 min-w-0">
                <BrandLogo
                  variant={isOverlay ? 'light' : 'dark'}
                  size="sm"
                  showSubtitle={!inlineTitle}
                />
                {inlineTitle && (
                  <>
                    <span className="h-4 w-[1px] bg-[#C7A45B]/50 shrink-0" />
                    <span className="text-[15px] font-medium tracking-wide text-[#282622] truncate">
                      {inlineTitle}
                    </span>
                  </>
                )}
              </Link>
            )}
          </div>

          {/* Center slot for subpages that center the logo (Member, Services, Stores, PDP) */}
          {(rightMode === 'member' ||
            rightMode === 'services' ||
            rightMode === 'stores' ||
            rightMode === 'pdp' ||
            rightMode === 'search') && (
            <Link
              to="/"
              className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center"
            >
              <BrandLogo
                variant={isOverlay ? 'light' : 'dark'}
                size="sm"
                pageLabel={pageLabel}
                showSubtitle={!pageLabel}
              />
            </Link>
          )}

          {/* Right slot */}
          <div className="flex items-center gap-0.5 shrink-0">
            {rightMode === 'home' && (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/search')}
                  aria-label="搜索"
                  className={`w-10 h-10 flex items-center justify-center rounded-full cursor-pointer ${
                    isOverlay ? 'text-[#FAF7EF]' : 'text-[#282622]'
                  }`}
                >
                  <Search className="w-5 h-5 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="打开菜单"
                  className={`w-10 h-10 flex items-center justify-center rounded-full cursor-pointer ${
                    isOverlay ? 'text-[#FAF7EF]' : 'text-[#282622]'
                  }`}
                >
                  <Menu className="w-5 h-5 stroke-[1.75]" />
                </button>
              </>
            )}

            {rightMode === 'products' && (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/search')}
                  aria-label="搜索商品"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <Search className="w-5 h-5 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/member?tab=favorites')}
                  aria-label="查看我的收藏"
                  className="relative w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
                  {favorites.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B18A42] text-[#FAF7EF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                      {favorites.length}
                    </span>
                  )}
                </button>
              </>
            )}

            {rightMode === 'pdp' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(window.location.href).catch(() => {});
                    }
                    showToast('商品链接已复制，欢迎分享鉴赏');
                  }}
                  aria-label="分享商品"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <Share2 className="w-[19px] h-[19px] stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/member?tab=favorites')}
                  aria-label="收藏清单"
                  className="relative w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <ShoppingBag className="w-[19px] h-[19px] stroke-[1.75]" />
                  {favorites.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B18A42] text-[#FAF7EF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                      {favorites.length}
                    </span>
                  )}
                </button>
              </>
            )}

            {rightMode === 'ai' && (
              <button
                type="button"
                onClick={() => onActionClick?.('history')}
                aria-label="对话记录与重置"
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
              >
                <Clock className="w-5 h-5 stroke-[1.75]" />
              </button>
            )}

            {rightMode === 'stores' && (
              <button
                type="button"
                onClick={() => openServiceChat('门店地址与到店咨询')}
                aria-label="在线客服"
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
              >
                <Headphones className="w-5 h-5 stroke-[1.75]" />
              </button>
            )}

            {rightMode === 'services' && (
              <>
                <button
                  type="button"
                  onClick={() => openServiceChat('尊享售后服务咨询')}
                  aria-label="在线客服"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <Headphones className="w-5 h-5 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/search')}
                  aria-label="搜索服务"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <Search className="w-5 h-5 stroke-[1.75]" />
                </button>
              </>
            )}

            {rightMode === 'member' && (
              <>
                <button
                  type="button"
                  onClick={() => onActionClick?.('settings')}
                  aria-label="账户设置"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <Settings className="w-5 h-5 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => onActionClick?.('notifications')}
                  aria-label="会员消息通知"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
                >
                  <Bell className="w-5 h-5 stroke-[1.75]" />
                </button>
              </>
            )}

            {rightMode === 'search' && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="打开菜单"
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#282622] cursor-pointer"
              >
                <Menu className="w-5 h-5 stroke-[1.75]" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Full Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#282622]/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute top-0 right-0 bottom-0 w-[82%] max-w-[330px] bg-[#FAF7EF] border-l border-[#E8D5A8] flex flex-col shadow-2xl">
            <div className="px-5 h-16 flex items-center justify-between border-b border-[#E8D5A8]/60">
              <BrandLogo variant="dark" size="sm" showSubtitle />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="关闭菜单"
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#73552D] hover:bg-[#F5F0E5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {[
                { to: '/', label: '品牌首页', sub: '始于1848 · 东方珠宝美学' },
                { to: '/products', label: '产品中心', sub: '黄金 · 钻石 · 翡翠 · 珍珠 · 彩宝' },
                { to: '/brand', label: '品牌故事', sub: '百年凤祥 · 传承东方之美' },
                { to: '/craftsmanship', label: '匠心工艺', sub: '国家级非遗 · 金银细工技艺' },
                { to: '/ai-stylist', label: 'AI智能珠宝顾问', sub: '智能对话推荐与场景选款' },
                { to: '/ai-matching', label: 'AI穿搭照片搭配', sub: '上传穿搭获取专属搭配方案' },
                { to: '/stores', label: '门店查询', sub: '寻找身边的老凤祥银楼' },
                { to: '/services', label: '尊享服务', sub: '清洁保养 · 维修 · 鉴定 · 换新' },
                { to: '/member', label: '会员中心', sub: '凤祥尊享会籍与专属礼遇' },
                { to: '/search', label: '全站搜索', sub: '检索商品、工艺与门店' },
              ].map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`block px-4 py-3 rounded-xl transition-colors ${
                      active
                        ? 'bg-[#F5F0E5] text-[#73552D]'
                        : 'text-[#282622] hover:bg-[#F5F0E5]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif-brand font-medium text-[15px]">{item.label}</span>
                      {active && <span className="text-[11px] text-[#B18A42]">当前页面</span>}
                    </div>
                    <p className="text-[12px] text-[#8C877D] mt-0.5">{item.sub}</p>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#E8D5A8]/60 bg-[#F5F0E5]/60 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/ai-stylist');
                }}
                className="w-full py-2.5 px-4 rounded-full text-[13px] font-medium text-[#FAF7EF] gold-button-gradient flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                开启 AI 珠宝顾问体验
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openBookingModal({ type: '门店品鉴预约' });
                }}
                className="w-full py-2.5 px-4 rounded-full text-[13px] font-medium text-[#73552D] border border-[#C7A45B] bg-[#FAF7EF] cursor-pointer"
              >
                预约到店尊享品鉴
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
