'use client';

import React, { useState } from 'react';
import type { PracticeCategoryValue } from '@/lib/firm-data';
import { Navbar } from './Navbar';
import { HeroAndAbout } from './HeroAndAbout';
import { PracticeAndSegments } from './PracticeAndSegments';
import { FeeEstimator, type LockedQuotePayload } from './FeeEstimator';
import { ConsultationBooking } from './ConsultationBooking';
import { InsightsFaqContactFooter } from './InsightsFaqContactFooter';

export function LawFirmLanding() {
  const [selectedCategory, setSelectedCategory] = useState<PracticeCategoryValue | ''>('');
  const [lockedQuote, setLockedQuote] = useState<LockedQuotePayload | null>(null);

  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPracticeForBooking = (category: PracticeCategoryValue) => {
    setSelectedCategory(category);
    scrollToConsultation();
  };

  const handleLockInQuote = (quote: LockedQuotePayload) => {
    setLockedQuote(quote);
    setSelectedCategory(quote.consultationCategory);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroAndAbout />
        <PracticeAndSegments onSelectPracticeForBooking={handleSelectPracticeForBooking} />
        <FeeEstimator onLockInQuote={handleLockInQuote} />
        <ConsultationBooking
          selectedCategory={selectedCategory}
          onChangeCategory={setSelectedCategory}
          lockedQuote={lockedQuote}
          onClearLockedQuote={() => setLockedQuote(null)}
        />
      </main>
      <InsightsFaqContactFooter onSelectPracticeForBooking={handleSelectPracticeForBooking} />
    </div>
  );
}
