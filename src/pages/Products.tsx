import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronRight, Sparkles, Search, X } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { PRODUCT_CATEGORIES, ProductCategory } from '../data/products';
import { BRAND_ASSETS } from '../data/assets';
import { filterAndSortProducts, SortMode } from '../services/productService';

const CATEGORY_BANNERS: Record<
  ProductCategory | '全部',
  { title: string; subtitle: string; image: string }
> = {
  全部: {
    title: '百年臻选全系列',
    subtitle: '传世金艺 · 东方美学典藏',
    image: BRAND_ASSETS.productsSeriesBanner,
  },
  黄金: {
    title: '黄金臻品系列',
    subtitle: '传世金艺 · 匠心华彩',
    image: BRAND_ASSETS.productsSeriesBanner,
  },
  钻石: {
    title: '钻石臻品系列',
    subtitle: '璀璨永恒 · 铭刻挚爱',
    image: BRAND_ASSETS.diamondRing,
  },
  翡翠: {
    title: '翡翠玉器系列',
    subtitle: '温润清雅 · 东方传家',
    image: BRAND_ASSETS.jadeBangle,
  },
  珍珠: {
    title: '南洋珍珠系列',
    subtitle: '莹润生辉 · 温婉自华',
    image: BRAND_ASSETS.pearlNecklace,
  },
  彩宝: {
    title: '华彩宝石系列',
    subtitle: '瑰丽浓情 · 东方高定',
    image: BRAND_ASSETS.rubyPendant,
  },
  时尚珠宝: {
    title: '摩登时尚系列',
    subtitle: '轻盈灵动 · 演绎当代风尚',
    image: BRAND_ASSETS.fashionClover,
  },
};

const OCCASION_FILTERS = ['全部场景', '日常佩戴', '婚嫁珠宝', '长辈礼赠', '节日礼物', '个性搭配'];

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCat = (searchParams.get('category') as ProductCategory | '全部') || '黄金';
  const [activeCategory, setActiveCategory] = useState<ProductCategory | '全部'>(
    PRODUCT_CATEGORIES.includes(initialCat as ProductCategory) ? initialCat : '黄金'
  );
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [keyword, setKeyword] = useState('');
  const [occasion, setOccasion] = useState('全部场景');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PRODUCT_CATEGORIES.includes(paramCat as ProductCategory)) {
      setActiveCategory(paramCat as ProductCategory);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: ProductCategory | '全部') => {
    setActiveCategory(cat);
    if (cat === '全部') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts({
      category: activeCategory,
      keyword,
      sort: sortMode,
      occasion: occasion === '全部场景' ? '' : occasion,
    });
  }, [activeCategory, keyword, sortMode, occasion]);

  const activeBanner = CATEGORY_BANNERS[activeCategory];

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header showBack rightMode="products" />

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-4 lg:pt-8">
        {/* Title & Sort Row matching Mockup #2 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="font-serif-brand text-[28px] lg:text-[34px] font-semibold text-[#282622] leading-tight">
              臻选珠宝
            </h1>
            <p className="text-[13.5px] lg:text-[15px] text-[#B18A42] mt-1 tracking-[0.06em]">
              让经典，成为日常
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 text-[13px] lg:text-[14px]">
            <div className="flex items-center gap-4">
              {(
                [
                  { key: 'default', label: '综合排序' },
                  { key: 'sales', label: '销量' },
                  { key: 'new', label: '新品' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSortMode(tab.key)}
                  className={`whitespace-nowrap transition-colors cursor-pointer ${
                    sortMode === tab.key
                      ? 'font-semibold text-[#282622]'
                      : 'text-[#8C877D] hover:text-[#73552D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="h-3.5 w-[1px] bg-[#E8D5A8]" />

            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              className={`inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                filterOpen || occasion !== '全部场景' || keyword
                  ? 'text-[#B18A42] font-medium'
                  : 'text-[#73552D] hover:text-[#282622]'
              }`}
            >
              筛选
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Tabs with Golden Underline */}
        <div className="mt-4 border-b border-[#E8D5A8]/65 flex items-center gap-6 lg:gap-9 overflow-x-auto no-scrollbar">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`relative pb-2.5 text-[15px] lg:text-[16px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'font-semibold text-[#B18A42] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#C7A45B]'
                    : 'text-[#282622]/80 hover:text-[#B18A42]'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleCategoryChange('全部')}
            className={`relative pb-2.5 text-[15px] lg:text-[16px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === '全部'
                ? 'font-semibold text-[#B18A42] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#C7A45B]'
                : 'text-[#8C877D] hover:text-[#B18A42]'
            }`}
          >
            全部
          </button>
        </div>

        {/* Expandable Search & Occasion Filter Panel */}
        {filterOpen && (
          <div className="mt-4 p-4 rounded-2xl bg-white border border-[#E8D5A8]/75 silk-card-shadow space-y-3.5">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8C877D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="搜索商品名称、工艺（如：花丝、古法、手镯）..."
                  className="w-full pl-9 pr-9 py-2 rounded-full bg-[#FAF7EF] border border-[#E8D5A8] text-[13.5px] focus:outline-none focus:border-[#B18A42]"
                />
                {keyword && (
                  <button
                    type="button"
                    onClick={() => setKeyword('')}
                    aria-label="清空关键词"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C877D] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSortMode('priceAsc')}
                  className={`px-3 py-2 rounded-full text-[12.5px] border cursor-pointer ${
                    sortMode === 'priceAsc'
                      ? 'bg-[#B18A42] text-[#FAF7EF] border-[#B18A42]'
                      : 'bg-[#FAF7EF] text-[#73552D] border-[#E8D5A8]'
                  }`}
                >
                  参考价从低到高
                </button>
                <button
                  type="button"
                  onClick={() => setSortMode('priceDesc')}
                  className={`px-3 py-2 rounded-full text-[12.5px] border cursor-pointer ${
                    sortMode === 'priceDesc'
                      ? 'bg-[#B18A42] text-[#FAF7EF] border-[#B18A42]'
                      : 'bg-[#FAF7EF] text-[#73552D] border-[#E8D5A8]'
                  }`}
                >
                  参考价从高到低
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] text-[#8C877D]">佩戴场景：</span>
              {OCCASION_FILTERS.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setOccasion(occ)}
                  className={`px-3 py-1 rounded-full text-[12px] transition-colors cursor-pointer ${
                    occasion === occ
                      ? 'bg-[#73552D] text-[#FAF7EF]'
                      : 'bg-[#F5F0E5] text-[#73552D] hover:bg-[#E8D5A8]/60'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Featured Series Banner matching Mockup #2 */}
        <section className="mt-4 lg:mt-6 relative rounded-[20px] overflow-hidden min-h-[168px] sm:min-h-[210px] lg:min-h-[260px] bg-gradient-to-r from-[#7D5D31] via-[#A9844B] to-[#DEC594] silk-card-shadow flex items-center">
          <SmartImage
            src={activeBanner.image}
            alt={activeBanner.title}
            className="absolute right-0 top-0 bottom-0 w-[64%] lg:w-[58%] h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#6A4C24]/92 via-[#7F5F32]/65 to-transparent" />

          <div className="relative z-10 p-5 sm:p-8 lg:p-11 max-w-md space-y-2.5">
            <h2 className="font-serif-brand text-[25px] sm:text-[30px] lg:text-[36px] font-semibold text-[#FFFDF7] tracking-[0.06em]">
              {activeBanner.title}
            </h2>
            <p className="text-[13.5px] sm:text-[15px] text-[#F5E8CA] tracking-[0.12em]">
              {activeBanner.subtitle}
            </p>
            <div className="pt-1.5">
              <button
                type="button"
                onClick={() => {
                  const first = filteredProducts[0];
                  if (first) navigate(`/product/${first.id}`);
                }}
                className="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-[#D8B976] hover:bg-[#E2C686] text-[#3A2B16] text-[13px] font-medium transition-colors cursor-pointer"
              >
                探索系列
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Product Grid: 2 columns on mobile, 3 on md, 4 on xl */}
        <section className="mt-4 lg:mt-7">
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-[#E8D5A8]/60 space-y-3">
              <p className="text-[15px] text-[#73552D]">暂未找到符合当前筛选条件的珠宝作品</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('全部');
                  setKeyword('');
                  setOccasion('全部场景');
                }}
                className="px-5 py-2 rounded-full text-[13px] text-[#FAF7EF] gold-button-gradient cursor-pointer"
              >
                查看全部臻选珠宝
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <p className="mt-4 text-center text-[11.5px] text-[#8C877D]">
            ※ 以上展示价格为专柜参考预估价或咨询标识，实际售价、黄金克重及检测资料均以老凤祥门店当日实物为准。
          </p>
        </section>

        {/* Bottom AI Promo Banner matching Mockup #2 */}
        <section className="mt-6 lg:mt-10">
          <div className="relative rounded-2xl overflow-hidden border border-[#E8D5A8] bg-gradient-to-r from-[#F6EFE0] via-[#EFE1C3] to-[#F7EFE0] px-5 py-4 sm:px-7 sm:py-5 flex items-center justify-between gap-4 silk-card-shadow">
            <div className="min-w-0">
              <h3 className="font-serif-brand text-[18px] sm:text-[21px] font-semibold text-[#282622]">
                找到属于你的珠宝
              </h3>
              <p className="text-[12.5px] sm:text-[13.5px] text-[#73552D] mt-0.5">
                AI智能珠宝推荐 · 一键探索专属臻礼
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <Sparkles className="hidden sm:block w-8 h-8 text-[#C7A45B] opacity-75" strokeWidth={1.3} />
              <Link
                to="/ai-stylist"
                className="inline-flex items-center gap-1 px-4 sm:px-5 py-2 rounded-full gold-button-gradient text-[#FAF7EF] text-[13px] font-medium whitespace-nowrap"
              >
                立即体验
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
