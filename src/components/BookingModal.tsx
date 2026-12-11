import React, { useEffect, useState } from 'react';
import { X, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { useApp, AppointmentRecord } from '../context/AppContext';
import { STORES } from '../data/stores';

const BOOKING_TYPES: AppointmentRecord['type'][] = [
  '门店品鉴预约',
  '珠宝清洁保养',
  '维修评估咨询',
  '以旧换新咨询',
  '会员私享活动',
];

const TIME_SLOTS = ['10:30 - 12:00', '14:00 - 15:30', '16:00 - 17:30', '18:30 - 20:00'];

export const BookingModal: React.FC = () => {
  const { bookingModal, closeBookingModal, addAppointment } = useApp();

  const [type, setType] = useState<AppointmentRecord['type']>('门店品鉴预约');
  const [storeName, setStoreName] = useState(STORES[0].name);
  const [targetName, setTargetName] = useState('');
  const [date, setDate] = useState('2026-12-20');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (bookingModal) {
      setType(bookingModal.type || '门店品鉴预约');
      setStoreName(bookingModal.storeName || STORES[0].name);
      setTargetName(bookingModal.targetName || '');
      setSubmitted(false);
      setError('');
    }
  }, [bookingModal]);

  if (!bookingModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError('请填写您的称呼');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('请填写有效联系电话，方便门店顾问确认');
      return;
    }

    addAppointment({
      type,
      storeName,
      targetName: targetName.trim() || undefined,
      date,
      timeSlot,
      customerName: customerName.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-[#282622]/45 backdrop-blur-xs"
        onClick={closeBookingModal}
      />

      <div className="relative w-full sm:max-w-[480px] max-h-[90vh] overflow-y-auto bg-[#FAF7EF] rounded-t-3xl sm:rounded-2xl border border-[#E8D5A8] shadow-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8D5A8]/60">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#B18A42]" />
            <h2 className="text-[18px] font-serif-brand font-semibold text-[#282622]">
              尊享到店预约
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="关闭弹窗"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C877D] hover:bg-[#F5F0E5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#E8D5A8]/40 flex items-center justify-center text-[#B18A42]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-[19px] font-serif-brand font-semibold text-[#282622]">
              预约意向已登记
            </h3>
            <p className="text-[13.5px] text-[#73552D] leading-relaxed max-w-xs mx-auto">
              您已预约 <span className="font-medium text-[#282622]">{storeName}</span>（{date} {timeSlot}）。记录已保存至「会员中心 · 我的预约」。
            </p>
            <p className="text-[11.5px] text-[#8C877D]">
              注：当前为本地演示预约，实际门店接待排期以顾问致电确认为准。
            </p>
            <button
              type="button"
              onClick={closeBookingModal}
              className="mt-2 px-8 py-2.5 rounded-full text-[14px] font-medium text-[#FAF7EF] gold-button-gradient cursor-pointer"
            >
              完成并返回
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                预约服务类型
              </label>
              <div className="flex flex-wrap gap-2">
                {BOOKING_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setType(item)}
                    className={`px-3 py-1.5 rounded-full text-[12.5px] transition-colors cursor-pointer ${
                      type === item
                        ? 'bg-[#B18A42] text-[#FAF7EF] font-medium'
                        : 'bg-white border border-[#E8D5A8] text-[#73552D] hover:bg-[#F5F0E5]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {targetName && (
              <div className="px-3.5 py-2.5 rounded-xl bg-[#F5F0E5] border border-[#E8D5A8]/70 text-[13px] text-[#73552D]">
                关注项目：<span className="font-medium text-[#282622]">{targetName}</span>
              </div>
            )}

            <div>
              <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                <MapPin className="w-3.5 h-3.5 inline mr-1 text-[#B18A42]" />
                选择门店
              </label>
              <select
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8D5A8] text-[13.5px] text-[#282622] focus:outline-none focus:border-[#B18A42]"
              >
                {STORES.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.city} · {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                  期望日期
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E8D5A8] text-[13.5px] text-[#282622] focus:outline-none focus:border-[#B18A42]"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                  到店时段
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E8D5A8] text-[13.5px] text-[#282622] focus:outline-none focus:border-[#B18A42]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                  您的称呼 *
                </label>
                <input
                  type="text"
                  placeholder="如：林女士 / 张先生"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8D5A8] text-[13.5px] text-[#282622] focus:outline-none focus:border-[#B18A42]"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                  联系电话 *
                </label>
                <input
                  type="tel"
                  placeholder="请输入手机号"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8D5A8] text-[13.5px] text-[#282622] focus:outline-none focus:border-[#B18A42]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#73552D] mb-1.5">
                补充需求（选填）
              </label>
              <textarea
                rows={2}
                placeholder="例如：想试戴古法手镯56圈口、咨询清洗保养或婚嫁套系..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8D5A8] text-[13.5px] text-[#282622] focus:outline-none focus:border-[#B18A42] resize-none"
              />
            </div>

            {error && <p className="text-[12.5px] text-red-700">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-full text-[14.5px] font-medium text-[#FAF7EF] gold-button-gradient shadow-sm cursor-pointer"
            >
              提交预约申请
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
