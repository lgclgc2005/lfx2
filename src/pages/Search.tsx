import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search as SearchIcon,
  X,
  Clock,
  Trash2,
  ChevronRight,
  MapPin,
  Sparkles,
  Flame,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { searchEntireSite } from '../services/productService';

const HOT_KEYWORDS = ['凤舞东方', '黄金手镯', '花丝工艺', '钻戒', '翡翠', '南京东路旗舰店', '清洗保养', '1848'];

type ResultScope = 'all' | 'products' | 'brand' | 'craft' | 'stores' | 'services';

export const Search: React.FC = () => {
  const { searchHistory, addSearchHistory, clearSearchHistory } = useApp();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<ResultScope>('all');

  const results = useMemo(() => searchEntireSite(query), [query]);

  const totalCount =
    results.products.length +
    results.brand.length +
    results.craft.length +
    results.stores.length +
    results.services.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addSearchHistory(query.trim());
    }
  };

  const applyKeyword = (kw: string) => {
    setQuery(kw);
    addSearchHistory(kw);
  };

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header showBack pageLabel="全站搜索" rightMode="search" />

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-4 lg:pt-8 space-y-6">
        {/* Search Input Bar */}
        <section className="max-w-3xl mx-auto space-y-4">
          <div className="text-center hidden lg:block space-y-1">
            <h1 className="font-serif-brand text-[32px] font-semibold text-[#282622]">
              探索老凤祥全站内容
            </h1>
            <p className="text-[14px] text-[#73552D]">
              检索珠宝臻品、百年品牌历史、非遗工艺、全国门店与尊享服务
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <SearchIcon className="w-4 h-4 text-[#B18A42] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索商品、非遗工艺、门店地址或售后服务..."
                autoFocus
                className="w-full h-12 pl-11 pr-10 rounded-full bg-white border border-[#C7A45B]/80 text-[14.5px] focus:outline-none focus:border-[#B18A42] shadow-xs"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="清空输入"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C877D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-full gold-button-gradient text-[#FAF7EF] text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              搜索
            </button>
          </form>

          {/* Search History + Hot Searches */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {searchHistory.length > 0 && (
              <div className="bg-white/80 rounded-2xl border border-[#E8D5A8]/65 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px] text-[#73552D]">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#B18A42]" />
                    搜索历史
                  </span>
                  <button
                    type="button"
                    onClick={clearSearchHistory}
                    className="inline-flex items-center gap-1 text-[#8C877D] hover:text-[#73552D] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    清空
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => applyKeyword(term)}
                      className="px-3 py-1 rounded-full bg-[#FAF7EF] border border-[#E8D5A8] text-[12.5px] text-[#282622] hover:border-[#B18A42] cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white/80 rounded-2xl border border-[#E8D5A8]/65 p-4 space-y-2.5">
              <div className="flex items-center gap-1 text-[12.5px] font-medium text-[#73552D]">
                <Flame className="w-3.5 h-3.5 text-[#B18A42]" />
                热门探索
              </div>
              <div className="flex flex-wrap gap-2">
                {HOT_KEYWORDS.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => applyKeyword(kw)}
                    className="px-3 py-1 rounded-full bg-[#F5F0E5] text-[12.5px] text-[#73552D] hover:bg-[#E8D5A8]/65 cursor-pointer"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Scope Filter Tabs */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4 border-b border-[#E8D5A8]/65 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-6">
              {(
                [
                  { key: 'all', label: `全部 (${totalCount})` },
                  { key: 'products', label: `臻选商品 (${results.products.length})` },
                  { key: 'brand', label: `品牌故事 (${results.brand.length})` },
                  { key: 'craft', label: `匠心工艺 (${results.craft.length})` },
                  { key: 'stores', label: `全国门店 (${results.stores.length})` },
                  { key: 'services', label: `尊享服务 (${results.services.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setScope(tab.key)}
                  className={`relative pb-2.5 text-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    scope === tab.key
                      ? 'font-semibold text-[#B18A42] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#C7A45B]'
                      : 'text-[#73552D]/80 hover:text-[#B18A42]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {totalCount === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-[#E8D5A8]/65 space-y-3">
              <p className="text-[15px] text-[#73552D]">
                未找到与「{query}」直接匹配的内容，您也可以向 AI 智能珠宝顾问提问
              </p>
              <Link
                to="/ai-stylist"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[13.5px] font-medium"
              >
                <Sparkles className="w-4 h-4" />
                问问 AI 珠宝顾问
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Products */}
              {(scope === 'all' || scope === 'products') && results.products.length > 0 && (
                <div>
                  <h2 className="font-serif-brand text-[18px] font-semibold mb-3">
                    {query ? '相关珠宝作品' : '精选热门珠宝'}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-5">
                    {results.products.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </div>
              )}

              {/* Craft & Brand */}
              {(scope === 'all' || scope === 'craft' || scope === 'brand') &&
                (results.craft.length > 0 || results.brand.length > 0) && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {(scope === 'all' || scope === 'brand') &&
                      results.brand.map((m) => (
                        <Link
                          key={m.year}
                          to="/brand"
                          className="bg-white rounded-2xl border border-[#E8D5A8]/65 p-4 flex items-center justify-between gap-3 hover:border-[#C7A45B] silk-card-shadow"
                        >
                          <div className="space-y-1">
                            <p className="text-[11.5px] text-[#B18A42]">品牌故事 · {m.year}</p>
                            <h3 className="font-serif-brand text-[16px] font-semibold text-[#282622]">
                              {m.title}
                            </h3>
                            <p className="text-[12.5px] text-[#73552D] line-clamp-2">{m.description}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#C7A45B] shrink-0" />
                        </Link>
                      ))}

                    {(scope === 'all' || scope === 'craft') &&
                      results.craft.map((c) => (
                        <Link
                          key={c.id}
                          to="/craftsmanship"
                          className="bg-white rounded-2xl border border-[#E8D5A8]/65 p-4 flex items-center justify-between gap-3 hover:border-[#C7A45B] silk-card-shadow"
                        >
                          <div className="space-y-1">
                            <p className="text-[11.5px] text-[#B18A42]">匠心工艺 · {c.subtitle}</p>
                            <h3 className="font-serif-brand text-[16px] font-semibold text-[#282622]">
                              {c.title}
                            </h3>
                            <p className="text-[12.5px] text-[#73552D] line-clamp-2">{c.summary}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#C7A45B] shrink-0" />
                        </Link>
                      ))}
                  </div>
                )}

              {/* Stores */}
              {(scope === 'all' || scope === 'stores') && results.stores.length > 0 && (
                <div>
                  <h2 className="font-serif-brand text-[18px] font-semibold mb-3">相关门店</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {results.stores.map((s) => (
                      <Link
                        key={s.id}
                        to="/stores"
                        className="bg-white rounded-2xl border border-[#E8D5A8]/65 p-4 flex items-center justify-between gap-3 hover:border-[#C7A45B] silk-card-shadow"
                      >
                        <div className="space-y-1">
                          <h3 className="text-[15px] font-semibold text-[#282622]">{s.name}</h3>
                          <p className="text-[12.5px] text-[#73552D] flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#B18A42]" />
                            {s.address}
                          </p>
                          <p className="text-[11.5px] text-[#8C877D]">营业时间：{s.hours}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#C7A45B] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Services */}
              {(scope === 'all' || scope === 'services') && results.services.length > 0 && (
                <div>
                  <h2 className="font-serif-brand text-[18px] font-semibold mb-3">尊享服务项目</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {results.services.map((sv) => (
                      <Link
                        key={sv.id}
                        to="/services"
                        className="bg-white rounded-2xl border border-[#E8D5A8]/65 p-4 flex items-center justify-between gap-2 hover:border-[#C7A45B] silk-card-shadow"
                      >
                        <div>
                          <h3 className="text-[15px] font-semibold text-[#282622]">{sv.title}</h3>
                          <p className="text-[12px] text-[#8C877D] mt-0.5">{sv.subtitle}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#C7A45B] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};
