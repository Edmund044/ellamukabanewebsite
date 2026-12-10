'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  BadgeCheck,
  Calendar,
  MessageCircle,
  Gavel,
  Award,
  Trophy,
  Timer,
  Lock,
  Handshake,
} from 'lucide-react';
import { FIRM_ASSETS, FIRM_CONTACT } from '@/lib/firm-data';
import { SafeImage } from './SafeImage';

export function HeroAndAbout() {
  const whatsappHeroUrl = `https://wa.me/${FIRM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello E. Mukabane & Associates, I would like to inquire about legal counsel for my matter.'
  )}`;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-surface-cream pt-10 pb-16 lg:py-24 border-b border-border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Hero Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-burnished-gold">
                <BadgeCheck className="w-4 h-4 shrink-0" />
                <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-oxford-midnight">
                  ADVOCATES OF THE HIGH COURT OF KENYA
                </span>
              </div>

              <h1 className="font-serif text-[38px] leading-[46px] md:text-[54px] md:leading-[62px] font-bold text-oxford-midnight tracking-tight text-balance">
                Protecting Talent.
                <br />
                <span className="italic font-normal text-secondary">Powering Creativity.</span>
                <br />
                Securing Success.
              </h1>

              <p className="text-lg leading-[30px] text-charcoal-ink max-w-xl">
                Strategic Legal Solutions for Business, Sports and the Creative Industries in Kenya
                &amp; East Africa.
              </p>

              <p className="text-[15px] leading-relaxed text-slate-muted max-w-lg">
                From high-stakes player contracts and intellectual property licensing to commercial
                agreements and corporate governance, E. Mukabane &amp; Associates provides practical
                legal counsel that safeguards your rights and accelerates your growth.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-oxford-midnight text-on-primary hover:bg-burnished-gold font-semibold text-sm tracking-wider uppercase rounded-lg border-b-2 border-burnished-gold shadow transition-all duration-200 whitespace-nowrap shrink-0"
                  href="#consultation"
                >
                  <span>Schedule Consultation</span>
                  <Calendar className="w-4 h-4 ml-2 shrink-0" />
                </a>
                <a
                  className="inline-flex items-center justify-center px-5 py-3.5 bg-canvas-warm-ivory hover:bg-champagne-light text-oxford-midnight border border-border-hairline font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
                  href={whatsappHeroUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700 mr-2 shrink-0" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-border-hairline flex flex-wrap items-center gap-6 text-xs text-slate-muted">
                <div className="flex items-center gap-2">
                  <Gavel className="w-4 h-4 text-burnished-gold shrink-0" />
                  <span>Arbitration &amp; Dispute Defense</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-burnished-gold shrink-0" />
                  <span>IP &amp; Image Rights Specialists</span>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Visual Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto rounded-lg overflow-hidden border border-border-hairline custom-shadow-float bg-canvas-warm-ivory">
                <SafeImage
                  src={FIRM_ASSETS.heroChambers}
                  alt="Executive Legal Chambers E. Mukabane & Associates Advocates Nairobi"
                  className="w-full h-[420px] md:h-[500px] object-cover object-center"
                  fallbackTitle="E. Mukabane & Associates Chambers"
                  fallbackSubtitle="Applewood Adams, 10th Floor, Ngong Road"
                />
                {/* Glassmorphism Floating Chambers Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-lg bg-oxford-midnight/90 backdrop-blur-md border border-border-hairline/70 text-champagne-light flex items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-[11px] tracking-widest uppercase text-burnished-gold">
                      Nairobi Chambers
                    </div>
                    <div className="text-lg md:text-xl font-bold text-white">
                      Applewood Adams, 10th Floor
                    </div>
                    <div className="text-xs text-slate-300">Ngong Road Commercial Precinct</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-1 text-xs rounded bg-burnished-gold text-oxford-midnight font-bold whitespace-nowrap">
                      LSK Certified
                    </span>
                  </div>
                </div>
              </div>
              {/* Decorative Background Frame Offset */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -bottom-4 -right-4 w-full h-full border border-burnished-gold/40 rounded-lg -z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST PROOF BAR */}
      <section className="bg-oxford-midnight text-canvas-warm-ivory py-6 border-y border-charcoal-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-center">
          <p className="font-bold text-[11px] tracking-[0.14em] text-champagne-light uppercase">
            Trusted Counsel for Athletes, Creators, Startups &amp; Corporate Enterprises across
            Nairobi &amp; East Africa
          </p>
        </div>
      </section>

      {/* WHO WE ARE / EXECUTIVE SUMMARY */}
      <section className="py-14 md:py-16 bg-canvas-warm-ivory border-b border-border-hairline" id="about">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
                EXECUTIVE SUMMARY
              </span>
              <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight text-balance">
                Your Legal Partner in Sports, Entertainment &amp; Business
              </h2>
              <div className="w-16 h-0.5 bg-burnished-gold" />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-lg leading-[30px] text-charcoal-ink">
                <strong className="text-oxford-midnight">
                  E. Mukabane &amp; Associates Advocates
                </strong>{' '}
                is a modern Kenyan law firm committed to providing practical, commercially focused
                legal services. We understand that in today’s economy, contracts, intellectual
                property, sponsorships, media rights, and business structures are just as important
                as talent.
              </p>
              <p className="text-[15px] text-slate-muted leading-relaxed">
                Whether you are an athlete negotiating your next contract, a content creator
                collaborating with brands, an entertainment professional protecting your work, or a
                business seeking reliable legal counsel, we provide clear legal guidance tailored to
                your goals.
              </p>

              {/* Key Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-surface-cream border border-border-hairline rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Trophy className="w-5 h-5 text-burnished-gold shrink-0" />
                    <h3 className="text-oxford-midnight text-base font-bold">
                      Industry-Specific Acumen
                    </h3>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed">
                    Deep operational fluency across federation regulations, IP royalty structures, and
                    Kenyan corporate mandates.
                  </p>
                </div>

                <div className="p-4 bg-surface-cream border border-border-hairline rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Timer className="w-5 h-5 text-burnished-gold shrink-0" />
                    <h3 className="text-oxford-midnight text-base font-bold">
                      Prompt Response Protocols
                    </h3>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed">
                    Rapid turnarounds for commercial window deadlines, signing periods, and urgent
                    pre-publication reviews.
                  </p>
                </div>

                <div className="p-4 bg-surface-cream border border-border-hairline rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Lock className="w-5 h-5 text-burnished-gold shrink-0" />
                    <h3 className="text-oxford-midnight text-base font-bold">
                      Strict Confidentiality
                    </h3>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed">
                    Uncompromising advocate-client privilege for high-net-worth creators, executives,
                    and commercial agreements.
                  </p>
                </div>

                <div className="p-4 bg-surface-cream border border-border-hairline rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Handshake className="w-5 h-5 text-burnished-gold shrink-0" />
                    <h3 className="text-oxford-midnight text-base font-bold">
                      Commercial Pragmatism
                    </h3>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed">
                    We construct contracts that advance deals rather than stifle opportunity,
                    balancing risk and commercial upside.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
