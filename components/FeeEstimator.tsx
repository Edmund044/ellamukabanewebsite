'use client';

import React, { useState } from 'react';
import {
  Trophy,
  Clapperboard,
  Building2,
  FileSignature,
  Clock,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  ESTIMATOR_DISCIPLINES,
  ESTIMATOR_MATRIX,
  FIRM_CONTACT,
  formatCurrencyRange,
  type CurrencyCode,
  type DisciplineKey,
  type EngagementType,
  type PracticeCategoryValue,
} from '@/lib/firm-data';

export interface LockedQuotePayload {
  engagementType: EngagementType;
  engagementLabel: string;
  disciplineLabel: string;
  tierTitle: string;
  priceRange: string;
  turnaround: string;
  consultationCategory: PracticeCategoryValue;
}

interface FeeEstimatorProps {
  onLockInQuote: (quote: LockedQuotePayload) => void;
}

const ENGAGEMENT_TABS: { key: EngagementType; label: string }[] = [
  { key: 'fixed', label: 'Fixed-Scope Matter' },
  { key: 'retainer', label: 'Monthly Legal Retainer' },
  { key: 'dispute', label: 'Advisory & Dispute' },
];

function DisciplineIcon({ discipline }: { discipline: DisciplineKey }) {
  const cls = 'w-5 h-5 text-burnished-gold shrink-0 mt-0.5';
  switch (discipline) {
    case 'sports':
      return <Trophy className={cls} />;
    case 'ip':
      return <Clapperboard className={cls} />;
    case 'corporate':
      return <Building2 className={cls} />;
    case 'contracts':
      return <FileSignature className={cls} />;
  }
}

export function FeeEstimator({ onLockInQuote }: FeeEstimatorProps) {
  const [engagement, setEngagement] = useState<EngagementType>('fixed');
  const [currency, setCurrency] = useState<CurrencyCode>('KES');
  const [discipline, setDiscipline] = useState<DisciplineKey>('sports');
  const [tierIndex, setTierIndex] = useState<0 | 1 | 2>(0);

  const activeTiers = ESTIMATOR_MATRIX[engagement][discipline];
  const activeTier = activeTiers[tierIndex];
  const activeDisciplineObj =
    ESTIMATOR_DISCIPLINES.find((d) => d.key === discipline) ?? ESTIMATOR_DISCIPLINES[0];
  const activeEngagementLabel =
    ENGAGEMENT_TABS.find((t) => t.key === engagement)?.label ?? 'Fixed-Scope Matter';

  const formattedPrice = formatCurrencyRange(activeTier, currency);
  const estimateSubheader =
    engagement === 'retainer'
      ? 'ESTIMATED MONTHLY RETAINER'
      : engagement === 'dispute'
      ? 'ESTIMATED DISPUTE / ADVISORY FEE'
      : 'ESTIMATED LEGAL INVESTMENT';

  const whatsappMessage = `Hello E. Mukabane & Associates, I used your online Fee Estimator for ${activeDisciplineObj.label} — ${activeEngagementLabel} (${activeTier.title}, Estimated ${formattedPrice}) and would like to discuss our matter.`;
  const whatsappUrl = `https://wa.me/${FIRM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleLockIn = () => {
    onLockInQuote({
      engagementType: engagement,
      engagementLabel: activeEngagementLabel,
      disciplineLabel: activeDisciplineObj.label,
      tierTitle: activeTier.title,
      priceRange: formattedPrice,
      turnaround: activeTier.turnaround,
      consultationCategory: activeDisciplineObj.consultationCategory,
    });
  };

  return (
    <section
      className="py-14 md:py-16 bg-surface-cream border-b border-border-hairline"
      id="fee-estimator"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
            TRANSPARENT VALUE &amp; ADVISORY STRUCTURE
          </span>
          <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight text-balance">
            Interactive Fee Estimator &amp; Legal Retainer Calculator
          </h2>
          <p className="text-[15px] text-slate-muted leading-relaxed">
            Explore tailored fee structures, fixed-scope matter estimates, and dedicated fractional
            counsel retainers for athletes, creators, and growing businesses in Kenya &amp; East
            Africa. Formulated in compliance with the Advocates Remuneration Order (ARO).
          </p>
        </div>

        {/* Estimator Container Card */}
        <div className="bg-canvas-warm-ivory border border-border-hairline rounded-lg p-6 md:p-10 custom-shadow-float">
          {/* Top Navigation Tabs & Currency Switcher */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pb-8 mb-8 border-b border-border-hairline gap-4">
            <div
              className="inline-flex p-1 bg-surface-cream border border-border-hairline rounded-lg w-full sm:w-auto"
              role="tablist"
              aria-label="Engagement model"
            >
              {ENGAGEMENT_TABS.map((tab) => {
                const isActive = engagement === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setEngagement(tab.key)}
                    className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-oxford-midnight text-white shadow-sm'
                        : 'text-charcoal-ink hover:text-burnished-gold'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Currency Toggle Switcher */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <span className="text-[11px] font-bold tracking-wider uppercase text-slate-muted">
                CURRENCY:
              </span>
              <div className="inline-flex p-0.5 bg-surface-cream border border-border-hairline rounded">
                <button
                  type="button"
                  onClick={() => setCurrency('KES')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    currency === 'KES'
                      ? 'bg-burnished-gold text-oxford-midnight'
                      : 'text-charcoal-ink hover:text-burnished-gold'
                  }`}
                >
                  KES (KSh)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-burnished-gold text-oxford-midnight'
                      : 'text-charcoal-ink hover:text-burnished-gold'
                  }`}
                >
                  USD ($)
                </button>
              </div>
            </div>
          </div>

          {/* Interactive 2-Column Work Bench */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Inputs Panel (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Category Selection */}
              <div>
                <div className="font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-3">
                  1. SELECT PRACTICE &amp; CLIENT DISCIPLINE
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ESTIMATOR_DISCIPLINES.map((item) => {
                    const isSelected = discipline === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setDiscipline(item.key)}
                        className={`p-3.5 text-left rounded-lg transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? 'border-2 border-oxford-midnight bg-surface-cream shadow-xs'
                            : 'border border-border-hairline bg-surface-cream/50 hover:bg-surface-cream'
                        }`}
                      >
                        <DisciplineIcon discipline={item.key} />
                        <div>
                          <div className="text-xs font-bold text-oxford-midnight">{item.label}</div>
                          <div className="text-[11px] text-slate-muted mt-0.5">{item.sublabel}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Scope & Complexity Selector */}
              <div className="pt-4 border-t border-border-hairline/60">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink">
                    2. SELECT SCOPE &amp; COMPLEXITY LEVEL
                  </div>
                  <span className="text-xs font-semibold text-burnished-gold">
                    {activeTier.badgeDesc}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeTiers.map((tier, idx) => {
                    const isSelected = tierIndex === idx;
                    return (
                      <button
                        key={tier.title}
                        type="button"
                        onClick={() => setTierIndex(idx as 0 | 1 | 2)}
                        className={`p-3.5 text-left rounded-lg transition-all cursor-pointer ${
                          isSelected
                            ? 'border-2 border-oxford-midnight bg-surface-cream shadow-xs'
                            : 'border border-border-hairline bg-surface-cream/50 hover:bg-surface-cream'
                        }`}
                      >
                        <div className="text-xs font-bold text-oxford-midnight mb-1">
                          {tier.title}
                        </div>
                        <div className="text-[11px] text-slate-muted leading-snug">
                          {tier.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Turnaround Window & ARO Compliance */}
              <div className="p-4 rounded-lg bg-surface-cream border border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-burnished-gold shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-oxford-midnight">
                      Estimated Turnaround Window
                    </div>
                    <div className="text-[11px] text-slate-muted">{activeTier.turnaround}</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold rounded bg-burnished-gold/15 text-oxford-midnight border border-burnished-gold/40 self-start sm:self-auto whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-burnished-gold shrink-0" />
                  <span>ARO Compliant</span>
                </span>
              </div>
            </div>

            {/* Right Dynamic Live Estimate Card (5 cols) */}
            <div className="lg:col-span-5 bg-surface-cream border-2 border-burnished-gold/50 rounded-lg p-6 space-y-6 custom-shadow-soft">
              <div className="border-b border-border-hairline pb-4">
                <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block mb-1">
                  {estimateSubheader}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl sm:text-3xl text-oxford-midnight font-bold tracking-tight tabular-nums">
                    {formattedPrice}
                  </span>
                  {engagement === 'retainer' && (
                    <span className="text-xs font-semibold text-slate-muted">/ month</span>
                  )}
                </div>
                <div className="text-xs text-slate-muted mt-1.5">{activeTier.billedNote}</div>
              </div>

              {/* Scope Inclusions Checkmarks */}
              <div className="space-y-3">
                <div className="font-bold text-[11px] tracking-[0.12em] text-oxford-midnight uppercase">
                  CONFIRMED DELIVERABLES:
                </div>
                <ul className="space-y-2.5 text-xs text-charcoal-ink">
                  {activeTier.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-burnished-gold mt-0.5 shrink-0" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTAs */}
              <div className="pt-4 space-y-3 border-t border-border-hairline">
                <button
                  type="button"
                  onClick={handleLockIn}
                  className="w-full py-3.5 px-4 bg-oxford-midnight hover:bg-burnished-gold text-on-primary text-xs font-bold tracking-wider uppercase rounded-lg border-b-2 border-burnished-gold shadow transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Lock In Quote &amp; Book Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <a
                  className="w-full py-3 px-4 bg-canvas-warm-ivory hover:bg-champagne-light text-oxford-midnight border border-border-hairline rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  href={whatsappUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Discuss Custom Scope via WhatsApp</span>
                </a>
              </div>

              {/* Regulatory & Ethical Disclaimer Note */}
              <div className="p-3 bg-canvas-warm-ivory rounded text-[11px] text-slate-muted leading-relaxed border border-border-hairline/70">
                <strong className="text-oxford-midnight">Law Society of Kenya (LSK) Compliance:</strong>{' '}
                Under the Advocates Remuneration Order (ARO, Cap 16), formal fee notes are
                customized in an Advocate-Client Engagement Agreement based on matter complexity,
                urgency, and subject value.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
