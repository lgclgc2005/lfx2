import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  Upload,
  Sparkles,
  ChevronRight,
  X,
  Loader2,
  Info,
  Calendar,
  MessageCircle,
  CheckCircle2,
  ImagePlus,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { askAIStylist, StylistApiResponse } from '../services/aiService';
import { getProductsByIds } from '../services/productService';

const STYLE_PREFERENCES = [
  '新中式雅致',
  '都市通勤简约',
  '重要华宴礼服',
  '温润日常叠戴',
  '婚嫁喜庆穿搭',
];

const NECKLINE_HINTS = [
  '立领 / 盘扣旗袍',
  'V领 / 衬衫领',
  '圆领 / 针织衫',
  '露肩 / 晚礼服',
];

export const AIMatching: React.FC = () => {
  const navigate = useNavigate();
  const { openBookingModal, showToast } = useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [fileName, setFileName] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>(STYLE_PREFERENCES[0]);
  const [selectedNeckline, setSelectedNeckline] = useState<string>('');
  const [extraNote, setExtraNote] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<StylistApiResponse | null>(null);

  const handleFileSelect = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('请选择图片格式文件（JPG / PNG / WebP）');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      showToast('图片大小建议不超过 6MB');
      return;
    }
    setFileName(file.name);
    setMimeType(file.type);
    setErrorMsg(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleAnalyze = async () => {
    if (!previewUrl || loading) {
      if (!previewUrl) fileInputRef.current?.click();
      return;
    }
    setLoading(true);
    setErrorMsg(null);

    const promptParts = [
      '请根据我上传的穿搭照片，从色彩基调、服装轮廓与气质出发，推荐适合的老凤祥珠宝搭配方案。',
      `期望风格偏向：${selectedStyle}`,
      selectedNeckline ? `服装领型特点：${selectedNeckline}` : '',
      extraNote.trim() ? `补充说明：${extraNote.trim()}` : '',
    ].filter(Boolean);

    try {
      const res = await askAIStylist({
        message: promptParts.join('；'),
        scenario: selectedStyle,
        imageBase64: previewUrl,
        imageMimeType: mimeType,
      });
      setResult(res);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'AI视觉分析暂时繁忙，请稍后重试。');
    } finally {
      setLoading(false);
    }
  };

  const recommendedProducts = result ? getProductsByIds(result.recommendedIds) : [];

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#282622]">
      <Header showBack inlineTitle="AI穿搭搭配" rightMode="ai" onActionClick={() => navigate('/ai-stylist')} />

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-5 lg:pt-8 space-y-6">
        {/* Page Heading */}
        <section className="text-center space-y-1.5 max-w-2xl mx-auto">
          <p className="text-[12px] tracking-[0.18em] text-[#B18A42]">
            AI 视觉美学搭配 · 专属定制建议
          </p>
          <h1 className="font-serif-brand text-[26px] sm:text-[32px] lg:text-[38px] font-semibold text-[#282622]">
            上传穿搭照片，获取珠宝搭配建议
          </h1>
          <p className="text-[13.5px] sm:text-[15px] text-[#73552D]">
            结合服装色调、领口剪裁与东方珠宝美学，为您量身推演老凤祥佩戴方案
          </p>
        </section>

        {/* Dual-Column Workspace on Desktop / Clean Vertical Flow on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* LEFT: Photo Upload & Style Preferences */}
          <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E8D5A8]/80 p-5 sm:p-6 silk-card-shadow space-y-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleInputChange}
              className="hidden"
            />

            {/* Upload Dropzone / Preview */}
            {previewUrl ? (
              <div className="relative rounded-2xl overflow-hidden border border-[#C7A45B]/70 bg-[#F5F0E5]">
                <img
                  src={previewUrl}
                  alt="已上传穿搭照片预览"
                  className="w-full max-h-[380px] object-contain mx-auto bg-[#F5F0E5]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewUrl(null);
                    setResult(null);
                    setErrorMsg(null);
                  }}
                  aria-label="移除已上传照片"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#282622]/65 text-[#FAF7EF] flex items-center justify-center hover:bg-[#282622]/85 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="px-4 py-2.5 bg-[#FAF7EF]/95 border-t border-[#E8D5A8]/60 flex items-center justify-between gap-2 text-[12px]">
                  <span className="text-[#73552D] truncate">已选择：{fileName}</span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[#B18A42] font-medium whitespace-nowrap hover:underline cursor-pointer"
                  >
                    重新选择照片
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-2xl border-2 border-dashed border-[#C7A45B]/75 bg-gradient-to-b from-[#FAF6EC] to-[#F5EFE0] hover:border-[#B18A42] py-12 px-5 flex flex-col items-center justify-center text-center transition-colors cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-white border border-[#E8D5A8] flex items-center justify-center text-[#B18A42] shadow-xs mb-3">
                  <ImagePlus className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <p className="font-serif-brand text-[17px] font-semibold text-[#282622]">
                  点击上传穿搭照片或拍照选择
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#73552D] max-w-xs">
                  建议上传光线清晰的上半身或全身穿搭照，支持 JPG、PNG、WebP（6MB 以内）
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full gold-button-gradient text-[#FAF7EF] text-[13px] font-medium">
                  <Camera className="w-4 h-4" />
                  选择本地照片
                </span>
              </button>
            )}

            {/* Style Preference Selector */}
            <div className="space-y-2.5">
              <p className="text-[13px] font-medium text-[#73552D]">期望搭配风格</p>
              <div className="flex flex-wrap gap-2">
                {STYLE_PREFERENCES.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setSelectedStyle(style)}
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] transition-colors cursor-pointer ${
                      selectedStyle === style
                        ? 'bg-[#B18A42] text-[#FAF7EF] font-medium'
                        : 'bg-[#FAF7EF] border border-[#E8D5A8] text-[#73552D] hover:border-[#B18A42]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Neckline Selector */}
            <div className="space-y-2.5">
              <p className="text-[13px] font-medium text-[#73552D]">领口类型（选填，辅助比例判断）</p>
              <div className="flex flex-wrap gap-2">
                {NECKLINE_HINTS.map((neck) => {
                  const active = selectedNeckline === neck;
                  return (
                    <button
                      key={neck}
                      type="button"
                      onClick={() => setSelectedNeckline(active ? '' : neck)}
                      className={`px-3 py-1.5 rounded-full text-[12px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#73552D] text-[#FAF7EF]'
                          : 'bg-[#F5F0E5] text-[#73552D] hover:bg-[#E8D5A8]/65'
                      }`}
                    >
                      {neck}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Extra Notes */}
            <div>
              <label className="block text-[13px] font-medium text-[#73552D] mb-1.5">
                佩戴场景或预算备注（选填）
              </label>
              <input
                type="text"
                value={extraNote}
                onChange={(e) => setExtraNote(e.target.value)}
                placeholder="例如：参加好友婚礼、偏好黄金花丝或珍珠元素..."
                className="w-full h-11 px-4 rounded-xl bg-[#FAF7EF] border border-[#E8D5A8] text-[13.5px] focus:outline-none focus:border-[#B18A42]"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-[12.5px] text-red-800">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleAnalyze}
              className="w-full py-3.5 rounded-full gold-button-gradient text-[#FAF7EF] text-[14.5px] font-medium shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  AI 正在分析穿搭风格与配色...
                </>
              ) : previewUrl ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  开始 AI 穿搭搭配分析
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  先上传穿搭照片
                </>
              )}
            </button>

            <p className="text-[11.5px] text-[#8C877D] flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#B18A42] shrink-0 mt-0.5" />
              <span>
                说明：本功能提供照片本地预览与 AI 视觉风格搭配建议演示，并非真实 AR 虚拟试戴成像；欢迎预约门店尊享真品实戴体验。
              </span>
            </p>
          </section>

          {/* RIGHT: Analysis Report & Recommended Jewelry */}
          <section className="lg:col-span-6 space-y-4">
            {result ? (
              <>
                <div className="bg-white rounded-2xl border border-[#C7A45B]/80 p-5 sm:p-6 silk-card-shadow space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#B18A42]" />
                      <h2 className="font-serif-brand text-[19px] font-semibold text-[#282622]">
                        专属东方珠宝搭配报告
                      </h2>
                    </div>
                    <span className="text-[11.5px] text-[#B18A42]">
                      {result.mode === 'live' ? 'AI 视觉分析' : '本地演示模式'}
                    </span>
                  </div>

                  <p className="text-[14px] leading-relaxed text-[#282622] whitespace-pre-line">
                    {result.reply}
                  </p>

                  {result.stylingTips && result.stylingTips.length > 0 && (
                    <div className="rounded-xl bg-[#FAF7EF] border border-[#E8D5A8]/65 p-4 space-y-2">
                      <p className="text-[13px] font-semibold text-[#73552D]">搭配要点</p>
                      <ul className="space-y-1.5 text-[13px] text-[#4E463C]">
                        {result.stylingTips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C7A45B] shrink-0" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.notice && (
                    <p className="text-[11.5px] text-[#8C877D] pt-1 border-t border-[#F5F0E5]">
                      {result.notice}
                    </p>
                  )}
                </div>

                {/* Recommended Matching Jewelry Cards */}
                <div className="bg-white rounded-2xl border border-[#E8D5A8]/75 p-5 silk-card-shadow space-y-4">
                  <h3 className="font-serif-brand text-[18px] font-semibold text-[#282622] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#C7A45B]" />
                    契合您本次穿搭的臻选珠宝
                  </h3>

                  <div className="space-y-4 divide-y divide-[#F5F0E5]">
                    {recommendedProducts.map((item, idx) => (
                      <div key={item.id} className={idx > 0 ? 'pt-4' : ''}>
                        <div className="flex items-start gap-3.5">
                          <Link
                            to={`/product/${item.id}`}
                            className="w-24 h-24 rounded-xl overflow-hidden bg-[#F5F0E5] border border-[#E8D5A8]/60 shrink-0"
                          >
                            <SmartImage
                              src={item.images[0]}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/product/${item.id}`}
                              className="font-serif-brand text-[16px] font-semibold text-[#282622] hover:text-[#B18A42]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-[12.5px] text-[#73552D] line-clamp-2">
                              {item.designMeaning}
                            </p>
                            <p className="mt-1.5 text-[14.5px] font-semibold text-[#73552D] tabular-nums">
                              {item.priceDisplay}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-end gap-2">
                          <Link
                            to={`/product/${item.id}`}
                            className="inline-flex items-center gap-0.5 px-3.5 py-1.5 rounded-full border border-[#C7A45B] bg-white text-[12.5px] text-[#73552D]"
                          >
                            查看商品
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              openBookingModal({
                                type: '门店品鉴预约',
                                targetName: item.name,
                              })
                            }
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full gold-button-gradient text-[12.5px] font-medium text-[#FAF7EF] cursor-pointer"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            预约门店试戴
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white/85 rounded-2xl border border-[#E8D5A8]/70 p-6 sm:p-8 silk-card-shadow space-y-5">
                <div className="flex items-center gap-2 text-[#B18A42]">
                  <Sparkles className="w-5 h-5" />
                  <h2 className="font-serif-brand text-[19px] font-semibold text-[#282622]">
                    AI 穿搭测评如何为您服务
                  </h2>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      step: '01',
                      title: '识别服饰色彩与风格基调',
                      desc: '分析您的服装色系、面料质感与整体风格，判断足金、铂金钻石、翡翠或珍珠的契合度。',
                    },
                    {
                      step: '02',
                      title: '结合领口比例匹配佩戴重心',
                      desc: '根据立领、V领或日常圆领给出项链长度、耳饰长度与手腕叠戴比例建议。',
                    },
                    {
                      step: '03',
                      title: '一键直达老凤祥臻选款式',
                      desc: '自动匹配最契合的 2–3 件老凤祥珠宝作品，支持直达商品详情或预约门店真品试戴。',
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3.5">
                      <span className="font-display text-[20px] font-semibold text-[#C7A45B] leading-none mt-0.5 tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-[#282622]">{item.title}</p>
                        <p className="text-[13px] text-[#73552D] mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#F5F0E5] flex items-center justify-between gap-3">
                  <p className="text-[12.5px] text-[#8C877D]">想先通过文字向 AI 珠宝顾问咨询？</p>
                  <Link
                    to="/ai-stylist"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#B18A42] hover:text-[#73552D] whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    返回 AI 对话顾问
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
