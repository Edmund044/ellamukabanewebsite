'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  Map as MapIcon,
  MessageCircle,
  Instagram,
  Calendar,
  X,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FIRM_ASSETS,
  FIRM_CONTACT,
  LEGAL_INSIGHTS,
  LEGAL_NOTICES,
  type LegalInsight,
  type LegalNoticeDoc,
  type PracticeCategoryValue,
} from '@/lib/firm-data';
import { SafeImage } from './SafeImage';

interface InsightsFaqContactFooterProps {
  onSelectPracticeForBooking: (category: PracticeCategoryValue) => void;
}

export function InsightsFaqContactFooter({
  onSelectPracticeForBooking,
}: InsightsFaqContactFooterProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activeInsight, setActiveInsight] = useState<LegalInsight | null>(null);
  const [activeNotice, setActiveNotice] = useState<LegalNoticeDoc | null>(null);

  const whatsappFloatUrl = `https://wa.me/${FIRM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello E. Mukabane & Associates, I would like to schedule a legal consultation.'
  )}`;

  return (
    <>
      {/* LEGAL INSIGHTS & THOUGHT LEADERSHIP */}
      <section className="py-14 md:py-16 bg-surface-cream border-b border-border-hairline" id="insights">
        <div className="max-w-7xl mx-auto px-6 md:px-16 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block mb-1">
                PRACTICAL GUIDANCE
              </span>
              <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight">
                Legal Insights &amp; Publications
              </h2>
              <p className="text-[15px] text-slate-muted mt-2">
                Dispatches on athlete contractual rights, creative monetization, and East African
                commercial jurisprudence.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEGAL_INSIGHTS.map((insight) => (
              <article
                key={insight.id}
                className="bg-canvas-warm-ivory border border-border-hairline rounded-lg overflow-hidden flex flex-col justify-between hover:border-burnished-gold transition-all duration-200 custom-shadow-soft"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-muted">
                    <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold">
                      {insight.category}
                    </span>
                    <span>{insight.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-oxford-midnight leading-snug">
                    {insight.title}
                  </h3>
                  <p className="text-[13px] text-slate-muted leading-relaxed">{insight.summary}</p>
                </div>

                <div className="px-6 py-4 border-t border-border-hairline/60">
                  <button
                    type="button"
                    onClick={() => setActiveInsight(insight)}
                    className="inline-flex items-center text-xs font-semibold text-oxford-midnight hover:text-burnished-gold transition-colors cursor-pointer"
                  >
                    <span>Read Briefing Paper</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 md:py-16 bg-canvas-warm-ivory border-b border-border-hairline">
        <div className="max-w-4xl mx-auto px-6 md:px-16">
          <div className="text-center mb-12 space-y-3">
            <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
              CLARITY &amp; PROCEDURES
            </span>
            <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] text-slate-muted">
              Straightforward answers regarding client engagement, retainers, and advocate advisory
              protocol.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="border border-border-hairline rounded-lg overflow-hidden bg-surface-cream"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full p-5 text-left text-base md:text-lg font-bold text-oxford-midnight flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-burnished-gold cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-burnished-gold shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-4 text-[14px] leading-relaxed text-slate-muted border-t border-border-hairline/60 bg-canvas-warm-ivory/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIRECT CONTACT / CHAMBERS LOCATION */}
      <section className="py-14 md:py-16 bg-surface-cream border-b border-border-hairline" id="contact">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
                LOCATION &amp; CONTACT
              </span>
              <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight">
                Visit Our Nairobi Chambers
              </h2>
              <p className="text-[15px] text-slate-muted leading-relaxed">
                Centrally situated in Nairobi’s dynamic Ngong Road commercial district, designed for
                discreet, confidential legal dialogue.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-burnished-gold mt-1 shrink-0" />
                  <div>
                    <h3 className="text-oxford-midnight text-base font-bold">Office Address</h3>
                    <p className="text-sm text-slate-muted">{FIRM_CONTACT.addressFull}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-burnished-gold mt-1 shrink-0" />
                  <div>
                    <h3 className="text-oxford-midnight text-base font-bold">
                      Direct Line / Appointments
                    </h3>
                    <p className="text-sm text-slate-muted tabular-nums">
                      {FIRM_CONTACT.phoneDisplay} (Voice &amp; Official WhatsApp)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-burnished-gold mt-1 shrink-0" />
                  <div>
                    <h3 className="text-oxford-midnight text-base font-bold">
                      Confidential Inquiries
                    </h3>
                    <p className="text-sm text-slate-muted">{FIRM_CONTACT.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-burnished-gold mt-1 shrink-0" />
                  <div>
                    <h3 className="text-oxford-midnight text-base font-bold">Hours of Chambers</h3>
                    <p className="text-sm text-slate-muted">
                      Monday – Friday: 08:30 AM – 05:00 PM EAT
                      <br />
                      Saturday &amp; Out of Hours: By Appointment Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Nairobi City Location Context */}
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-border-hairline shadow-md relative group">
                <SafeImage
                  src={FIRM_ASSETS.nairobiCityscape}
                  alt="Modern corporate office towers in Nairobi Kenya along Ngong Road"
                  className="w-full h-80 object-cover"
                  fallbackTitle="Nairobi Legal Chambers"
                  fallbackSubtitle="Applewood Adams, Ngong Road"
                />
                <div className="absolute inset-0 bg-oxford-midnight/40 group-hover:bg-oxford-midnight/25 transition-all flex items-center justify-center">
                  <a
                    className="px-5 py-3 bg-canvas-warm-ivory text-oxford-midnight font-semibold text-sm rounded-lg shadow-lg flex items-center gap-2 hover:bg-burnished-gold hover:text-white transition-all"
                    href={FIRM_CONTACT.mapsUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MapIcon className="w-4 h-4 text-burnished-gold group-hover:text-current" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-12 md:py-16 px-6 md:px-16 pb-24 md:pb-16 bg-oxford-midnight text-champagne-light border-t border-charcoal-ink">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            {/* Brand Info */}
            <div className="lg:col-span-5 space-y-4">
              <SafeImage
                src={FIRM_ASSETS.logo}
                alt="E. Mukabane & Associates Advocates Logo"
                className="h-12 w-auto object-contain brightness-110"
                fallbackTitle="E. Mukabane & Associates"
                fallbackSubtitle="Advocates"
              />
              <p className="text-[13px] text-slate-300 max-w-sm leading-relaxed">
                E. Mukabane &amp; Associates Advocates provides specialized legal services in sports,
                media, intellectual property, and commercial transactions across Kenya and East
                Africa.
              </p>
              <div className="pt-1 text-xs text-slate-400">
                Regulated by the Law Society of Kenya (LSK).
              </div>
            </div>

            {/* Practice Links */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-bold text-[11px] tracking-wider uppercase text-burnished-gold">
                Practice Areas
              </h4>
              <ul className="space-y-2 text-[13px]">
                {[
                  'Sports Law',
                  'Entertainment & IP',
                  'Commercial Law',
                  'Contract Drafting & Review',
                  'Employment & Labour',
                  'Property & Conveyancing',
                ].map((label) => (
                  <li key={label}>
                    <a
                      className="text-slate-300 hover:text-champagne-light transition-colors"
                      href="#practices"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Contacts */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="font-bold text-[11px] tracking-wider uppercase text-burnished-gold">
                Contact Chambers
              </h4>
              <p className="text-[13px] text-slate-300">{FIRM_CONTACT.addressShort}</p>
              <p className="text-[13px] text-slate-300">
                P.O. Box 105414–00101, Nairobi, Kenya
              </p>
              <p className="text-[13px] text-champagne-light tabular-nums">
                Phone: {FIRM_CONTACT.phoneDisplay}
              </p>
              <p className="text-[13px] text-champagne-light">Email: {FIRM_CONTACT.email}</p>
              <div className="pt-2 flex items-center space-x-4">
                <a
                  aria-label="Instagram"
                  className="text-burnished-gold hover:text-white transition-colors"
                  href={FIRM_CONTACT.instagramUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  aria-label="WhatsApp"
                  className="text-burnished-gold hover:text-white transition-colors"
                  href={`https://wa.me/${FIRM_CONTACT.whatsappNumber}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Legal Links & Copyright */}
          <div className="pt-8 border-t border-charcoal-ink flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              © 2026 E. Mukabane &amp; Associates Advocates. Regulated by the Law Society of Kenya
              (LSK). All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveNotice(LEGAL_NOTICES.privacy)}
                className="hover:text-champagne-light transition-colors cursor-pointer"
              >
                Privacy &amp; Confidentiality Notice
              </button>
              <button
                type="button"
                onClick={() => setActiveNotice(LEGAL_NOTICES.disclaimer)}
                className="hover:text-champagne-light transition-colors cursor-pointer"
              >
                Disclaimer
              </button>
              <button
                type="button"
                onClick={() => setActiveNotice(LEGAL_NOTICES.terms)}
                className="hover:text-champagne-light transition-colors cursor-pointer"
              >
                Terms of Engagement
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* PERSISTENT FLOATING WHATSAPP TRIGGER (Desktop / Tablet) */}
      <aside className="hidden md:block fixed bottom-6 right-6 z-40">
        <a
          aria-label="Chat on WhatsApp"
          className="flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95"
          href={whatsappFloatUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="font-semibold text-xs tracking-wide tabular-nums whitespace-nowrap">
            WhatsApp: {FIRM_CONTACT.phoneDisplay}
          </span>
        </a>
      </aside>

      {/* MOBILE COMPACT ACTION BAR (within 15% mobile height budget) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-oxford-midnight/95 backdrop-blur-md border-t border-charcoal-ink px-3 py-2 z-30 flex items-center justify-around gap-2">
        <a
          className="flex-1 py-2 bg-tertiary-container text-champagne-light text-center text-xs font-semibold rounded border border-border-hairline/40 flex items-center justify-center gap-1.5 whitespace-nowrap"
          href={FIRM_CONTACT.phoneHref}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call Firm</span>
        </a>
        <a
          className="flex-1 py-2 bg-burnished-gold text-oxford-midnight text-center text-xs font-bold uppercase tracking-wider rounded flex items-center justify-center gap-1.5 whitespace-nowrap"
          href="#consultation"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Review</span>
        </a>
      </div>

      {/* BRIEFING PAPER READER MODAL */}
      {activeInsight && (
        <div
          className="fixed inset-0 z-50 bg-oxford-midnight/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={() => setActiveInsight(null)}
        >
          <div
            className="bg-canvas-warm-ivory border border-border-hairline rounded-lg max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-hairline pb-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-muted">
                  <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold">
                    {activeInsight.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeInsight.readTime}</span>
                </div>
                <h3
                  id="insight-modal-title"
                  className="font-serif text-2xl md:text-3xl font-semibold text-oxford-midnight leading-snug"
                >
                  {activeInsight.title}
                </h3>
                <p className="text-xs text-slate-muted">By {activeInsight.author}</p>
              </div>
              <button
                type="button"
                aria-label="Close briefing paper"
                onClick={() => setActiveInsight(null)}
                className="p-2 rounded-lg text-slate-muted hover:text-oxford-midnight hover:bg-surface-cream cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-lg bg-surface-cream border border-border-hairline space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-oxford-midnight">
                <BookOpen className="w-4 h-4 text-burnished-gold" />
                <span>Executive Takeaways</span>
              </div>
              <ul className="space-y-2 text-xs text-charcoal-ink">
                {activeInsight.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-burnished-gold mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              {activeInsight.sections.map((section) => (
                <div key={section.heading} className="space-y-1.5">
                  <h4 className="font-serif text-lg font-semibold text-oxford-midnight">
                    {section.heading}
                  </h4>
                  <p className="text-[14px] text-charcoal-ink leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border-hairline flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-muted">
                Need counsel on this topic? Schedule a confidential review.
              </span>
              <button
                type="button"
                onClick={() => {
                  const cat = activeInsight.consultationCategory;
                  setActiveInsight(null);
                  onSelectPracticeForBooking(cat);
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-oxford-midnight hover:bg-burnished-gold text-white text-xs font-bold uppercase tracking-wider rounded-lg border-b-2 border-burnished-gold transition-colors cursor-pointer"
              >
                Schedule Consultation on This Topic
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEGAL NOTICE MODAL (Privacy / Disclaimer / Terms) */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 bg-oxford-midnight/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="bg-canvas-warm-ivory border border-border-hairline rounded-lg max-w-lg w-full p-6 md:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-hairline pb-4">
              <div>
                <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-burnished-gold">
                  {activeNotice.subtitle}
                </div>
                <h3
                  id="notice-modal-title"
                  className="font-serif text-2xl font-semibold text-oxford-midnight mt-1"
                >
                  {activeNotice.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close legal notice"
                onClick={() => setActiveNotice(null)}
                className="p-2 rounded-lg text-slate-muted hover:text-oxford-midnight hover:bg-surface-cream cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-charcoal-ink leading-relaxed">
              {activeNotice.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="px-5 py-2 bg-oxford-midnight text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-burnished-gold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
