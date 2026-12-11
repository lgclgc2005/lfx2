import { BRAND_ASSETS } from './assets';

export interface BrandMilestone {
  year: string;
  label: string;
  title: string;
  description: string;
  image?: string;
}

export interface CraftTechnique {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  summary: string;
  details: string[];
}

export const BRAND_MILESTONES: BrandMilestone[] = [
  {
    year: '1848',
    label: '清道光二十八年 · 创立于上海',
    title: '源起上海，百年凤祥',
    description:
      '清道光二十八年（1848年），老凤祥银楼创立于上海，以精湛金银饰品制作技艺与诚信商道声名远扬，开启跨越三个世纪的东方珠宝传奇。',
    image: BRAND_ASSETS.brandVintage1848,
  },
  {
    year: '1908',
    label: '海派风华',
    title: '兼容并蓄，海派金艺',
    description:
      '在二十世纪初的上海风华岁月里，老凤祥融汇传统东方吉祥纹样与现代都会审美，逐步形成细腻典雅、独树一帜的海派珠宝设计风貌。（具体历史档案细节支持后续品牌资料补充）',
    image: BRAND_ASSETS.goldCrown,
  },
  {
    year: '2008',
    label: '国家级非遗 · 金银细工',
    title: '非遗传承，匠艺加冕',
    description:
      '老凤祥金银细工制作技艺入选国家级非物质文化遗产名录（以官方公示档案为准），以代代相传的手工技艺守护东方金属艺术的灵魂。',
    image: BRAND_ASSETS.brandCraftHands,
  },
  {
    year: '今日',
    label: '走向世界 · 东方珠宝美学',
    title: '百年匠心，与时代同行',
    description:
      '迈入AI与数字时代，老凤祥以「传承经典 · 创新未来」为信念，将百年工艺底蕴与智能珠宝顾问、现代门店体验相融合，向世界讲述当代东方珠宝故事。',
    image: BRAND_ASSETS.brandCultureNecklace,
  },
];

export const CRAFT_TECHNIQUES: CraftTechnique[] = [
  {
    id: 'gold-forging',
    title: '黄金加工',
    subtitle: '锤揲塑形 · 炉火纯青',
    image: BRAND_ASSETS.craftGoldForging,
    summary: '历经高温熔炼与千百次反复锤揲延展，使贵金属质地致密温润，呈现饱满挺括的立体器型。',
    details: [
      '严控火候退火与手工锤打节奏，兼顾造型张力与佩戴舒适度',
      '古法磨砂处理赋予黄金如绸缎般的柔和哑光质感',
    ],
  },
  {
    id: 'fine-engraving',
    title: '精细雕刻',
    subtitle: '毫厘錾刻 · 栩栩如生',
    image: BRAND_ASSETS.craftEngraving,
    summary: '匠师以数十种形态各异的细小錾刀，在方寸金面上细密走线，雕琢凤羽、祥云与卷草纹理。',
    details: [
      '深浅交错的浮雕层次令光线在不同角度下自然流转',
      '每一处羽翼与花瓣弧度皆经手工细致修整',
    ],
  },
  {
    id: 'filigree-art',
    title: '花丝工艺',
    subtitle: '抽丝编织 · 轻盈剔透',
    image: BRAND_ASSETS.craftFiligree,
    summary: '将黄金拉制成细若发丝的金线，通过掐、填、攒、焊、编织与堆垒等技法构筑繁复镂空纹样。',
    details: [
      '突破传统足金厚重感，打造轻盈通透的东方蕾丝光影',
      '非遗金银细工代表性技法，尽显海派灵秀气韵',
    ],
  },
  {
    id: 'gem-setting',
    title: '镶嵌工艺',
    subtitle: '严丝合缝 · 璀璨生辉',
    image: BRAND_ASSETS.craftSetting,
    summary: '在高倍显微镜下精准校准钻石、珍珠与彩色宝石镶口，实现牢固承托与绚丽火彩的平衡。',
    details: [
      '微钉密镶与经典爪镶结合，放大宝石通透光感',
      '细磨金属爪尖，确保日常佩戴顺滑不勾丝',
    ],
  },
];
