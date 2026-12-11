import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bookmark } from 'lucide-react';
import { Product } from '../data/products';
import { useApp } from '../context/AppContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isFavorite, toggleFavorite, showToast } = useApp();
  const fav = isFavorite(product.id);

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5A8]/55 silk-card-shadow transition-transform duration-200 hover:-translate-y-0.5 flex flex-col">
      <Link to={`/product/${product.id}`} className="block relative aspect-[16/11] bg-[#F5F0E5] overflow-hidden">
        <SmartImage
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </Link>

      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-[14.5px] sm:text-[15.5px] font-medium text-[#282622] leading-snug line-clamp-1 group-hover:text-[#73552D] transition-colors">
            {product.name}
          </h3>
          <p className="text-[11.5px] sm:text-[12px] text-[#8C877D] mt-1 line-clamp-1">
            {product.subtitle}
          </p>
        </Link>

        <div className="mt-3 pt-1 flex items-center justify-between gap-2">
          <Link
            to={`/product/${product.id}`}
            className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#282622] tabular-nums tracking-tight whitespace-nowrap"
          >
            {product.priceDisplay}
          </Link>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label={fav ? '取消收藏' : '加入收藏'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                fav ? 'text-[#B18A42] bg-[#FAF7EF]' : 'text-[#8C877D] hover:text-[#B18A42]'
              }`}
            >
              <Heart className="w-[17px] h-[17px]" fill={fav ? '#C7A45B' : 'none'} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => {
                if (!fav) toggleFavorite(product.id);
                else showToast('已在心愿清单中');
              }}
              aria-label="加入心愿单"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                fav ? 'text-[#B18A42]' : 'text-[#8C877D] hover:text-[#B18A42]'
              }`}
            >
              <Bookmark className="w-[16px] h-[16px]" fill={fav ? '#C7A45B' : 'none'} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
