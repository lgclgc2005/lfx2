/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { BookingModal } from './components/BookingModal';
import { ServiceChatModal } from './components/ServiceChatModal';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Brand } from './pages/Brand';
import { Craftsmanship } from './pages/Craftsmanship';
import { AIStylist } from './pages/AIStylist';
import { AIMatching } from './pages/AIMatching';
import { Stores } from './pages/Stores';
import { Services } from './pages/Services';
import { Member } from './pages/Member';
import { Search } from './pages/Search';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const { toastMessage } = useApp();

  // PDP uses its dedicated sticky bottom purchase/booking bar on mobile (matching Mockup #7)
  const hideBottomNav = pathname.startsWith('/product/');

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/brand" element={<Brand />} />
        <Route path="/craftsmanship" element={<Craftsmanship />} />
        <Route path="/ai-stylist" element={<AIStylist />} />
        <Route path="/ai-matching" element={<AIMatching />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/services" element={<Services />} />
        <Route path="/member" element={<Member />} />
        <Route path="/search" element={<Search />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hideBottomNav && <BottomNav />}
      <BookingModal />
      <ServiceChatModal />

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full bg-[#282622]/92 text-[#FAF7EF] text-[13px] tracking-wide shadow-lg border border-[#C7A45B]/50 whitespace-nowrap max-w-[90vw] truncate"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}
