import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ChatMessage } from '../services/aiService';

export interface AppointmentRecord {
  id: string;
  type: '门店品鉴预约' | '珠宝清洁保养' | '维修评估咨询' | '以旧换新咨询' | '会员私享活动';
  storeName: string;
  targetName?: string;
  date: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  notes?: string;
  status: '已提交预约（演示）' | '待门店确认';
  createdAt: string;
}

export interface DemoOrderRecord {
  id: string;
  productId: string;
  productName: string;
  storeName: string;
  date: string;
  status: string;
  note: string;
}

export interface BookingModalOptions {
  type?: AppointmentRecord['type'];
  storeName?: string;
  targetName?: string;
}

interface AppContextValue {
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  appointments: AppointmentRecord[];
  addAppointment: (record: Omit<AppointmentRecord, 'id' | 'status' | 'createdAt'>) => AppointmentRecord;
  cancelAppointment: (id: string) => void;
  orders: DemoOrderRecord[];
  searchHistory: string[];
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  clearChatHistory: () => void;
  bookingModal: BookingModalOptions | null;
  openBookingModal: (options?: BookingModalOptions) => void;
  closeBookingModal: () => void;
  serviceChatTopic: string | null;
  openServiceChat: (topic?: string) => void;
  closeServiceChat: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const STORAGE_KEYS = {
  favorites: 'lfx_favorites_v1',
  appointments: 'lfx_appointments_v1',
  searchHistory: 'lfx_search_history_v1',
  chatHistory: 'lfx_ai_chat_v1',
};

const DEFAULT_FAVORITES = ['lfx-fwdf-08', 'lfx-fy-01', 'lfx-xy-02'];

const DEFAULT_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'apt-demo-01',
    type: '珠宝清洁保养',
    storeName: '老凤祥银楼（南京东路旗舰店）',
    targetName: '凤舞东方 · 黄金吊坠',
    date: '2026-12-18',
    timeSlot: '14:00 - 15:30',
    customerName: '陈雅颂（演示）',
    phone: '138****8848',
    notes: '预约超声波基础清洁与扣头检查',
    status: '待门店确认',
    createdAt: '2026-12-08',
  },
  {
    id: 'apt-demo-02',
    type: '会员私享活动',
    storeName: '老凤祥银楼（南京东路旗舰店）',
    targetName: '【会员私享】1848私享鉴赏会',
    date: '2026-12-26',
    timeSlot: '15:00 - 17:00',
    customerName: '陈雅颂（演示）',
    phone: '138****8848',
    notes: '2026秋冬臻品金艺巡展私享席位',
    status: '已提交预约（演示）',
    createdAt: '2026-12-09',
  },
];

const DEMO_ORDERS: DemoOrderRecord[] = [
  {
    id: 'LFX-DEMO-20260918',
    productId: 'lfx-fwdf-08',
    productName: '凤舞东方 · 黄金吊坠',
    storeName: '老凤祥银楼（南京东路旗舰店）',
    date: '2026-09-18',
    status: '门店自提完成（演示记录）',
    note: '支持凭证预约保养咨询',
  },
  {
    id: 'LFX-DEMO-20260512',
    productId: 'lfx-ll-04',
    productName: '玲珑金枝足金耳饰',
    storeName: '老凤祥银楼（淮海中路店）',
    date: '2026-05-12',
    status: '门店自提完成（演示记录）',
    note: '已纳入会员专属礼遇记录',
  },
];

const INITIAL_AI_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-msg',
    role: 'assistant',
    content: '你好！我是老凤祥AI珠宝顾问。今天想为自己或心爱的人，挑选一件怎样的珠宝？',
    recommendedIds: ['lfx-fwxr-05'],
    stylingTips: [
      '选择下方佩戴场景，或直接输入预算、对象与风格偏好',
      '您也可以上传日常穿搭照片，获取东方美学搭配建议',
    ],
    timestamp: '刚刚',
  },
];

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() =>
    safeReadStorage(STORAGE_KEYS.favorites, DEFAULT_FAVORITES)
  );
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    safeReadStorage(STORAGE_KEYS.appointments, DEFAULT_APPOINTMENTS)
  );
  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    safeReadStorage(STORAGE_KEYS.searchHistory, ['凤舞东方', '花丝工艺', '黄金手镯', '南京东路旗舰店'])
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    safeReadStorage(STORAGE_KEYS.chatHistory, INITIAL_AI_MESSAGES)
  );
  const [bookingModal, setBookingModal] = useState<BookingModalOptions | null>(null);
  const [serviceChatTopic, setServiceChatTopic] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
    } catch {
      // ignore
    }
  }, [appointments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.searchHistory, JSON.stringify(searchHistory));
    } catch {
      // ignore
    }
  }, [searchHistory]);

  useEffect(() => {
    try {
      // Avoid storing huge base64 previews in localStorage
      const compact = chatMessages.slice(-20).map((m) => ({
        ...m,
        uploadedImagePreview: undefined,
      }));
      localStorage.setItem(STORAGE_KEYS.chatHistory, JSON.stringify(compact));
    } catch {
      // ignore
    }
  }, [chatMessages]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? '已取消收藏' : '已加入我的收藏');
        return exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
      });
    },
    [showToast]
  );

  const isFavorite = useCallback((productId: string) => favorites.includes(productId), [favorites]);

  const addAppointment = useCallback(
    (record: Omit<AppointmentRecord, 'id' | 'status' | 'createdAt'>) => {
      const created: AppointmentRecord = {
        ...record,
        id: `apt-${Date.now()}`,
        status: '已提交预约（演示）',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setAppointments((prev) => [created, ...prev]);
      showToast('预约提交成功，已同步至「我的老凤祥」');
      return created;
    },
    [showToast]
  );

  const cancelAppointment = useCallback(
    (id: string) => {
      setAppointments((prev) => prev.filter((item) => item.id !== id));
      showToast('已取消该条预约记录');
    },
    [showToast]
  );

  const addSearchHistory = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setSearchHistory((prev) => [clean, ...prev.filter((t) => t !== clean)].slice(0, 10));
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    showToast('已清空搜索历史');
  }, [showToast]);

  const clearChatHistory = useCallback(() => {
    setChatMessages(INITIAL_AI_MESSAGES);
    showToast('已开启新的AI顾问对话');
  }, [showToast]);

  const openBookingModal = useCallback((options: BookingModalOptions = {}) => {
    setBookingModal(options);
  }, []);

  const closeBookingModal = useCallback(() => setBookingModal(null), []);

  const openServiceChat = useCallback((topic = '尊享售后服务咨询') => {
    setServiceChatTopic(topic);
  }, []);

  const closeServiceChat = useCallback(() => setServiceChatTopic(null), []);

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        appointments,
        addAppointment,
        cancelAppointment,
        orders: DEMO_ORDERS,
        searchHistory,
        addSearchHistory,
        clearSearchHistory,
        chatMessages,
        setChatMessages,
        clearChatHistory,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        serviceChatTopic,
        openServiceChat,
        closeServiceChat,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
