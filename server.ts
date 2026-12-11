import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATALOG_SUMMARY = [
  { id: 'lfx-fwdf-08', name: '凤舞东方·黄金吊坠', category: '黄金', priceHint: '专柜预估价 ¥12,800', scene: ['婚嫁珠宝', '节日礼物', '重要场合'], desc: '足金999，非遗花丝镶嵌与古法錾刻，以金凤展翅为形寓意祥瑞高飞。' },
  { id: 'lfx-fy-01', name: '凤羽足金项链', category: '黄金', priceHint: '¥6,880 起', scene: ['日常佩戴', '个性搭配'], desc: '足金999传统花丝工艺，轻盈羽翼造型，优雅衬托锁骨线条。' },
  { id: 'lfx-xy-02', name: '祥云如意足金手镯', category: '黄金', priceHint: '¥18,200 起', scene: ['长辈礼赠', '婚嫁珠宝', '节日礼物'], desc: '足金999古法錾刻工艺，细腻浮雕祥云如意纹，典雅温润寓意安康长乐。' },
  { id: 'lfx-hs-03', name: '花丝金凤戒指', category: '黄金', priceHint: '¥3,260 起', scene: ['日常佩戴', '个性搭配', '节日礼物'], desc: '足金999镂空花丝编织，灵动轻盈，新中式日常点睛之作。' },
  { id: 'lfx-ll-04', name: '玲珑金枝足金耳饰', category: '黄金', priceHint: '¥4,580 起', scene: ['日常佩戴', '个性搭配', '婚嫁珠宝'], desc: '足金999东方玲珑花卉点缀温润珍珠，摇曳生姿衬托温婉气质。' },
  { id: 'lfx-fwxr-05', name: '凤舞祥瑞·足金吊坠', category: '黄金', priceHint: '专柜预估价 ¥4,860', scene: ['日常佩戴', '节日礼物', '长辈礼赠'], desc: '采用非遗金银细工工艺，团花如意廓形，小巧玲珑适宜通勤与礼赠。' },
  { id: 'lfx-xy-06', name: '星耀永恒·铂金钻戒', category: '钻石', priceHint: '到店咨询价', scene: ['婚嫁珠宝', '节日礼物'], desc: '典雅六爪托举主钻与群镶微钉工艺，绽放纯净璀璨火彩。' },
  { id: 'lfx-cy-07', name: '翠韵东方·翡翠平安镯', category: '翡翠', priceHint: '到店咨询价', scene: ['长辈礼赠', '日常佩戴'], desc: '温润通透的东方翡翠正圈手镯，水润清雅，承载平安顺遂之祝愿。' },
  { id: 'lfx-ny-09', name: '南洋金珠·花影珍珠项链', category: '珍珠', priceHint: '专柜预估价 ¥9,600', scene: ['日常佩戴', '节日礼物', '长辈礼赠'], desc: '18K香槟金雕花镶嵌温润海珠，光泽柔和，适配通勤与轻奢礼服。' },
  { id: 'lfx-fy-10', name: '绯云祥瑞·红宝石吊坠', category: '彩宝', priceHint: '到店咨询价', scene: ['节日礼物', '个性搭配', '婚嫁珠宝'], desc: '浓郁鸽血红宝石配以祥云金边与微镶群钻，热烈华贵尽显东方韵致。' },
  { id: 'lfx-sy-11', name: '四叶星芒·时尚钻石项链', category: '时尚珠宝', priceHint: '专柜预估价 ¥5,980', scene: ['日常佩戴', '个性搭配', '节日礼物'], desc: '18K白金现代四叶草几何美学，灵动百搭，轻松融入摩登日常。' },
  { id: 'lfx-jx-12', name: '锦绣凤华·金艺传世冠饰', category: '黄金', priceHint: '高级定制咨询', scene: ['婚嫁珠宝'], desc: '致敬百年海派金银细工的典藏级凤冠造型作品，展现非遗花丝巅峰之美。' },
];

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildLocalDemoResponse(message: string, scenario?: string, hasImage?: boolean, productContext?: string) {
  const text = `${scenario || ''} ${message || ''} ${productContext || ''}`;
  let recommendedIds = ['lfx-fwxr-05', 'lfx-fy-01'];
  let reply = '';
  let stylingTips = [
    '新中式真丝、浅米白或香槟色系服饰与足金温润光泽最为相得益彰',
    '领口留白较多时，建议优先选择45cm锁骨链比例以拉长颈部线条',
  ];

  if (hasImage) {
    recommendedIds = ['lfx-fwdf-08', 'lfx-ll-04', 'lfx-ny-09'];
    reply =
      '已为您完成穿搭风格视觉预判（本地演示模式）：您的整体造型兼具优雅气质与柔和轮廓，建议采用「颈间主视觉 + 耳畔轻盈呼应」的东方叠戴思路。推荐搭配《凤舞东方·黄金吊坠》或《南洋金珠·花影珍珠项链》点亮领口焦点，再以《玲珑金枝足金耳饰》增添灵动摇曳感。如需实际试戴体验，欢迎预约附近老凤祥门店由专业顾问为您提供一对一搭配。';
    stylingTips = [
      '浅色系与素雅剪裁建议搭配镂空花丝金饰，突出金属立体层次',
      '耳饰与项链保持同色系金属基调，视觉更显高级克制',
      '重要场合可叠戴一枚细腻古法手镯，呼应整体东方气韵',
    ];
  } else if (text.includes('长辈') || text.includes('妈妈') || text.includes('母亲') || text.includes('手镯') || text.includes('翡翠')) {
    recommendedIds = ['lfx-xy-02', 'lfx-cy-07', 'lfx-ny-09'];
    reply =
      '礼赠长辈重在「温润大气、寓意安康」。为您精选三款广受好评的经典臻品：《祥云如意足金手镯》采用古法錾刻工艺，质感厚重雅致且日常佩戴舒适；《翠韵东方·翡翠平安镯》清润含蓄，极具东方传家底蕴；若长辈偏爱轻盈优雅，也可考虑《南洋金珠·花影珍珠项链》。建议根据长辈手腕尺寸预约门店协助试戴挑选。';
    stylingTips = [
      '赠送手镯前可先确认长辈常戴圈口尺寸，门店亦支持专业尺寸测量',
      '古法磨砂足金耐看且不易显划痕，非常适合长辈长期日常佩戴',
    ];
  } else if (text.includes('婚嫁') || text.includes('结婚') || text.includes('求婚') || text.includes('钻戒') || text.includes('三金')) {
    recommendedIds = ['lfx-fwdf-08', 'lfx-xy-06', 'lfx-xy-02'];
    reply =
      '百年老凤祥深耕东方婚嫁礼俗，为您推荐「金玉良缘 · 璀璨加冕」组合：中式秀禾或龙凤褂礼服可搭配《凤舞东方·黄金吊坠》与《祥云如意足金手镯》，金凤展翅寓意龙凤呈祥、福运绵长；西式主纱仪式则推荐《星耀永恒·铂金钻戒》，纯净火彩定格永恒承诺。';
    stylingTips = [
      '中式敬茶服推荐足金花丝套系，与刺绣金线自然呼应',
      '西式婚纱建议搭配铂金钻石或珍珠款式，保持整体通透圣洁感',
    ];
  } else if (text.includes('节日') || text.includes('礼物') || text.includes('纪念日') || text.includes('红宝石') || text.includes('女友')) {
    recommendedIds = ['lfx-fwxr-05', 'lfx-fy-10', 'lfx-sy-11'];
    reply =
      '节日礼赠讲究「心意独特、一眼心动」。若希望兼具东方吉祥寓意与日常实用性，首推《凤舞祥瑞·足金吊坠》，非遗金银细工雕琢，小巧精致不挑穿搭；若偏爱热烈夺目的仪式感，推荐《绯云祥瑞·红宝石吊坠》；喜欢摩登简约风格，则推荐《四叶星芒·时尚钻石项链》。';
    stylingTips = [
      '老凤祥门店提供专属礼盒包装与心意贺卡预约服务',
      '如果不确定对方戒指指圈，优先选择吊坠项链或耳饰更稳妥',
    ];
  } else if (text.includes('个性') || text.includes('时尚') || text.includes('叠戴') || text.includes('戒指')) {
    recommendedIds = ['lfx-hs-03', 'lfx-sy-11', 'lfx-fy-01'];
    reply =
      '探索新中式摩登叠戴美学，建议打破单一材质边界：《花丝金凤戒指》以镂空工艺减轻黄金视觉重量，单戴精致、叠戴更显层次；搭配《凤羽足金项链》或《四叶星芒·时尚钻石项链》，在日常通勤衬衫、针织衫与礼服之间自如切换。';
    stylingTips = [
      '尝试「细链吊坠 + 极简素圈戒」的轻盈比例，突出东方松弛感',
      '新中式穿搭可选用花丝元素作为视觉锚点，避免全身堆砌过多重点',
    ];
  } else if (productContext) {
    recommendedIds = ['lfx-ll-04', 'lfx-hs-03', 'lfx-xy-02'];
    reply = `关于您关注的「${productContext}」，这件作品极富东方典雅气韵。日常通勤建议搭配米白、燕麦或浅驼色真丝衬衫及羊绒针织，凸显金属温润光泽；参加晚宴或新中式礼服场合，可与《玲珑金枝足金耳饰》和《花丝金凤戒指》成套呼应，打造浑然天成的华贵层次。`;
    stylingTips = [
      '同系列足金耳饰与戒指呼应佩戴，整体造型更具仪式感',
      '搭配低领或立领盘扣服饰时，吊坠垂坠于锁骨下方2-3cm处最为优雅',
    ];
  } else {
    recommendedIds = ['lfx-fwxr-05', 'lfx-fy-01', 'lfx-ll-04'];
    reply =
      '您好！我是老凤祥AI珠宝顾问。针对优雅日常佩戴，为您臻选《凤舞祥瑞·足金吊坠》与《凤羽足金项链》，两者均融合传统金银细工与现代轻盈比例，无论是职场通勤还是周末聚会都能恰到好处地提亮气色。您可以告诉我佩戴对象、预算区间或穿着风格，我为您进一步精准推荐。';
  }

  return {
    mode: 'demo' as const,
    notice: '当前处于本地演示模式（未配置服务端 GEMINI_API_KEY），以下为老凤祥AI顾问智能推演示例。',
    reply,
    recommendedIds,
    stylingTips,
  };
}

function buildLocalServiceReply(message: string) {
  const q = message || '';
  if (q.includes('清洗') || q.includes('保养')) {
    return '关于珠宝清洁与保养：您可预约就近老凤祥门店咨询专业超声波清洗、外观检查与保养服务。日常佩戴建议避免接触香水、化妆品及含氯清洁剂，单独置于柔软首饰盒中存放。（具体免费保养适用范围及政策以门店现场公示为准）';
  }
  if (q.includes('维修') || q.includes('断裂') || q.includes('翻新') || q.includes('改圈')) {
    return '关于珠宝维修咨询：老凤祥支持链扣修复、爪镶加固、改指圈及表面翻新等工艺咨询。基础维护视门店工艺条件处理，复杂非遗花丝或镶嵌类作品需经技师专业评估后确认周期与工费，您可直接点击下方「预约到店服务」安排专业检测。';
  }
  if (q.includes('换新') || q.includes('以旧换新') || q.includes('回收')) {
    return '关于以旧换新咨询：您可携带原有金饰及相关购买凭证前往指定老凤祥门店进行现场称重、成色检测与换新方案评估。因每日金价、品牌工艺及各区域门店细则存在差异，具体折算标准与工费请以当日门店实际政策为准。';
  }
  if (q.includes('鉴定') || q.includes('证书') || q.includes('真伪')) {
    return '关于鉴定与证书查询：老凤祥正规渠道售出商品均配备对应质检标签或权威检测机构证书（如国检NGTC等，具体视商品品类而定）。您可预约门店协助核验商品印记及证书信息，保障安心选购。';
  }
  return '您好，我是老凤祥24小时尊享售后AI智能客服。我可以为您解答珠宝清洗保养、维修咨询、以旧换新、证书查验及门店预约等相关问题。如需专属顾问一对一跟进，也欢迎随时提交「预约到店服务」。注：具体售后政策、免费项目及工期以门店正式公布为准。';
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, aiConfigured: Boolean(getGeminiClient()) });
  });

  // AI Jewelry Stylist & Multimodal Outfit Matching endpoint
  app.post('/api/ai/stylist', async (req, res) => {
    try {
      const {
        message = '',
        scenario = '',
        history = [],
        productContext = '',
        imageBase64,
        imageMimeType,
      } = req.body ?? {};

      const trimmedMessage = String(message).trim().slice(0, 1000);
      const safeScenario = String(scenario).trim().slice(0, 60);
      const safeProductContext = String(productContext).trim().slice(0, 200);

      if (!trimmedMessage && !safeScenario && !imageBase64) {
        return res.status(400).json({ error: '请输入咨询问题、选择场景或上传穿搭照片。' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json(
          buildLocalDemoResponse(trimmedMessage, safeScenario, Boolean(imageBase64), safeProductContext)
        );
      }

      const catalogJson = JSON.stringify(CATALOG_SUMMARY);
      const systemInstruction = `你是百年东方珠宝品牌「老凤祥（LAO FENG XIANG，始于1848）」官方AI智能珠宝顾问。
你的语气：优雅、温润、专业、克制，融合百年东方美学底蕴与现代珠宝穿搭专业度，使用简体中文回答。
重要原则：
1. 必须仅从以下老凤祥商品目录中挑选最契合的 1 至 3 款商品ID作为 recommendedIds：${catalogJson}
2. 严禁虚构不存在的商品、真实当日金价、克重或未经证实的官方质保承诺；提及价格时请注明“以门店当日金价及工费为准”。
3. 如果用户上传了穿搭照片，请基于照片中的服装风格、色系、领口与气质给出专业珠宝搭配建议，同时明确说明这是AI视觉搭配建议，而非真实试戴效果。
4. 回复精炼清晰（120-220字为宜），并给出 2-3 条实用佩戴或搭配建议（stylingTips）。`;

      const historyText = Array.isArray(history)
        ? history
            .slice(-6)
            .map((h: { role?: string; content?: string }) =>
              `${h.role === 'user' ? '顾客' : 'AI顾问'}：${String(h.content || '').slice(0, 300)}`
            )
            .join('\n')
        : '';

      const promptParts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];

      if (imageBase64 && typeof imageBase64 === 'string') {
        const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
        const mimeType =
          typeof imageMimeType === 'string' && imageMimeType.startsWith('image/')
            ? imageMimeType
            : 'image/jpeg';
        promptParts.push({
          inlineData: {
            mimeType,
            data: cleanBase64,
          },
        });
      }

      promptParts.push({
        text: [
          historyText ? `近期对话记录：\n${historyText}` : '',
          safeScenario ? `用户选择的佩戴/礼赠场景：${safeScenario}` : '',
          safeProductContext ? `用户正在查看的商品：${safeProductContext}` : '',
          trimmedMessage
            ? `用户当前提问：${trimmedMessage}`
            : imageBase64
            ? '请根据我上传的穿搭照片，分析服装风格与色调，为我推荐最适合的老凤祥珠宝搭配方案。'
            : `请围绕「${safeScenario}」场景，为我推荐适合的老凤祥珠宝。`,
        ]
          .filter(Boolean)
          .join('\n\n'),
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts: promptParts },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: '优雅专业的中文顾问回复内容',
              },
              recommendedIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '从商品目录中选出的1至3个商品ID',
              },
              stylingTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2至3条精炼的搭配或选购建议',
              },
            },
            required: ['reply', 'recommendedIds', 'stylingTips'],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      const validIds = new Set(CATALOG_SUMMARY.map((c) => c.id));
      const filteredIds = Array.isArray(parsed.recommendedIds)
        ? parsed.recommendedIds.filter((id: string) => validIds.has(id)).slice(0, 3)
        : ['lfx-fwxr-05'];

      return res.json({
        mode: 'live',
        reply: parsed.reply || '感谢您的咨询，以下为您精选的老凤祥珠宝作品。',
        recommendedIds: filteredIds.length > 0 ? filteredIds : ['lfx-fwxr-05'],
        stylingTips: Array.isArray(parsed.stylingTips) ? parsed.stylingTips.slice(0, 3) : [],
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'AI服务暂时繁忙，请稍后再试';
      console.error('[AI Stylist Error]', errorMsg);
      return res.status(502).json({
        error: 'AI 珠宝顾问连接暂时受限，请稍后重试或切换至演示示例。',
        detail: errorMsg,
      });
    }
  });

  // AI After-Sales Customer Service endpoint
  app.post('/api/ai/service-chat', async (req, res) => {
    try {
      const { message = '', topic = '' } = req.body ?? {};
      const query = String(message || topic).trim().slice(0, 600);
      if (!query) {
        return res.status(400).json({ error: '请输入需要咨询的售后问题。' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          mode: 'demo',
          notice: '当前处于本地演示模式（未配置 API Key），具体售后细则请以老凤祥门店正式公示为准。',
          reply: buildLocalServiceReply(query),
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `用户售后咨询主题：${topic || '综合服务'}\n用户提问：${query}`,
        config: {
          systemInstruction: `你是「老凤祥」官方尊享售后服务AI客服，使用简体中文、礼貌周到地回答珠宝清洁保养、维修咨询、鉴定与证书查询、以旧换新咨询和门店预约流程。
严格要求：不得承诺未经核实的免费服务范围、具体折价金额或固定维修天数；必须在回答结尾简短提醒“具体服务细则及费用标准请以老凤祥当地门店现场确认结果为准”。回答控制在150字以内。`,
        },
      });

      return res.json({
        mode: 'live',
        reply: response.text?.trim() || buildLocalServiceReply(query),
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : '服务请求异常';
      console.error('[AI Service Chat Error]', errorMsg);
      return res.status(502).json({
        error: '在线智能客服暂时繁忙，您可直接预约附近老凤祥门店或致电服务热线。',
        detail: errorMsg,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Lao Feng Xiang server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
