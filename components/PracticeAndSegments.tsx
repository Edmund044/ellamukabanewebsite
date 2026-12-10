'use client';

import React from 'react';
import {
  Trophy,
  Clapperboard,
  Building2,
  FileSignature,
  Briefcase,
  Landmark,
  ArrowRight,
  Medal,
  Mic,
  Music,
  Rocket,
  Store,
  Shield,
  Scale,
  BadgeCheck,
  ChevronRight,
} from 'lucide-react';
import {
  PRACTICE_AREAS,
  CLIENT_SEGMENTS,
  FIRM_ASSETS,
  type PracticeCategoryValue,
} from '@/lib/firm-data';
import { SafeImage } from './SafeImage';

interface PracticeAndSegmentsProps {
  onSelectPracticeForBooking: (category: PracticeCategoryValue) => void;
}

function PracticeIcon({ name }: { name: (typeof PRACTICE_AREAS)[number]['iconName'] }) {
  const cls = 'w-6 h-6';
  switch (name) {
    case 'trophy':
      return <Trophy className={cls} />;
    case 'film':
      return <Clapperboard className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'contract':
      return <FileSignature className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'landmark':
      return <Landmark className={cls} />;
  }
}

function SegmentIcon({ name }: { name: (typeof CLIENT_SEGMENTS)[number]['iconName'] }) {
  const cls = 'w-7 h-7';
  switch (name) {
    case 'medal':
      return <Medal className={cls} />;
    case 'mic':
      return <Mic className={cls} />;
    case 'music':
      return <Music className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
    case 'store':
      return <Store className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
  }
}

export function PracticeAndSegments({ onSelectPracticeForBooking }: PracticeAndSegmentsProps) {
  return (
    <>
      {/* CORE PRACTICE AREAS */}
      <section className="py-14 md:py-16 bg-surface-cream border-b border-border-hairline" id="practices">
        <div className="max-w-7xl mx-auto px-6 md:px-16 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block mb-1">
                OUR DISCIPLINED EXPERTISE
              </span>
              <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight text-balance">
                Core Practice Areas
              </h2>
              <p className="text-[15px] text-slate-muted mt-2 max-w-2xl leading-relaxed">
                Precision legal solutions tailored to competitive sports, creative media
                monetization, and foundational corporate affairs.
              </p>
            </div>
            <a
              className="inline-flex items-center text-burnished-gold font-semibold text-sm hover:underline whitespace-nowrap shrink-0"
              href="#consultation"
            >
              <span>Request bespoke matter review</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>

          {/* 6-Card Practice Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRACTICE_AREAS.map((practice) => (
              <div
                key={practice.id}
                className="bg-canvas-warm-ivory border border-border-hairline hover:border-burnished-gold rounded-lg p-6 flex flex-col justify-between transition-all duration-200 custom-shadow-soft group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-cream border border-border-hairline flex items-center justify-center text-burnished-gold">
                    <PracticeIcon name={practice.iconName} />
                  </div>
                  <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
                    {practice.kicker}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-oxford-midnight group-hover:text-burnished-gold transition-colors">
                    {practice.title}
                  </h3>
                  <p className="text-[13px] text-slate-muted leading-relaxed">
                    {practice.description}
                  </p>
                  <ul className="text-xs space-y-2 text-charcoal-ink border-t border-border-hairline pt-4">
                    {practice.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-burnished-gold mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-4 border-t border-border-hairline">
                  <button
                    type="button"
                    onClick={() => onSelectPracticeForBooking(practice.consultationCategory)}
                    className="inline-flex items-center text-xs font-semibold text-oxford-midnight group-hover:text-burnished-gold transition-colors cursor-pointer"
                  >
                    <span>{practice.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-14 md:py-16 bg-canvas-warm-ivory border-b border-border-hairline" id="who-we-serve">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
              TARGETED INDUSTRY SECTORS
            </span>
            <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight">
              Who We Serve
            </h2>
            <p className="text-[15px] text-slate-muted leading-relaxed">
              Our counsel is calibrated specifically for entities whose primary enterprise capital
              consists of talent, creative ideas, and business innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_SEGMENTS.map((segment) => (
              <div
                key={segment.title}
                className="p-6 bg-surface-cream border border-border-hairline rounded-lg"
              >
                <div className="text-burnished-gold mb-3">
                  <SegmentIcon name={segment.iconName} />
                </div>
                <h3 className="text-lg font-bold text-oxford-midnight mb-2">{segment.title}</h3>
                <p className="text-[13px] text-slate-muted leading-relaxed">
                  {segment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE FOUNDER & PRINCIPAL ADVOCATE */}
      <section className="py-14 md:py-16 bg-oxford-midnight text-canvas-warm-ivory border-b border-charcoal-ink relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border border-burnished-gold/30 shadow-2xl">
                <SafeImage
                  src={FIRM_ASSETS.principalPortrait}
                  alt="Eddah Ella Mukabane Advocate of the High Court of Kenya"
                  className="w-full h-[460px] md:h-[490px] object-cover object-top"
                  fallbackTitle="Eddah Ella Mukabane"
                  fallbackSubtitle="Managing Advocate & Principal Counsel"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-oxford-midnight via-oxford-midnight/75 to-transparent p-6">
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white">
                    Eddah Ella Mukabane
                  </h3>
                  <p className="text-burnished-gold font-semibold text-sm mt-0.5">
                    Managing Advocate &amp; Principal Counsel
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Advocate of the High Court of Kenya · Member, LSK
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -left-3 w-16 h-16 border-t border-l border-burnished-gold pointer-events-none"
              />
            </div>

            {/* Bio & Philosophy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-burnished-gold font-bold text-[11px] tracking-[0.12em] uppercase">
                <Scale className="w-4 h-4 shrink-0" />
                <span>LEADERSHIP &amp; STEWARDSHIP</span>
              </div>

              <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-white tracking-tight">
                Meet the Principal Counsel
              </h2>

              <p className="text-lg leading-[30px] text-champagne-light">
                Eddah Ella Mukabane is the founder and Managing Advocate of E. Mukabane &amp;
                Associates Advocates. An admitted Advocate of the High Court of Kenya, she
                established the practice to bridge the critical gap between raw creative/athletic
                brilliance and sound commercial protection.
              </p>

              <p className="text-[15px] text-slate-300 leading-relaxed">
                With focused expertise spanning sports federation regulations, entertainment
                intellectual property commercialisation, and East African corporate structuring, she
                counsels elite sportspersons, media influencers, and pioneering businesses. Her
                counsel blends rigorous statutory legal knowledge with empathetic, commercially
                astute deal-making.
              </p>

              {/* Quote Block (clean all-around hairline border, no thick left bar) */}
              <blockquote className="p-6 border border-burnished-gold/35 bg-tertiary-container/60 rounded-lg my-4">
                <p className="font-serif italic text-champagne-light text-lg leading-relaxed">
                  &ldquo;In modern commerce and creativity, your legal foundation determines your
                  ultimate ceiling. We ensure your talent and investments are fortified from day
                  one.&rdquo;
                </p>
                <cite className="block mt-3 font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold not-italic">
                  — EDDAH ELLA MUKABANE, MANAGING ADVOCATE
                </cite>
              </blockquote>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-sm text-champagne-light">
                  <BadgeCheck className="w-4 h-4 text-burnished-gold shrink-0" />
                  <span>Law Society of Kenya (LSK)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-champagne-light">
                  <BadgeCheck className="w-4 h-4 text-burnished-gold shrink-0" />
                  <span>High Court of Kenya Advocate</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-champagne-light">
                  <BadgeCheck className="w-4 h-4 text-burnished-gold shrink-0" />
                  <span>East Africa Law Society</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
