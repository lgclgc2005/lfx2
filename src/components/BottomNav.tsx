import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Crown, Store, User } from 'lucide-react';

const TABS = [
  { key: 'home', label: '首页', to: '/', icon: Home },
  { key: 'products', label: '产品中心', to: '/products', icon: LayoutGrid },
  { key: 'brand', label: '品牌故事', to: '/brand', icon: Crown },
  { key: 'stores', label: '门店查询', to: '/stores', icon: Store },
  { key: 'member', label: '我的老凤祥', to: '/member', icon: User },
] as const;

export const BottomNav: React.FC = () => {
  const { pathname } = useLocation();

  const getActiveKey = () => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/products') || pathname.startsWith('/product/')) return 'products';
    if (pathname.startsWith('/brand') || pathname.startsWith('/craftsmanship')) return 'brand';
    if (pathname.startsWith('/stores')) return 'stores';
    if (pathname.startsWith('/member') || pathname.startsWith('/services')) return 'member';
    return '';
  };

  const activeKey = getActiveKey();

  return (
    <nav
      aria-label="底部主导航"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7EF]/95 backdrop-blur-md border-t border-[#E8D5A8]/70 pb-safe"
    >
      <div className="grid grid-cols-5 h-[58px] items-center max-w-[640px] mx-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeKey === tab.key;
          return (
            <Link
              key={tab.key}
              to={tab.to}
              className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
                isActive ? 'text-[#B18A42]' : 'text-[#8C877D] hover:text-[#73552D]'
              }`}
            >
              <Icon
                className="w-[21px] h-[21px]"
                strokeWidth={isActive ? 2 : 1.5}
                fill={isActive && (tab.key === 'home' || tab.key === 'stores' || tab.key === 'member') ? '#C7A45B' : 'none'}
              />
              <span
                className={`text-[10.5px] mt-1 leading-none whitespace-nowrap ${
                  isActive ? 'font-medium text-[#B18A42]' : 'font-normal text-[#8C877D]'
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
