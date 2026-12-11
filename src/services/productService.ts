import { PRODUCTS, Product, ProductCategory } from '../data/products';
import { STORES, StoreInfo } from '../data/stores';
import { SERVICE_ITEMS, ServiceItem } from '../data/services';
import { BRAND_MILESTONES, CRAFT_TECHNIQUES, BrandMilestone, CraftTechnique } from '../data/brand';

export type SortMode = 'default' | 'sales' | 'new' | 'priceAsc' | 'priceDesc';

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export function filterAndSortProducts(options: {
  category?: ProductCategory | '全部';
  keyword?: string;
  sort?: SortMode;
  occasion?: string;
}): Product[] {
  const { category = '全部', keyword = '', sort = 'default', occasion = '' } = options;
  const kw = keyword.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    if (category !== '全部' && p.category !== category) return false;
    if (occasion && !p.occasions.some((o) => o.includes(occasion))) return false;
    if (kw) {
      const haystack = `${p.name} ${p.subtitle} ${p.category} ${p.material} ${p.craft} ${p.designMeaning} ${p.occasions.join(' ')}`.toLowerCase();
      if (!haystack.includes(kw)) return false;
    }
    return true;
  });

  if (sort === 'sales') {
    list = [...list].sort((a, b) => b.popularity - a.popularity);
  } else if (sort === 'new') {
    list = [...list].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.popularity - a.popularity);
  } else if (sort === 'priceAsc') {
    list = [...list].sort((a, b) => a.priceSortValue - b.priceSortValue);
  } else if (sort === 'priceDesc') {
    list = [...list].sort((a, b) => b.priceSortValue - a.priceSortValue);
  }

  return list;
}

export function getRelatedProducts(currentId: string, limit = 4): Product[] {
  const current = getProductById(currentId);
  return PRODUCTS.filter((p) => p.id !== currentId)
    .sort((a, b) => {
      const aSame = current && a.category === current.category ? 1 : 0;
      const bSame = current && b.category === current.category ? 1 : 0;
      return bSame - aSame || b.popularity - a.popularity;
    })
    .slice(0, limit);
}

export interface GlobalSearchResults {
  products: Product[];
  brand: BrandMilestone[];
  craft: CraftTechnique[];
  stores: StoreInfo[];
  services: ServiceItem[];
}

export function searchEntireSite(rawKeyword: string): GlobalSearchResults {
  const kw = rawKeyword.trim().toLowerCase();
  if (!kw) {
    return {
      products: PRODUCTS.slice(0, 6),
      brand: BRAND_MILESTONES.slice(0, 2),
      craft: CRAFT_TECHNIQUES.slice(0, 2),
      stores: STORES.slice(0, 2),
      services: SERVICE_ITEMS.slice(0, 3),
    };
  }

  return {
    products: PRODUCTS.filter((p) =>
      `${p.name} ${p.subtitle} ${p.category} ${p.craft} ${p.material} ${p.designMeaning} ${p.occasions.join(' ')}`
        .toLowerCase()
        .includes(kw)
    ),
    brand: BRAND_MILESTONES.filter((m) =>
      `${m.year} ${m.label} ${m.title} ${m.description}`.toLowerCase().includes(kw)
    ),
    craft: CRAFT_TECHNIQUES.filter((c) =>
      `${c.title} ${c.subtitle} ${c.summary} ${c.details.join(' ')}`.toLowerCase().includes(kw)
    ),
    stores: STORES.filter((s) =>
      `${s.name} ${s.city} ${s.district} ${s.address} ${s.services.join(' ')}`.toLowerCase().includes(kw)
    ),
    services: SERVICE_ITEMS.filter((sv) =>
      `${sv.title} ${sv.subtitle} ${sv.description}`.toLowerCase().includes(kw)
    ),
  };
}
