'use client';

import React, { useState } from 'react';
import { Video, Building2, CheckCircle2, X, Loader2, AlertCircle } from 'lucide-react';
import { FIRM_CONTACT, type PracticeCategoryValue } from '@/lib/firm-data';
import type { LockedQuotePayload } from './FeeEstimator';

interface ConsultationBookingProps {
  selectedCategory: PracticeCategoryValue | '';
  onChangeCategory: (category: PracticeCategoryValue | '') => void;
  lockedQuote: LockedQuotePayload | null;
  onClearLockedQuote: () => void;
}

type SessionDuration = '30' | '60';
type MeetingFormat = 'virtual' | 'chambers';

interface BookingReceipt {
  referenceId: string;
  fullName: string;
  legalCategory: string;
  preferredDate: string;
  preferredTime: string;
  sessionDuration: SessionDuration;
  meetingFormat: MeetingFormat;
}

export function ConsultationBooking({
  selectedCategory,
  onChangeCategory,
  lockedQuote,
  onClearLockedQuote,
}: ConsultationBookingProps) {
  const [sessionDuration, setSessionDuration] = useState<SessionDuration>('30');
  const [meetingFormat, setMeetingFormat] = useState<MeetingFormat>('virtual');

  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning');
  const [matterSummary, setMatterSummary] = useState('');
  const [confidentialityAck, setConfidentialityAck] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const legalCategory = selectedCategory;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!confidentialityAck) {
      setErrorMessage('Please confirm the confidentiality acknowledgment before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const summaryWithQuote = lockedQuote
        ? `[Fee Estimator Quote: ${lockedQuote.engagementLabel} · ${lockedQuote.disciplineLabel} · ${lockedQuote.tierTitle} (${lockedQuote.priceRange})]\n\n${matterSummary}`
        : matterSummary;

      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          emailAddress,
          phoneNumber,
          legalCategory,
          preferredDate,
          preferredTime,
          matterSummary: summaryWithQuote,
          sessionDuration,
          meetingFormat,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Could not submit consultation request.');
        setSubmitting(false);
        return;
      }

      const newReceipt: BookingReceipt = {
        referenceId: data.referenceId,
        fullName,
        legalCategory,
        preferredDate,
        preferredTime,
        sessionDuration,
        meetingFormat,
      };

      try {
        const prev = JSON.parse(localStorage.getItem('ema_recent_consultations') || '[]');
        localStorage.setItem(
          'ema_recent_consultations',
          JSON.stringify([newReceipt, ...prev].slice(0, 5))
        );
      } catch {
        // Ignore storage restrictions
      }

      setReceipt(newReceipt);
    } catch {
      setErrorMessage('Network error while submitting your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setFullName('');
    setEmailAddress('');
    setPhoneNumber('');
    setPreferredDate('');
    setMatterSummary('');
    setConfidentialityAck(false);
    setErrorMessage(null);
  };

  const whatsappConfirmUrl = receipt
    ? `https://wa.me/${FIRM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `Hello E. Mukabane & Associates, I have submitted consultation request ${receipt.referenceId} (${receipt.legalCategory}) for ${receipt.preferredDate}.`
      )}`
    : `https://wa.me/${FIRM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        'Hello E. Mukabane & Associates, I have just submitted a consultation form on your website.'
      )}`;

  return (
    <section
      className="py-14 md:py-16 bg-canvas-warm-ivory border-b border-border-hairline"
      id="consultation"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="font-bold text-[11px] tracking-[0.12em] uppercase text-burnished-gold block">
            TRANSPARENT CLIENT INTAKE
          </span>
          <h2 className="font-serif text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] font-semibold text-oxford-midnight tracking-tight">
            Book a Legal Consultation
          </h2>
          <p className="text-[15px] text-slate-muted leading-relaxed">
            Select your matter type, provide basic context, and reserve a dedicated session with our
            principal legal counsel.
          </p>
        </div>

        {/* Interactive Booking Card */}
        <div className="bg-surface-cream border border-border-hairline rounded-lg p-6 md:p-10 custom-shadow-float">
          {/* Locked-In Fee Estimator Banner */}
          {lockedQuote && !receipt && (
            <div className="mb-6 p-4 rounded-lg bg-canvas-warm-ivory border border-burnished-gold flex items-start justify-between gap-4">
              <div className="text-xs space-y-1">
                <div className="font-bold uppercase tracking-wider text-burnished-gold text-[11px]">
                  Attached Fee Estimator Configuration
                </div>
                <div className="font-semibold text-oxford-midnight">
                  {lockedQuote.disciplineLabel} · {lockedQuote.engagementLabel} ({lockedQuote.tierTitle})
                </div>
                <div className="text-slate-muted tabular-nums">
                  Indicative Investment: <strong className="text-oxford-midnight">{lockedQuote.priceRange}</strong> · Turnaround: {lockedQuote.turnaround}
                </div>
              </div>
              <button
                type="button"
                aria-label="Detach quote summary"
                onClick={onClearLockedQuote}
                className="p-1.5 text-slate-muted hover:text-oxford-midnight rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {!receipt ? (
            <>
              {/* Toggle Consultation Mode */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <div className="inline-flex p-1 bg-surface-container border border-border-hairline rounded-lg w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setSessionDuration('30')}
                    className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      sessionDuration === '30'
                        ? 'bg-oxford-midnight text-white shadow-xs'
                        : 'text-charcoal-ink hover:text-burnished-gold'
                    }`}
                  >
                    Initial Advisory (30 Mins)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSessionDuration('60')}
                    className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      sessionDuration === '60'
                        ? 'bg-oxford-midnight text-white shadow-xs'
                        : 'text-charcoal-ink hover:text-burnished-gold'
                    }`}
                  >
                    Comprehensive Strategy (60 Mins)
                  </button>
                </div>

                <div className="inline-flex p-1 bg-surface-container border border-border-hairline rounded-lg w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setMeetingFormat('virtual')}
                    className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      meetingFormat === 'virtual'
                        ? 'bg-oxford-midnight text-white shadow-xs'
                        : 'text-charcoal-ink hover:text-burnished-gold'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5 shrink-0" />
                    <span>Virtual (Meet / Zoom)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMeetingFormat('chambers')}
                    className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      meetingFormat === 'chambers'
                        ? 'bg-oxford-midnight text-white shadow-xs'
                        : 'text-charcoal-ink hover:text-burnished-gold'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>In-Person (Applewood Adams)</span>
                  </button>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-xs flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                      htmlFor="fullName"
                    >
                      FULL NAME / ENTITY *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Samuel Ochieng or Acme Creatives Ltd"
                      className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                      htmlFor="emailAddress"
                    >
                      DIRECT EMAIL ADDRESS *
                    </label>
                    <input
                      id="emailAddress"
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                      htmlFor="phoneNumber"
                    >
                      TELEPHONE / WHATSAPP (+254...) *
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+254 700 000 000"
                      className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                      htmlFor="legalCategory"
                    >
                      LEGAL PRACTICE CATEGORY *
                    </label>
                    <select
                      id="legalCategory"
                      required
                      value={legalCategory}
                      onChange={(e) =>
                        onChangeCategory(e.target.value as PracticeCategoryValue | '')
                      }
                      className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                    >
                      <option value="">Select practice area</option>
                      <option value="Sports Law">
                        Sports Law (Contracts, Transfers, Image Rights)
                      </option>
                      <option value="Entertainment & Media">
                        Entertainment, Media &amp; IP (Music, Film, Influencer Deals)
                      </option>
                      <option value="Commercial & Corporate">
                        Commercial &amp; Corporate (Incorporation, Governance)
                      </option>
                      <option value="Contract Review">
                        Contract Drafting &amp; Forensic Review
                      </option>
                      <option value="Employment Law">Employment &amp; Labour Law</option>
                      <option value="Property Conveyancing">
                        Property Conveyancing &amp; Leases
                      </option>
                      <option value="Other Advisory">Other Confidential Advisory</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                      htmlFor="preferredDate"
                    >
                      PREFERRED DATE *
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                      htmlFor="preferredTime"
                    >
                      PREFERRED TIME WINDOW (EAT) *
                    </label>
                    <select
                      id="preferredTime"
                      required
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                    >
                      <option value="Morning">Morning (09:00 - 12:00 EAT)</option>
                      <option value="Afternoon">Afternoon (14:00 - 17:00 EAT)</option>
                      <option value="Urgent">Urgent / Within 24 Hours</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    className="block font-bold text-[11px] tracking-[0.12em] uppercase text-charcoal-ink mb-1.5"
                    htmlFor="matterSummary"
                  >
                    CONFIDENTIAL BRIEF / MATTER SUMMARY *
                  </label>
                  <textarea
                    id="matterSummary"
                    rows={4}
                    required
                    value={matterSummary}
                    onChange={(e) => setMatterSummary(e.target.value)}
                    placeholder="Please outline the nature of the transaction, dispute, contract or question. Include key deadlines if applicable."
                    className="w-full px-4 py-3 bg-canvas-warm-ivory border border-border-hairline rounded-lg text-sm text-oxford-midnight focus:border-oxford-midnight focus:ring-1 focus:ring-burnished-gold focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="confidentialityAck"
                    type="checkbox"
                    checked={confidentialityAck}
                    onChange={(e) => setConfidentialityAck(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-border-hairline text-burnished-gold focus:ring-burnished-gold"
                  />
                  <label
                    className="text-xs text-slate-muted leading-relaxed cursor-pointer"
                    htmlFor="confidentialityAck"
                  >
                    I understand that submitting this enquiry does not create a formal
                    advocate-client relationship until mutually agreed in writing. All submitted
                    information remains protected under legal confidentiality standards.
                  </label>
                </div>

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full md:w-auto px-10 py-4 bg-oxford-midnight hover:bg-burnished-gold disabled:opacity-60 text-on-primary text-xs font-bold tracking-wider uppercase rounded-lg border-b-2 border-burnished-gold shadow transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Registering Consultation Request...</span>
                      </>
                    ) : (
                      <span>Submit Matter for Review &amp; Scheduling</span>
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="p-6 md:p-8 bg-canvas-warm-ivory border-2 border-burnished-gold rounded-lg text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-burnished-gold mx-auto" />
              <div className="space-y-1">
                <div className="text-[11px] font-bold tracking-widest uppercase text-burnished-gold tabular-nums">
                  MATTER REFERENCE: {receipt.referenceId}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-oxford-midnight">
                  Consultation Request Received
                </h3>
              </div>
              <p className="text-[15px] text-charcoal-ink max-w-lg mx-auto leading-relaxed">
                Thank you, <strong>{receipt.fullName}</strong>. Our chambers team has logged your{' '}
                <strong>{receipt.sessionDuration}-minute</strong>{' '}
                {receipt.meetingFormat === 'virtual' ? 'virtual' : 'in-person'} request for{' '}
                <strong>{receipt.legalCategory}</strong> on{' '}
                <span className="tabular-nums">{receipt.preferredDate}</span> ({receipt.preferredTime}{' '}
                EAT) and will respond within 12 hours with confirmation details.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  className="inline-flex items-center text-xs font-semibold text-burnished-gold underline"
                  href={whatsappConfirmUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Fast-track via WhatsApp ({FIRM_CONTACT.phoneDisplay})
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-xs font-semibold text-oxford-midnight border border-border-hairline rounded-lg hover:bg-surface-cream transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Legal Disclosure Notice */}
        <div className="mt-6 text-center text-xs text-slate-muted">
          <p>
            E. Mukabane &amp; Associates Advocates is regulated by the Law Society of Kenya under the
            Advocates Act (Cap 16).
          </p>
        </div>
      </div>
    </section>
  );
}
