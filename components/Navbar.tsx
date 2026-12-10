'use client';

import React, { useState } from 'react';
import { Phone, Mail, Menu, X, Scale } from 'lucide-react';
import { FIRM_ASSETS, FIRM_CONTACT } from '@/lib/firm-data';
import { SafeImage } from './SafeImage';

const NAV_LINKS = [
  { label: 'Home', href: '#top', active: true },
  { label: 'Practice Areas', href: '#practices', active: false },
  { label: 'Fee Estimator', href: '#fee-estimator', active: false },
  { label: 'Who We Serve', href: '#who-we-serve', active: false },
  { label: 'About Us', href: '#about', active: false },
  { label: 'Legal Insights', href: '#insights', active: false },
  { label: 'Contact', href: '#contact', active: false },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* TOP UTILITY BAR (LSK & Institutional Presence) */}
      <div
        id="top"
        className="bg-oxford-midnight text-champagne-light py-2 px-4 md:px-16 border-b border-charcoal-ink text-xs"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-burnished-gold">
              <Scale className="w-3.5 h-3.5 shrink-0" />
              <span>REGULATED BY THE LAW SOCIETY OF KENYA (LSK)</span>
            </span>
            <span className="hidden lg:inline text-slate-muted" aria-hidden="true">
              |
            </span>
            <span className="hidden lg:inline text-champagne-light">
              {FIRM_CONTACT.addressShort}
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <a
              className="inline-flex items-center gap-1.5 hover:text-burnished-gold transition-colors whitespace-nowrap shrink-0"
              href={FIRM_CONTACT.phoneHref}
            >
              <Phone className="w-3.5 h-3.5 text-burnished-gold" />
              <span className="tabular-nums">{FIRM_CONTACT.phoneDisplay}</span>
            </a>
            <a
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-burnished-gold transition-colors whitespace-nowrap shrink-0"
              href={`mailto:${FIRM_CONTACT.email}`}
            >
              <Mail className="w-3.5 h-3.5 text-burnished-gold" />
              <span>{FIRM_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN STICKY NAVIGATION BAR */}
      <header className="w-full sticky top-0 z-50 bg-canvas-warm-ivory/95 backdrop-blur-sm border-b border-border-hairline shadow-sm transition-all duration-200">
        <div className="w-full px-6 md:px-16 max-w-7xl mx-auto flex items-center justify-between gap-6 py-2.5">
          {/* Brand Logo */}
          <a
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-burnished-gold rounded shrink-0"
            href="#top"
          >
            <SafeImage
              src={FIRM_ASSETS.logo}
              alt="E. Mukabane & Associates Advocates Logo"
              className="h-10 md:h-12 w-auto object-contain"
              fallbackTitle="E. Mukabane & Associates"
              fallbackSubtitle="Advocates"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  link.active
                    ? 'text-burnished-gold border-b-2 border-burnished-gold pb-1 font-semibold text-sm whitespace-nowrap shrink-0'
                    : 'text-charcoal-ink hover:text-burnished-gold transition-colors font-semibold text-sm whitespace-nowrap shrink-0'
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Trailing Action */}
          <div className="flex items-center space-x-3 shrink-0">
            <a
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-oxford-midnight hover:bg-burnished-gold text-on-primary font-semibold text-xs tracking-wider uppercase rounded-lg border-b-2 border-burnished-gold shadow transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
              href="#consultation"
            >
              Book Consultation
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-oxford-midnight rounded-lg hover:bg-surface-cream focus-visible:outline-2 focus-visible:outline-burnished-gold"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-canvas-warm-ivory border-t border-border-hairline px-6 py-4 space-y-2 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block font-semibold text-sm py-2.5 border-b border-border-hairline ${
                  link.active ? 'text-burnished-gold' : 'text-charcoal-ink hover:text-burnished-gold'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-3 bg-oxford-midnight hover:bg-burnished-gold text-on-primary font-semibold text-xs uppercase tracking-wider rounded-lg border-b-2 border-burnished-gold transition-colors"
                href="#consultation"
              >
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
