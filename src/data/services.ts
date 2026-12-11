export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconKey: 'clean' | 'repair' | 'cert' | 'tradein' | 'track';
  ctaLabel: string;
  disclaimer: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  subtitle: string;
  iconKey: 'calendar' | 'inspect' | 'craft' | 'pickup';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'cleaning',
    title: '珠宝清洁与保养',
    subtitle: '超声清洗 · 抛光翻新',
    description:
      '针对日常佩戴产生的油脂与灰尘，提供专业超声波清洁、光泽护理及日常存放建议，让每一件心爱珠宝历久弥新。',
    iconKey: 'clean',
    ctaLabel: '预约清洁保养',
    disclaimer: '具体免费保养适用品类、次数及抛光翻新工费以门店现场政策为准。',
  },
  {
    id: 'repair',
    title: '维修咨询',
    subtitle: '精工复原 · 链扣修复',
    description:
      '涵盖项链焊接、搭扣更换、镶爪加固、手镯整形与指圈尺寸调整咨询，由专业技师评估后制定修复方案。',
    iconKey: 'repair',
    ctaLabel: '预约维修检测',
    disclaimer: '实际维修可行性、工艺周期及费用须经门店专业检测评估后确认。',
  },
  {
    id: 'authentication',
    title: '鉴定相关服务',
    subtitle: '正品验真 · 证书查询',
    description:
      '协助核验老凤祥品牌字印、商品标签及对应权威机构检测证书信息，提供安心透明的咨询引导服务。',
    iconKey: 'cert',
    ctaLabel: '咨询查验指引',
    disclaimer: '正式材质鉴定以具备国家认可资质的第三方权威检测机构出具报告为准。',
  },
  {
    id: 'trade-in',
    title: '以旧换新咨询',
    subtitle: '旧金估值 · 焕新升级',
    description:
      '支持携带旧饰到店咨询称重检测与换新选购方案，助您轻松焕新心仪款式，传承金艺价值。',
    iconKey: 'tradein',
    ctaLabel: '预约以旧换新',
    disclaimer: '以旧换新适用范围、当日折算标准及工费规则以各区域门店实际公示政策为准。',
  },
  {
    id: 'after-sales-query',
    title: '售后服务查询',
    subtitle: '维保进度 · 门店联保',
    description:
      '快速查看您的在线预约与售后服务单状态，了解全国重点门店售后接待网点与联系指引。',
    iconKey: 'track',
    ctaLabel: '查看我的服务单',
    disclaimer: '跨店联保服务范围及具体项目以老凤祥品牌最新官方服务章程为准。',
  },
];

export const SERVICE_PROCESS_STEPS: ServiceStep[] = [
  {
    step: '01',
    title: '预约到店 / 咨询',
    subtitle: '线上预约，顺畅接待流程',
    iconKey: 'calendar',
  },
  {
    step: '02',
    title: '专业评估 / 检测',
    subtitle: '专业检查，核验工艺状态',
    iconKey: 'inspect',
  },
  {
    step: '03',
    title: '匠心维保 / 加工',
    subtitle: '精细呵护，匠心工艺处理',
    iconKey: 'craft',
  },
  {
    step: '04',
    title: '离店验收 / 取件',
    subtitle: '当面核验，安心取件佩带',
    iconKey: 'pickup',
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '黄金饰品可以申请免费清洗保养吗？',
    answer:
      '您可携带老凤祥饰品前往线下门店咨询基础清洁与外观检查服务。不同品类（如古法足金、花丝镶嵌、珍珠及有机宝石）的适用清洁方式存在差异，具体免费保养范围与收费项目请以当地门店正式公示标准为准。',
  },
  {
    id: 'faq-2',
    question: '维保服务的周期通常是多久？',
    answer:
      '基础清洁与常规检查通常可在门店现场咨询处理；涉及焊接、改圈、补石或非遗花丝精修等复杂工艺的维保项目，需经技师评估并可能寄送专业工坊处理，具体周期以门店受理回执为准。',
  },
  {
    id: 'faq-3',
    question: '办理以旧换新需要携带哪些资料？',
    answer:
      '建议携带待换新饰品、原购买票据及商品质量保证单（如有），同时携带本人有效身份证件前往支持换新业务的门店咨询办理。具体折抵细则请以当日门店公示为准。',
  },
  {
    id: 'faq-4',
    question: '异地购买的老凤祥珠宝可以在本地门店咨询保养吗？',
    answer:
      '您可通过本网站「门店查询」查找附近老凤祥门店并提前致电或线上预约，顾问将根据您的商品品类与需求为您指引适用的联保或检测服务。',
  },
];
