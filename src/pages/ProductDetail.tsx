import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  MessageCircle,
  Sparkles,
  ChevronRight,
  UserCheck,
  Store,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { BrandLogo } from '../components/BrandLogo';
import { getProductById, getRelatedProducts } from '../services/productService';
import { useApp } from '../context/AppContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, openBookingModal, openServiceChat } = useApp();

  const product = getProductById(id || '') || getProductById('lfx-fwdf-08')!;
  const related = getRelatedProducts(product.id, 4);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const fav = isFavorite(product.id);

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622] pb-24 lg:pb-0">
      <Header showBack rightMode="pdp" />

      <main className="max-w-[1440px] mx-auto lg:px-8 lg:pt-8">
        {/* Desktop Breadcrumb */}
        <nav className="hidden lg:flex items-center gap-2 text-[13px] text-[#8C877D] mb-6">
          <Link to="/" className="hover:text-[#B18A42]">首页</Link>
          <span>/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-[#B18A42]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#282622]">{product.name}</span>
        </nav>

        {/* Main 2-Column Split on Desktop / Vertical Luxury Flow on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] lg:rounded-2xl overflow-hidden bg-[#EFE6D5] border-b lg:border border-[#E8D5A8]/60">
              <SmartImage
                src={product.images[activeImgIdx] || product.images[0]}
                alt={product.name}
                loading="eager"
                className="w-full h-full object-cover"
              />

              {/* Floating Thumbnail Switcher matching Mockup #7 */}
              {product.images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#FAF7EF]/85 backdrop-blur-md border border-[#E8D5A8]/80 shadow-md">
                  {product.images.map((img, idx) => (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      aria-label={`查看第 ${idx + 1} 张图片`}
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImgIdx === idx
                          ? 'border-[#B18A42] scale-105'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SmartImage src={img} alt={`${product.name} 视图 ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <span className="absolute bottom-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-[#282622]/55 text-[#FAF7EF] text-[11.5px] tabular-nums">
                {activeImgIdx + 1}/{product.images.length}
              </span>
            </div>
          </div>

          {/* Right: Contiguous Luxury Details Module */}
          <div className="lg:col-span-6 px-4 lg:px-0 pt-4 lg:pt-0 space-y-4">
            {/* Tag + Title + Subtitle */}
            <div>
              {product.tag && (
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#EFE4CA] text-[#73552D] text-[12px] font-medium mb-2">
                  {product.tag}
                </span>
              )}
              <h1 className="font-serif-brand text-[25px] lg:text-[32px] font-semibold text-[#282622] leading-snug">
                {product.name}
              </h1>
              <p className="mt-1.5 text-[13.5px] lg:text-[15px] text-[#73552D] leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            {/* Price Row */}
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[13px] text-[#73552D]">专柜参考</span>
                <span className="text-[24px] lg:text-[28px] font-semibold text-[#282622] tabular-nums">
                  {product.priceDisplay}
                </span>
                <span className="text-[11.5px] text-[#8C877D]">
                  （实际价格以当日门店金价及工费为准）
                </span>
              </div>
              <button
                type="button"
                onClick={() => openBookingModal({ type: '门店品鉴预约', targetName: product.name })}
                className="px-2.5 py-1 rounded-md border border-[#C7A45B] bg-[#FAF4E4] text-[12px] font-medium text-[#73552D] cursor-pointer"
              >
                预约礼遇
              </button>
            </div>

            {/* Specs Card matching Mockup #7 */}
            <div className="bg-white rounded-2xl border border-[#E8D5A8]/70 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] silk-card-shadow">
              <div className="space-y-2 sm:pr-4 sm:border-r border-[#E8D5A8]/55">
                <p>
                  <span className="text-[#8C877D]">材质：</span>
                  <span className="text-[#282622]">{product.material}</span>
                </p>
                <p>
                  <span className="text-[#8C877D]">规格：</span>
                  <span className="text-[#282622]">{product.spec}</span>
                </p>
                <p>
                  <span className="text-[#8C877D]">编号：</span>
                  <span className="text-[#282622] tabular-nums">{product.code}</span>
                </p>
              </div>
              <div className="space-y-2 sm:pl-1">
                <p>
                  <span className="text-[#8C877D]">工艺：</span>
                  <span className="text-[#282622]">{product.craft}</span>
                </p>
                <p>
                  <span className="text-[#8C877D]">尺寸：</span>
                  <span className="text-[#282622]">{product.chainOrSize}</span>
                </p>
                <p>
                  <span className="text-[#8C877D]">场景：</span>
                  <span className="text-[#282622]">{product.occasions.join(' · ')}</span>
                </p>
              </div>
            </div>

            {/* Design Meaning & Heritage Card */}
            <div className="bg-white rounded-2xl border border-[#E8D5A8]/70 p-4 space-y-2.5 silk-card-shadow">
              <div className="flex items-center gap-2">
                <BrandLogo variant="dark" size="sm" showSubtitle={false} className="scale-90 origin-left" />
                <h2 className="text-[15px] font-semibold text-[#282622]">工艺传承与设计寓意</h2>
              </div>
              <p className="text-[13.5px] leading-relaxed text-[#4E463C]">
                <strong className="font-medium text-[#282622]">【设计寓意】</strong>
                {product.designMeaning}
              </p>
              <p className="text-[13px] leading-relaxed text-[#73552D]/90 pt-1 border-t border-[#F5F0E5]">
                <strong className="font-medium text-[#73552D]">【品牌工艺】</strong>
                {product.craftStory}
              </p>
            </div>

            {/* AI Styling Entry Card matching Mockup #7 */}
            <button
              type="button"
              onClick={() => navigate(`/ai-stylist?product=${encodeURIComponent(product.id)}`)}
              className="w-full text-left rounded-2xl border border-[#C7A45B]/75 bg-gradient-to-r from-[#F2E3BE] via-[#F7EDD4] to-[#EBD6A7] px-5 py-4 transition-transform hover:-translate-y-0.5 silk-card-shadow cursor-pointer"
            >
              <div className="flex items-center justify-center gap-1.5 text-[15px] sm:text-[16px] font-semibold text-[#282622]">
                <Sparkles className="w-4 h-4 text-[#B18A42]" />
                <span>看看它适合怎样搭配 | AI智能珠宝搭配</span>
                <ChevronRight className="w-4 h-4 text-[#73552D]" />
              </div>
              <p className="mt-1 text-center text-[12.5px] text-[#73552D]">
                探索日常、华宴、新中式等多元场景搭配方案
              </p>
            </button>

            {/* Trust Strip */}
            <div className="py-3 px-2 rounded-xl bg-[#F5F0E5]/80 flex items-center justify-around text-[12px] text-[#73552D]">
              <span className="flex items-center gap-1 whitespace-nowrap">
                <UserCheck className="w-3.5 h-3.5 text-[#B18A42]" />
                专业顾问一对一
              </span>
              <span className="text-[#E8D5A8]">|</span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <Store className="w-3.5 h-3.5 text-[#B18A42]" />
                全国门店预约体验
              </span>
              <span className="text-[#E8D5A8]">|</span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B18A42]" />
                正规印记与证书指引
              </span>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                className={`px-5 py-3 rounded-full border text-[14px] font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                  fav
                    ? 'border-[#B18A42] bg-[#FAF4E4] text-[#73552D]'
                    : 'border-[#E8D5A8] bg-white text-[#282622] hover:border-[#B18A42]'
                }`}
              >
                <Heart className="w-4 h-4" fill={fav ? '#C7A45B' : 'none'} />
                {fav ? '已收藏' : '收藏臻品'}
              </button>
              <button
                type="button"
                onClick={() => openBookingModal({ type: '门店品鉴预约', targetName: product.name })}
                className="flex-1 py-3 rounded-full border border-[#B18A42] bg-white hover:bg-[#FAF4E4] text-[#73552D] text-[14.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                预约到店体验
              </button>
              <button
                type="button"
                onClick={() => openServiceChat(`咨询商品：${product.name}`)}
                className="flex-1 py-3 rounded-full gold-button-gradient text-[#FAF7EF] text-[14.5px] font-medium shadow-sm cursor-pointer"
              >
                立即咨询 / 预订
              </button>
            </div>
          </div>
        </div>

        {/* Related Recommendations */}
        <section className="px-4 lg:px-0 mt-10 lg:mt-16">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif-brand text-[20px] lg:text-[24px] font-semibold text-[#282622]">
              灵感搭配推荐
            </h2>
            <Link to="/products" className="text-[13px] text-[#B18A42] inline-flex items-center gap-0.5">
              更多臻品 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom Action Bar matching Mockup #7 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7EF]/95 backdrop-blur-md border-t border-[#E8D5A8]/80 px-3 py-2.5 pb-safe">
        <div className="flex items-center gap-2 max-w-[640px] mx-auto">
          <button
            type="button"
            onClick={() => openServiceChat(`咨询商品：${product.name}`)}
            className="flex flex-col items-center justify-center min-w-[46px] min-h-[44px] text-[#73552D] cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={1.6} />
            <span className="text-[10.5px] mt-0.5">客服</span>
          </button>

          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            className={`flex flex-col items-center justify-center min-w-[46px] min-h-[44px] cursor-pointer ${
              fav ? 'text-[#B18A42]' : 'text-[#73552D]'
            }`}
          >
            <Heart className="w-5 h-5" fill={fav ? '#C7A45B' : 'none'} strokeWidth={1.6} />
            <span className="text-[10.5px] mt-0.5">{fav ? '已收藏' : '收藏'}</span>
          </button>

          <button
            type="button"
            onClick={() => openBookingModal({ type: '门店品鉴预约', targetName: product.name })}
            className="flex-1 h-[42px] rounded-full border border-[#C7A45B] bg-white text-[#73552D] text-[13.5px] font-medium whitespace-nowrap cursor-pointer"
          >
            预约到店体验
          </button>

          <button
            type="button"
            onClick={() => openServiceChat(`咨询预订：${product.name}`)}
            className="flex-1 h-[42px] rounded-full gold-button-gradient text-[#FAF7EF] text-[13.5px] font-medium whitespace-nowrap cursor-pointer"
          >
            立即咨询 / 预订
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};
