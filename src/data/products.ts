import { BRAND_ASSETS } from './assets';

export type ProductCategory = '黄金' | '钻石' | '翡翠' | '珍珠' | '彩宝' | '时尚珠宝';

export interface Product {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  tag?: string;
  priceDisplay: string;
  priceSortValue: number;
  priceNote: string;
  material: string;
  craft: string;
  spec: string;
  chainOrSize: string;
  designMeaning: string;
  craftStory: string;
  occasions: string[];
  images: string[];
  popularity: number;
  isNew?: boolean;
  featuredOnHome?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  '黄金',
  '钻石',
  '翡翠',
  '珍珠',
  '彩宝',
  '时尚珠宝',
];

export const HOME_CATEGORY_SHOWCASE = [
  {
    category: '黄金' as ProductCategory,
    title: '黄金珠宝',
    subtitle: '传承经典之美',
    image: BRAND_ASSETS.phoenixPendantHero,
  },
  {
    category: '钻石' as ProductCategory,
    title: '钻石臻品',
    subtitle: '闪耀永恒之爱',
    image: BRAND_ASSETS.diamondRing,
  },
  {
    category: '翡翠' as ProductCategory,
    title: '翡翠玉器',
    subtitle: '东方雅韵之美',
    image: BRAND_ASSETS.jadeBangle,
  },
  {
    category: '时尚珠宝' as ProductCategory,
    title: '时尚珠宝',
    subtitle: '演绎现代风尚',
    image: BRAND_ASSETS.fashionClover,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'lfx-fwdf-08',
    code: 'LFX-FWDF-08',
    name: '凤舞东方 · 黄金吊坠',
    subtitle: '传世金艺 · 展翅鸣瑞 | 采用非遗金银细工工艺雕琢东方风华',
    category: '黄金',
    tag: '百年匠心 · 非遗技艺',
    priceDisplay: '¥ 12,800',
    priceSortValue: 12800,
    priceNote: '专柜参考预估价（实际价格以当日门店金价及工费为准）',
    material: '足金（以实际商品资料为准）',
    craft: '非遗花丝镶嵌 · 古法錾刻',
    spec: '规格以门店实物标签为准',
    chainOrSize: '配链约 45cm（可调节）',
    designMeaning:
      '以金凤展翅为形，寓意祥瑞高飞、福运延绵。匠人手工錾刻羽翼，金丝细密交织，令凤凰栩栩如生，展露东方女性典雅气韵。',
    craftStory:
      '承袭老凤祥海派金银细工传统技法，经由熔炼、锤揲、拉丝、垒丝与手工錾刻等多道工序精制而成，赋予黄金轻盈立体的视觉层次。',
    occasions: ['婚嫁珠宝', '重要华宴', '新中式礼服', '节日礼物'],
    images: [
      BRAND_ASSETS.phoenixPendantHero,
      BRAND_ASSETS.homeHeroMobile,
      BRAND_ASSETS.brandCultureNecklace,
      BRAND_ASSETS.craftMacroPhoenix,
    ],
    popularity: 99,
    isNew: true,
    featuredOnHome: true,
  },
  {
    id: 'lfx-fy-01',
    code: 'LFX-FYXL-01',
    name: '凤羽足金项链',
    subtitle: '足金 · 传统花丝工艺',
    category: '黄金',
    tag: '非遗花丝',
    priceDisplay: '¥ 6,880 起',
    priceSortValue: 6880,
    priceNote: '专柜参考起价（实际克重与价格以当日门店为准）',
    material: '足金（以门店实物资料为准）',
    craft: '传统花丝编织 · 局部抛光',
    spec: '克重以门店实物标签为准',
    chainOrSize: '约 42-45cm 可调节',
    designMeaning:
      '撷取灵凤一羽之姿，线条修长温润，寓意扶摇直上、轻盈自在。细密羽纹折射柔和金光，点亮日常锁骨风光。',
    craftStory:
      '匠师以极细金丝勾勒羽毛脉络，表面结合哑光拉丝与镜面高光对比，在日常光线下呈现细腻丝绸质感。',
    occasions: ['日常佩戴', '职场通勤', '个性搭配'],
    images: [
      BRAND_ASSETS.goldFeatherNecklace,
      BRAND_ASSETS.craftFiligree,
      BRAND_ASSETS.brandCultureNecklace,
    ],
    popularity: 95,
    isNew: true,
    featuredOnHome: true,
  },
  {
    id: 'lfx-xy-02',
    code: 'LFX-XYRY-02',
    name: '祥云如意足金手镯',
    subtitle: '足金 · 古法錾刻工艺',
    category: '黄金',
    tag: '古法金艺',
    priceDisplay: '¥ 18,200 起',
    priceSortValue: 18200,
    priceNote: '专柜参考起价（实际克重与价格以当日门店为准）',
    material: '足金（以门店实物资料为准）',
    craft: '古法磨砂 · 手工浮雕錾刻',
    spec: '多圈口可选（以门店测量为准）',
    chainOrSize: '常规圈口 54-60mm',
    designMeaning:
      '镯身环绕传统祥云如意纹样，寓意万事如意、岁岁安康。温润厚重的古法哑光质地，兼具佩戴舒适度与传家仪式感。',
    craftStory:
      '采用传统古法錾刻与哑光打磨工艺，线条流畅饱满，内壁圆润贴合手腕，久戴益显温润内敛。',
    occasions: ['长辈礼赠', '婚嫁珠宝', '传家臻藏'],
    images: [
      BRAND_ASSETS.goldCloudBangle,
      BRAND_ASSETS.craftGoldForging,
      BRAND_ASSETS.craftEngraving,
    ],
    popularity: 97,
    featuredOnHome: true,
  },
  {
    id: 'lfx-hs-03',
    code: 'LFX-HSJF-03',
    name: '花丝金凤戒指',
    subtitle: '足金 · 镂空花丝编织',
    category: '黄金',
    tag: '东方轻奢',
    priceDisplay: '¥ 3,260 起',
    priceSortValue: 3260,
    priceNote: '专柜参考起价（实际克重与价格以当日门店为准）',
    material: '足金（以门店实物资料为准）',
    craft: '镂空花丝 · 精细修金',
    spec: '活口/定制指圈（以门店为准）',
    chainOrSize: '常规指圈 10-16号',
    designMeaning:
      '将灵动凤凰剪影凝练于指尖方寸之间，镂空花丝通透轻盈，打破传统金戒厚重感，轻松融入现代日常与新中式穿搭。',
    craftStory:
      '以手工盘丝塑造凤尾曲线，细致打磨戒臂边缘，佩戴轻盈服帖，展现东方当代女性的从容与灵气。',
    occasions: ['日常佩戴', '个性搭配', '节日礼物'],
    images: [
      BRAND_ASSETS.goldPhoenixRing,
      BRAND_ASSETS.craftFiligree,
      BRAND_ASSETS.craftEngraving,
    ],
    popularity: 92,
    isNew: true,
  },
  {
    id: 'lfx-ll-04',
    code: 'LFX-LLJZ-04',
    name: '玲珑金枝足金耳饰',
    subtitle: '足金 · 东方玲珑花卉',
    category: '黄金',
    tag: '典雅配饰',
    priceDisplay: '¥ 4,580 起',
    priceSortValue: 4580,
    priceNote: '专柜参考起价（实际克重与价格以当日门店为准）',
    material: '足金配温润珍珠（以门店实物资料为准）',
    craft: '精细雕花 · 灵动垂坠结构',
    spec: '一对装（规格以门店实物为准）',
    chainOrSize: '耳钩式轻盈垂坠',
    designMeaning:
      '以盛放金花与垂露珍珠相映成趣，寓意花开富贵、温润如玉。行走间轻盈摇曳，柔和修饰面部轮廓。',
    craftStory:
      '花瓣经手工压印与微雕纹理处理，呈现自然卷曲层次，底部点缀温润珍珠，金色与珠光相映生辉。',
    occasions: ['日常佩戴', '婚嫁珠宝', '个性搭配'],
    images: [
      BRAND_ASSETS.goldFlowerEarrings,
      BRAND_ASSETS.homeHeroMobile,
      BRAND_ASSETS.goldFeatherNecklace,
    ],
    popularity: 90,
  },
  {
    id: 'lfx-fwxr-05',
    code: 'LFX-FWXR-05',
    name: '凤舞祥瑞 · 足金吊坠',
    subtitle: '非遗金银细工 · 如意团花',
    category: '黄金',
    tag: 'AI顾问热荐',
    priceDisplay: '¥ 4,860',
    priceSortValue: 4860,
    priceNote: '专柜参考预估价（实际价格以当日门店金价及工费为准）',
    material: '足金（以门店实物资料为准）',
    craft: '非遗金银细工 · 浮雕透雕',
    spec: '规格以门店实物标签为准',
    chainOrSize: '约 45cm 细链适配',
    designMeaning:
      '外廓取意东方吉祥如意云框，内嵌展翅飞凤，寓意吉祥安康、顺遂圆满。小巧玲珑，既适宜通勤点缀，亦是传递心意的礼赠之选。',
    craftStory:
      '融合透雕与浮雕层次工艺，细腻勾勒凤羽与祥云肌理，佩戴贴肤舒适且不易勾挂衣物。',
    occasions: ['日常佩戴', '节日礼物', '长辈礼赠'],
    images: [
      BRAND_ASSETS.goldRoundPendant,
      BRAND_ASSETS.craftMacroPhoenix,
      BRAND_ASSETS.phoenixPendantHero,
    ],
    popularity: 96,
    isNew: true,
  },
  {
    id: 'lfx-xy-06',
    code: 'LFX-XYYH-06',
    name: '星耀永恒 · 铂金钻戒',
    subtitle: '精选天然美钻 · 经典六爪群镶',
    category: '钻石',
    tag: '婚嫁臻品',
    priceDisplay: '到店咨询价',
    priceSortValue: 26800,
    priceNote: '钻石价格因克拉、净度、色级与切工而异，请以门店实测资料为准',
    material: '铂金 / 18K白金与天然钻石（以实际证书为准）',
    craft: '经典六爪托举 · 微钉密镶',
    spec: '支持多分数段定制咨询',
    chainOrSize: '门店专属指圈测量定制',
    designMeaning:
      '以经典六爪稳固托举璀璨主钻，两侧戒臂密镶细钻如星河蜿蜒，象征坚定永恒的东方誓约与真挚守候。',
    craftStory:
      '严选优质切工钻石，搭配精密微镶工艺与抛光内弧戒壁，令光线从多角度折射绚丽火彩。',
    occasions: ['婚嫁珠宝', '求婚仪式', '周年纪念'],
    images: [
      BRAND_ASSETS.diamondRing,
      BRAND_ASSETS.craftSetting,
      BRAND_ASSETS.fashionClover,
    ],
    popularity: 94,
    isNew: true,
  },
  {
    id: 'lfx-cy-07',
    code: 'LFX-CYDF-07',
    name: '翠韵东方 · 翡翠平安镯',
    subtitle: '天然玉润 · 经典正圈',
    category: '翡翠',
    tag: '东方雅韵',
    priceDisplay: '到店咨询价',
    priceSortValue: 32000,
    priceNote: '天然翡翠一物一证一价，请预约门店实景品鉴',
    material: '天然翡翠（以实际鉴定资料为准）',
    craft: '传统手工抛光 · 经典正圈器型',
    spec: '天然孤品，以门店在售实物为准',
    chainOrSize: '常规圈口 54-60mm 门店试戴',
    designMeaning:
      '圆融饱满的平安镯造型，寄托圆满安宁、福慧双全的东方祝愿。清新翠色宛若春水凝脂，温润含蓄。',
    craftStory:
      '甄选质地细腻、水头清润的天然翡翠原料，经细致切磨与多道抛光工艺，呈现柔和莹润的玉质光泽。',
    occasions: ['长辈礼赠', '日常佩戴', '传家臻藏'],
    images: [
      BRAND_ASSETS.jadeBangle,
      BRAND_ASSETS.eventSalonBoutique,
    ],
    popularity: 91,
  },
  {
    id: 'lfx-ny-09',
    code: 'LFX-NYZZ-09',
    name: '南洋金珠 · 花影珍珠项链',
    subtitle: '18K金雕花 · 温润海水珍珠',
    category: '珍珠',
    tag: '优雅礼赠',
    priceDisplay: '¥ 9,600 起',
    priceSortValue: 9600,
    priceNote: '专柜参考起价（珍珠点位与成色以门店实物为准）',
    material: '18K金镶嵌海水珍珠与细钻（以门店资料为准）',
    craft: '东方花叶精雕 · 群珠团花镶嵌',
    spec: '规格以门店实物标签为准',
    chainOrSize: '约 45cm 18K金点珠链',
    designMeaning:
      '七颗饱满珍珠环绕盛开，宛如东方团花锦簇，寓意圆融和美、温婉自华，轻松驾驭职场与晚宴多重场景。',
    craftStory:
      '18K香槟金叶脉手工细腻雕琢，恰如其分地映衬珍珠柔和晕彩，细节处点缀微钻提亮华彩。',
    occasions: ['日常佩戴', '长辈礼赠', '节日礼物'],
    images: [
      BRAND_ASSETS.pearlNecklace,
      BRAND_ASSETS.craftSetting,
    ],
    popularity: 89,
    isNew: true,
  },
  {
    id: 'lfx-fy-10',
    code: 'LFX-FYHB-10',
    name: '绯云祥瑞 · 红宝石吊坠',
    subtitle: '18K金祥云围镶 · 炽热红宝',
    category: '彩宝',
    tag: '华彩臻选',
    priceDisplay: '到店咨询价',
    priceSortValue: 19800,
    priceNote: '彩色宝石因产地与成色差异一物一价，欢迎预约门店鉴赏',
    material: '18K黄金、红宝石与配钻（以实际鉴定资料为准）',
    craft: '微钉群镶 · 祥云侧壁镂雕',
    spec: '规格与检测资料以门店实物为准',
    chainOrSize: '配 18K 金细链约 45cm',
    designMeaning:
      '浓郁绯红宝石如晨曦映云，外圈璀璨群钻相伴，侧壁隐现祥云纹饰，象征鸿运当头与挚爱热情。',
    craftStory:
      '采用四爪精镶与密钉光环衬托主石火彩，吊坠扣头点缀卷草祥云细节，尽显东方高定风韵。',
    occasions: ['节日礼物', '重要华宴', '个性搭配'],
    images: [
      BRAND_ASSETS.rubyPendant,
      BRAND_ASSETS.craftSetting,
    ],
    popularity: 88,
  },
  {
    id: 'lfx-sy-11',
    code: 'LFX-SYXM-11',
    name: '四叶星芒 · 时尚钻石项链',
    subtitle: '18K白金 · 现代轻奢四叶美学',
    category: '时尚珠宝',
    tag: '摩登日常',
    priceDisplay: '¥ 5,980 起',
    priceSortValue: 5980,
    priceNote: '专柜参考起价（具体配置与价格以门店实物为准）',
    material: '18K白金与天然钻石（以实际商品资料为准）',
    craft: '水滴切工拼接 · 精致微镶',
    spec: '规格以门店实物标签为准',
    chainOrSize: '约 40-45cm 锁骨链',
    designMeaning:
      '以现代几何语言演绎幸运四叶草，四片花瓣汇聚星芒光泽，简约灵动，为都市女性日常造型增添清澈微光。',
    craftStory:
      '通过精准排布的水滴形刻面与外围细钻光环，放大整体视觉火彩，日常单戴或叠戴皆相宜。',
    occasions: ['日常佩戴', '个性搭配', '节日礼物'],
    images: [
      BRAND_ASSETS.fashionClover,
      BRAND_ASSETS.diamondRing,
    ],
    popularity: 93,
    isNew: true,
  },
  {
    id: 'lfx-jx-12',
    code: 'LFX-JXFH-12',
    name: '锦绣凤华 · 金艺传世冠饰',
    subtitle: '百年海派金银细工 · 典藏高定',
    category: '黄金',
    tag: '典藏高定',
    priceDisplay: '高级定制咨询',
    priceSortValue: 68000,
    priceNote: '非遗典藏工艺作品，支持旗舰门店一对一私享品鉴与定制咨询',
    material: '足金（高级定制规格以品牌确认方案为准）',
    craft: '国家级非遗金银细工 · 全手工花丝累丝',
    spec: '旗舰店典藏巡展 / 专属定制',
    chainOrSize: '专属礼盒典藏',
    designMeaning:
      '致敬老凤祥百年金艺传承，以繁复华美的凤凰花冠寄托东方家国气度与世代传承的家族荣耀。',
    craftStory:
      '凝聚资深工艺大师数月心血，集掐丝、填丝、垒丝、焊接与精细錾刻于一体，呈现流动的金色雕花画卷。',
    occasions: ['婚嫁珠宝', '典藏巡展'],
    images: [
      BRAND_ASSETS.goldCrown,
      BRAND_ASSETS.craftMasterInspect,
      BRAND_ASSETS.craftMasterHammer,
    ],
    popularity: 98,
  },
];
