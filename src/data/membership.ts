import { BRAND_ASSETS } from './assets';

export interface MemberPrivilege {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  iconKey: 'concierge' | 'birthday' | 'care' | 'salon';
  configurableNote: string;
}

export interface MemberEvent {
  id: string;
  title: string;
  subtitle: string;
  statusText: string;
  timePlaceholder: string;
  location: string;
  image: string;
  description: string;
}

export const DEMO_MEMBER_PROFILE = {
  isDemoAccount: true,
  displayName: '陈雅颂',
  salutation: '女士',
  tierName: '凤祥金御会员',
  memberCodePlaceholder: 'NO. 1848 8896 2304（演示编号）',
  memberCodeShort: 'NO. 1848 8896 2304',
  points: 28650,
  nextTierGap: 1350,
  avatar: BRAND_ASSETS.memberAvatar,
  tierNotice: '当前展示为会员中心演示账号数据，正式会籍等级、积分与权益规则以老凤祥会员章程及后台配置为准。',
};

export const MEMBER_PRIVILEGES: MemberPrivilege[] = [
  {
    id: 'private-concierge',
    title: '专属私享服务',
    subtitle: '1对1珠宝顾问',
    detail: '预约门店尊享一对一专业珠宝顾问接待、私享品鉴空间与礼赠搭配建议（具体门店配置以预约确认为准）。',
    iconKey: 'concierge',
    configurableNote: '后台可配置权益项',
  },
  {
    id: 'birthday-gift',
    title: '生日专享礼遇',
    subtitle: '特惠券与生日礼',
    detail: '会员生日当月可查看专属礼遇活动与品牌心意通知，具体礼券面额及适用条件以当期官方会员规则为准。',
    iconKey: 'birthday',
    configurableNote: '后台可配置权益项',
  },
  {
    id: 'jewelry-care',
    title: '终身珠宝保养',
    subtitle: '清洁养护预约',
    detail: '通过会员中心一键预约门店清洁养护与外观检查通道，具体免费项目与适用范围以品牌官方政策为准。',
    iconKey: 'care',
    configurableNote: '后台可配置权益项',
  },
  {
    id: 'offline-salon',
    title: '线下沙龙邀请',
    subtitle: '新品品鉴会特邀',
    detail: '优先获取老凤祥非遗金艺巡展、新品私享鉴赏会及东方美学沙龙报名席位。',
    iconKey: 'salon',
    configurableNote: '后台可配置权益项',
  },
];

export const MEMBER_EVENTS: MemberEvent[] = [
  {
    id: 'event-1848-salon',
    title: '【会员私享】1848私享鉴赏会',
    subtitle: '2026秋冬臻品金艺巡展预约中',
    statusText: '预约中 · 限时特邀',
    timePlaceholder: '活动档期：待品牌正式排期公布（可提前登记意向）',
    location: '上海 · 老凤祥银楼南京东路旗舰店VIP品鉴厅',
    image: BRAND_ASSETS.eventSalonBoutique,
    description:
      '近距离品鉴老凤祥非遗金银细工典藏作品与当季新品，特邀品牌美学顾问分享东方珠宝收藏与新中式穿搭灵感。',
  },
  {
    id: 'event-filigree-workshop',
    title: '【非遗雅集】海派金银细工工艺沙龙',
    subtitle: '探访百年金艺匠心 · 会员尊享体验席位',
    statusText: '意向登记中',
    timePlaceholder: '活动档期：周末专场（以短信确认通知为准）',
    location: '上海 · 豫园文化名店雅集空间',
    image: BRAND_ASSETS.craftMasterInspect,
    description:
      '聆听金银细工历史脉络，观摩花丝编织与古法錾刻技艺演示，感受百年东方手作温度。',
  },
];
