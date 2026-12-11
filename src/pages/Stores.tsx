import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Search,
  Navigation,
  Phone,
  Calendar,
  Plus,
  Minus,
  Crosshair,
  Sparkles,
  ChevronDown,
  X,
  TrainFront,
  Clock,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { STORES, STORE_CITIES, StoreInfo } from '../data/stores';
import { useApp } from '../context/AppContext';

export const Stores: React.FC = () => {
  const { openBookingModal, showToast } = useApp();
  const [city, setCity] = useState<string>('上海市');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'distance' | 'flagship'>('distance');
  const [selectedStoreId, setSelectedStoreId] = useState<string>(STORES[0].id);
  const [zoom, setZoom] = useState(1);
  const [routeModalStore, setRouteModalStore] = useState<StoreInfo | null>(null);
  const [phoneModalStore, setPhoneModalStore] = useState<StoreInfo | null>(null);

  const visibleStores = useMemo(() => {
    const kw = searchTerm.trim().toLowerCase();
    const list = STORES.filter((s) => {
      if (kw) {
        return `${s.name} ${s.city} ${s.district} ${s.address} ${s.services.join(' ')}`
          .toLowerCase()
          .includes(kw);
      }
      return s.city === city;
    });

    if (sortBy === 'flagship') {
      return [...list].sort(
        (a, b) => Number(Boolean(b.isFlagship)) - Number(Boolean(a.isFlagship)) || a.distanceKm - b.distanceKm
      );
    }
    return [...list].sort((a, b) => a.distanceKm - b.distanceKm);
  }, [city, searchTerm, sortBy]);

  const activeStore =
    visibleStores.find((s) => s.id === selectedStoreId) || visibleStores[0] || STORES[0];

  const handleCityChange = (nextCity: string) => {
    setCity(nextCity);
    setSearchTerm('');
    const firstInCity = STORES.find((s) => s.city === nextCity);
    if (firstInCity) setSelectedStoreId(firstInCity.id);
    setZoom(1);
  };

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header showBack rightMode="stores" />

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-4 lg:pt-8">
        {/* Top Heading + City Picker + Search matching Mockup #4 */}
        <div className="space-y-3 mb-4 lg:mb-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div>
              <h1 className="font-serif-brand text-[28px] lg:text-[36px] font-semibold text-[#282622] leading-tight">
                寻找身边的老凤祥
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[14px]">
                <label className="inline-flex items-center gap-1.5 text-[#282622]">
                  <MapPin className="w-4 h-4 text-[#C7A45B]" fill="#E8D5A8" />
                  <span>当前城市：</span>
                  <div className="relative inline-flex items-center">
                    <select
                      value={city}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="appearance-none bg-transparent pr-5 font-semibold text-[#282622] focus:outline-none cursor-pointer"
                    >
                      {STORE_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#73552D] pointer-events-none -ml-4" />
                  </div>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    handleCityChange('上海市');
                    showToast('已切换至默认演示城市（上海市），未接入实时GPS定位');
                  }}
                  className="inline-flex items-center gap-1 text-[13px] text-[#B18A42] hover:text-[#73552D] cursor-pointer"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  重置示例城市
                </button>
              </div>
            </div>

            {/* Search bar */}
            <div className="relative w-full lg:w-[400px]">
              <Search className="w-4 h-4 text-[#8C877D] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="输入城市、商圈或门店名称"
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-[#C7A45B]/70 text-[14px] placeholder:text-[#8C877D] focus:outline-none focus:border-[#B18A42]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="清空搜索"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C877D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Dual-Pane: Stylized Luxury Map (left 6 cols) + Store List (right 6 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Interactive Replaceable Map Component matching Mockup #4 */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative rounded-2xl overflow-hidden border border-[#E8D5A8] bg-[#F5EFE0] h-[270px] sm:h-[330px] lg:h-[520px] silk-card-shadow select-none">
              {/* Stylized Champagne-Ivory City Street & River SVG Map */}
              <div
                className="absolute inset-0 transition-transform duration-300 origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                <svg
                  viewBox="0 0 600 420"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <rect width="600" height="420" fill="#F4EEE1" />
                  {/* River bend */}
                  <path
                    d="M360 -10 C 375 95, 425 140, 445 210 C 465 280, 435 350, 470 430 L 520 430 C 485 350, 515 280, 495 210 C 475 135, 425 90, 412 -10 Z"
                    fill="#E3D4B7"
                    opacity="0.7"
                  />
                  {/* Park patches */}
                  <ellipse cx="105" cy="115" rx="46" ry="30" fill="#E9DFC9" />
                  <ellipse cx="485" cy="105" rx="38" ry="24" fill="#E9DFC9" />
                  {/* Major Golden Boulevards */}
                  <path
                    d="M-20 145 Q 180 170 360 150 T 620 120"
                    stroke="#D6B97D"
                    strokeWidth="6"
                    fill="none"
                  />
                  <path
                    d="M-20 265 Q 200 240 385 280 T 620 245"
                    stroke="#D6B97D"
                    strokeWidth="5"
                    fill="none"
                  />
                  <path
                    d="M195 -10 Q 210 180 265 430"
                    stroke="#DFC793"
                    strokeWidth="5"
                    fill="none"
                  />
                  <path
                    d="M330 -10 Q 315 210 290 430"
                    stroke="#E7D4AA"
                    strokeWidth="4"
                    fill="none"
                  />
                  {/* Secondary street grid */}
                  <g stroke="#FAF7EF" strokeWidth="2.5" opacity="0.9">
                    <line x1="0" y1="60" x2="600" y2="95" />
                    <line x1="0" y1="205" x2="600" y2="195" />
                    <line x1="0" y1="335" x2="600" y2="315" />
                    <line x1="90" y1="0" x2="120" y2="420" />
                    <line x1="260" y1="0" x2="220" y2="420" />
                    <line x1="420" y1="0" x2="390" y2="420" />
                    <line x1="530" y1="0" x2="555" y2="420" />
                  </g>
                </svg>

                {/* Simulated user reference point */}
                <div
                  className="absolute w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4A89DC]/25 flex items-center justify-center"
                  style={{ left: '57%', top: '61%' }}
                  title="示例参考中心点"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] ring-2 ring-white" />
                </div>

                {/* Store Pins */}
                {visibleStores.map((store) => {
                  const selected = store.id === activeStore?.id;
                  return (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => setSelectedStoreId(store.id)}
                      style={{ left: `${store.mapX}%`, top: `${store.mapY}%` }}
                      aria-label={`选择门店：${store.name}`}
                      className={`absolute -translate-x-1/2 -translate-y-full transition-transform cursor-pointer ${
                        selected ? 'z-20 scale-115' : 'z-10 hover:scale-105'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 border-[#FAF7EF] ${
                          selected
                            ? 'bg-gradient-to-b from-[#D5B263] to-[#A67E32] text-[#FAF7EF]'
                            : 'bg-[#8B2828] text-[#FAF7EF]'
                        }`}
                      >
                        <span className="font-serif-brand text-[10px] font-semibold leading-none">
                          凤祥
                        </span>
                      </div>
                      <div
                        className={`w-2.5 h-2.5 rotate-45 mx-auto -mt-1.5 ${
                          selected ? 'bg-[#A67E32]' : 'bg-[#8B2828]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Floating Selected Store Callout Card matching Mockup #4 */}
              {activeStore && (
                <div className="absolute top-3 left-3 right-14 sm:right-auto sm:max-w-[300px] z-20 rounded-xl bg-[#FAF7EF]/95 backdrop-blur-sm border border-[#C7A45B]/75 px-3.5 py-2.5 shadow-md">
                  <p className="text-[13.5px] font-semibold text-[#282622] truncate">
                    {activeStore.name}
                  </p>
                  <p className="text-[12px] text-[#73552D] mt-0.5 tabular-nums">
                    示例参考距离 {activeStore.distanceKm}km · {activeStore.district}
                  </p>
                </div>
              )}

              {/* Map Zoom Controls */}
              <div className="absolute right-3 bottom-14 z-20 flex flex-col bg-white/95 rounded-xl border border-[#E8D5A8] shadow-sm overflow-hidden">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                  aria-label="放大地图"
                  className="w-9 h-9 flex items-center justify-center text-[#282622] hover:bg-[#FAF7EF] border-b border-[#E8D5A8]/60 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                  aria-label="缩小地图"
                  className="w-9 h-9 flex items-center justify-center text-[#282622] hover:bg-[#FAF7EF] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              {/* Reset Map Center Button */}
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  if (visibleStores[0]) setSelectedStoreId(visibleStores[0].id);
                  showToast('已居中显示当前城市示意门店地图');
                }}
                className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/95 border border-[#E8D5A8] text-[12px] text-[#282622] shadow-xs cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#B18A42]" />
                居中视图
              </button>

              {/* Transparent Demo Map Disclosure */}
              <span className="absolute left-3 bottom-3 z-20 px-2.5 py-1 rounded-md bg-[#FAF7EF]/90 text-[10.5px] text-[#8C877D]">
                示意地图模式（可替换接入地图SDK）
              </span>
            </div>
          </div>

          {/* Store List Column */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] lg:text-[18px] font-semibold text-[#282622]">
                为您推荐附近门店（共 {visibleStores.length} 家）
              </h2>
              <button
                type="button"
                onClick={() => setSortBy((prev) => (prev === 'distance' ? 'flagship' : 'distance'))}
                className="inline-flex items-center gap-1 text-[13px] text-[#73552D] hover:text-[#B18A42] cursor-pointer"
              >
                {sortBy === 'distance' ? '距离排序' : '旗舰店优先'}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {visibleStores.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E8D5A8]/70 p-8 text-center space-y-3">
                <p className="text-[14px] text-[#73552D]">未找到匹配的门店信息</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    handleCityChange('上海市');
                  }}
                  className="px-5 py-2 rounded-full text-[13px] text-[#FAF7EF] gold-button-gradient cursor-pointer"
                >
                  查看上海市示范门店
                </button>
              </div>
            ) : (
              visibleStores.map((store) => {
                const selected = store.id === activeStore?.id;
                return (
                  <article
                    key={store.id}
                    onClick={() => setSelectedStoreId(store.id)}
                    className={`bg-white rounded-2xl border p-4 transition-all silk-card-shadow cursor-pointer ${
                      selected
                        ? 'border-[#C7A45B] ring-1 ring-[#E8D5A8]'
                        : 'border-[#E8D5A8]/65 hover:border-[#C7A45B]/80'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] rounded-xl overflow-hidden bg-[#EFE6D5] shrink-0">
                        <SmartImage
                          src={store.image}
                          alt={store.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15.5px] sm:text-[16.5px] font-semibold text-[#282622] leading-snug">
                            {store.name}
                          </h3>
                          {store.isFlagship && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#F6EBCE] text-[#73552D] text-[11px] font-medium whitespace-nowrap shrink-0">
                              <Sparkles className="w-3 h-3 text-[#B18A42]" />
                              旗舰店
                            </span>
                          )}
                        </div>

                        <p className="text-[12.5px] text-[#73552D] tabular-nums">
                          参考距离 {store.distanceKm}km · 营业时间：{store.hours}
                        </p>
                        <p className="text-[12.5px] text-[#4E463C] leading-snug">
                          {store.address}
                        </p>
                        <p className="text-[12px] text-[#8C877D] tabular-nums">{store.phone}</p>
                      </div>
                    </div>

                    {/* Store services text metadata */}
                    <p className="mt-3 pt-2.5 border-t border-[#F5F0E5] text-[11.5px] text-[#8C877D]">
                      提供服务：{store.services.join(' · ')}
                    </p>

                    {/* 3 Action Buttons matching Mockup #4 */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setRouteModalStore(store);
                        }}
                        className="py-2 rounded-lg border border-[#E8D5A8] bg-[#FAF7EF] hover:bg-[#F5F0E5] text-[12.5px] text-[#282622] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#73552D]" />
                        路线导航
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPhoneModalStore(store);
                        }}
                        className="py-2 rounded-lg border border-[#E8D5A8] bg-[#FAF7EF] hover:bg-[#F5F0E5] text-[12.5px] text-[#282622] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#73552D]" />
                        电话咨询
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openBookingModal({ type: '门店品鉴预约', storeName: store.name });
                        }}
                        className="py-2 rounded-lg gold-button-gradient text-[12.5px] font-medium text-[#FAF7EF] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        预约到店
                      </button>
                    </div>
                  </article>
                );
              })
            )}

            <p className="text-[11.5px] text-[#8C877D] pt-1">
              ※ 以上门店地址、距离及营业时间为演示数据，实际门店网点与营业时间以老凤祥官方渠道公布为准。
            </p>
          </div>
        </div>
      </main>

      {/* Route Navigation Guidance Modal */}
      {routeModalStore && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setRouteModalStore(null)} />
          <div className="relative w-full sm:max-w-[420px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-brand text-[18px] font-semibold">到店交通指引</h3>
              <button
                type="button"
                onClick={() => setRouteModalStore(null)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-white rounded-xl border border-[#E8D5A8]/70 p-4 space-y-2.5 text-[13.5px]">
              <p className="font-semibold text-[#282622]">{routeModalStore.name}</p>
              <p className="text-[#73552D] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B18A42] shrink-0 mt-0.5" />
                <span>{routeModalStore.address}</span>
              </p>
              <p className="text-[#73552D] flex items-start gap-2">
                <TrainFront className="w-4 h-4 text-[#B18A42] shrink-0 mt-0.5" />
                <span>{routeModalStore.metroHint}</span>
              </p>
              <p className="text-[#8C877D] flex items-center gap-2 text-[12.5px]">
                <Clock className="w-4 h-4 text-[#B18A42]" />
                营业时间：{routeModalStore.hours}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(routeModalStore.address).catch(() => {});
                  }
                  showToast('门店地址已复制，可粘贴至常用地图导航');
                  setRouteModalStore(null);
                }}
                className="py-2.5 rounded-full border border-[#C7A45B] text-[#73552D] text-[13.5px] font-medium cursor-pointer"
              >
                复制门店地址
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = routeModalStore.name;
                  setRouteModalStore(null);
                  openBookingModal({ type: '门店品鉴预约', storeName: target });
                }}
                className="py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[13.5px] font-medium cursor-pointer"
              >
                预约到店
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Phone Consultation Modal */}
      {phoneModalStore && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-[#282622]/45" onClick={() => setPhoneModalStore(null)} />
          <div className="relative w-full sm:max-w-[380px] bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] p-5 space-y-4 shadow-2xl text-center">
            <h3 className="font-serif-brand text-[18px] font-semibold">门店电话咨询</h3>
            <p className="text-[13.5px] text-[#73552D]">{phoneModalStore.name}</p>
            <p className="text-[24px] font-semibold text-[#B18A42] tabular-nums tracking-wider">
              {phoneModalStore.phone}
            </p>
            <p className="text-[12px] text-[#8C877D]">接待时间：{phoneModalStore.hours}（示例热线）</p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPhoneModalStore(null)}
                className="py-2.5 rounded-full border border-[#E8D5A8] bg-white text-[#73552D] text-[13.5px] cursor-pointer"
              >
                取消
              </button>
              <a
                href={`tel:${phoneModalStore.phone.replace(/\s+/g, '')}`}
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(phoneModalStore.phone).catch(() => {});
                  }
                  showToast('门店号码已复制');
                  setPhoneModalStore(null);
                }}
                className="py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[13.5px] font-medium flex items-center justify-center gap-1"
              >
                <Phone className="w-3.5 h-3.5" />
                拨打 / 复制
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
