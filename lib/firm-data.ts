export const FIRM_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDYtmjh6QmzH_Uatzm4Q67OuAS_v8UTRx51EA3zpRcjsH-YBuB8sm1drk-FB88TNVdOqMosEBg_JDMZ1oUvrLZ2TiuTS5Kt98rBP65HYhwm5to166dEFDKU70ajFneeLxzujI3gZ98IswFYC4Hpr9rvafBYyoHhwJ2IKwuLl0YNL8VXtMVeb5MWZCg78g2GKvLncjO5TCOOB8CEd1EY2fC6GBPuFIg4MQH9xIUqdzr2ug',
  heroChambers:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD57RlCnBdzWwzRol9opAMqEkL7eKtE4ZgXGZMv1hJMLbJo6UlXpCdlY2PnJAiJTbTarBn8a0pB_Iscb_F-b4ZspwX5qs8Et2FfQ9nDKo82kItFpFyFTF19SEsc7j4-lt2odXFSIypx8Z1M9HVX1ONkzEo9SwFlN9jydW5jvbDng1KD9IwBzz6kH_5vjLvckLDZTtF15StctSx050X9d2GwQvhVsJVjaxdNOZQ-7nMp',
  principalPortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC7H35TrrnvcjYat1xKw_3p-ErKDrzMW4or5WTZEk-wJoR46J3bGnf6k1jFJQf5Bf6vhHCbP8YllACjDcj3CzhznhSrvm7FO9782iA7z3rKqcatgssiGoEFQ5UUtoLLs-PLF_nnxxvEFMwlIZmO5jdlOdjhqHFbwLDFXaQAKFSzj3BVUagwU1nsOLJeavNF8pst9QwbeFlJDkf0O66xAcrrBv29ynT2epyevrE6bQrLeA4sAte_vs4caA',
  nairobiCityscape:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCD4psTX0rRKGWDJnqIH4zPgWCMiKy6do3lBnYDWZibYkBWxwsPMF9pnEqj5Y0OkGm21P3ZYRUt8xkKR7Xb6lW0V86x4yx7bHE-BRlhaHWgo8LwQgLowN78ODXy_zwuYYtfiQqEUmHnxLp_ggasgSX2jA9vFU5WQ5onyAwzvMPmWGZj_SvFVAmDzDnoJeAradPwBX_xTvlhZb7wHTr6ca8YUZqS62p7AP6jvFffyxei',
};

export const FIRM_CONTACT = {
  phoneDisplay: '+254 739 969 757',
  phoneHref: 'tel:+254739969757',
  email: 'mukabanelaw@gmail.com',
  whatsappNumber: '254739969757',
  addressShort: 'Applewood Adams, 10th Floor, Ngong Rd, Nairobi',
  addressFull: '10th Floor, Applewood Adams Building, Ngong Road, P.O. Box 105414–00101, Nairobi, Kenya',
  mapsUrl: 'https://maps.google.com/?q=Applewood+Adams+Ngong+Road+Nairobi',
  instagramUrl: 'https://www.instagram.com/mukabane_law',
};

export type PracticeCategoryValue =
  | 'Sports Law'
  | 'Entertainment & Media'
  | 'Commercial & Corporate'
  | 'Contract Review'
  | 'Employment Law'
  | 'Property Conveyancing'
  | 'Other Advisory';

export interface PracticeArea {
  id: string;
  iconName: 'trophy' | 'film' | 'building' | 'contract' | 'briefcase' | 'landmark';
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  consultationCategory: PracticeCategoryValue;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'sports',
    iconName: 'trophy',
    kicker: 'ATHLETICS & GOVERNANCE',
    title: 'Sports Law',
    description:
      'We provide strategic legal support to athletes, sports clubs, coaches, agents, academies, and sports organizations. From player contracts and sponsorship agreements to image rights, governance, and dispute resolution.',
    highlights: [
      'Player Contracts & Transfer Protocols',
      'Endorsement & Boot Deal Negotiations',
      'Sports Arbitration & Disciplinary Tribunals',
    ],
    ctaLabel: 'Schedule Sports Consultation',
    consultationCategory: 'Sports Law',
  },
  {
    id: 'ip',
    iconName: 'film',
    kicker: 'CREATIVE INTELLECTUAL ASSETS',
    title: 'Entertainment, Media & IP Law',
    description:
      'We help creators, entertainers, influencers, production companies, and brands protect their creative work and commercial interests through robust copyright, trademark filing, licensing, and talent deals.',
    highlights: [
      'Influencer Brand Ambassador Agreements',
      'Music, Film & Script Rights Licensing',
      'Kenya Copyright Board (KECOBO) Registration',
    ],
    ctaLabel: 'Protect Your IP',
    consultationCategory: 'Entertainment & Media',
  },
  {
    id: 'corporate',
    iconName: 'building',
    kicker: 'ENTERPRISE ARCHITECTURE',
    title: 'Commercial & Corporate Law',
    description:
      'We advise startups, businesses, and organizations on the legal matters that drive growth: company incorporation, corporate governance, shareholder agreements, regulatory compliance, and restructuring.',
    highlights: [
      'Entity Formation & Shareholder Pacts',
      'Regulatory Compliance & Secretarial Filings',
      'Cross-Border Commercial Transactions',
    ],
    ctaLabel: 'Book Corporate Advisory',
    consultationCategory: 'Commercial & Corporate',
  },
  {
    id: 'contracts',
    iconName: 'contract',
    kicker: 'RISK MITIGATION',
    title: 'Contract Drafting & Review',
    description:
      'Forensic analysis of complex commercial contracts, MOUs, NDAs, agency terms, and distribution agreements to ensure liability containment and enforceable protection.',
    highlights: [
      'Indemnity & Termination Risk Audits',
      'Bespoke Vendor & Supplier Service Contracts',
      'Pre-Signing Redlining & Advisory Briefs',
    ],
    ctaLabel: 'Submit Contract for Review',
    consultationCategory: 'Contract Review',
  },
  {
    id: 'employment',
    iconName: 'briefcase',
    kicker: 'HUMAN CAPITAL & LABOUR',
    title: 'Employment & Labour Law',
    description:
      'Advising both employers and executives on Employment Act compliance, workplace discrimination, non-competes, executive severance, and internal dispute hearings.',
    highlights: [
      'Executive Service Agreements & Restraints',
      'Statutory Employment Manuals & Policies',
      'Redundancy & Unfair Termination Counsel',
    ],
    ctaLabel: 'Employment Counsel',
    consultationCategory: 'Employment Law',
  },
  {
    id: 'property',
    iconName: 'landmark',
    kicker: 'REAL ESTATE TRANSACTIONS',
    title: 'Property & Conveyancing',
    description:
      'Meticulous real estate title verification, Ardhisasa due diligence, commercial lease drafting, charges, and transfers of title across Nairobi and Kenyan metropolitan hubs.',
    highlights: [
      'Title Search & Land Registry Verification',
      'Commercial Office & Retail Leases',
      'Sale & Transfer of Freehold / Leasehold Assets',
    ],
    ctaLabel: 'Initiate Conveyance Review',
    consultationCategory: 'Property Conveyancing',
  },
];

export interface ClientSegment {
  iconName: 'medal' | 'mic' | 'music' | 'rocket' | 'store' | 'shield';
  title: string;
  description: string;
}

export const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    iconName: 'medal',
    title: 'Athletes & Sports Clubs',
    description:
      'Footballers, track athletes, rugby clubs, sports academies, and governing bodies navigating transfer terms, image licensing, and federation disciplinary hearings.',
  },
  {
    iconName: 'mic',
    title: 'Content Creators & Influencers',
    description:
      'YouTubers, TikTok creators, podcasters, and digital talent seeking fair compensation terms, copyright safeguarding, and protection against one-sided brand partnerships.',
  },
  {
    iconName: 'music',
    title: 'Producers & Entertainers',
    description:
      'Recording artists, film directors, sound engineers, production studios, and talent agencies managing synchronisation rights and distributor revenue sharing.',
  },
  {
    iconName: 'rocket',
    title: 'Startups & Emerging Founders',
    description:
      'Fintech, agritech, and creative-tech ventures requiring foundational shareholder agreements, IP assignment agreements, and pre-seed regulatory navigation.',
  },
  {
    iconName: 'store',
    title: 'Established SMEs & Brands',
    description:
      'Growing Kenyan corporations requiring fractional general counsel, commercial supplier contracts, trademark defense, and employment policy standardisation.',
  },
  {
    iconName: 'shield',
    title: 'Executives & Private Clients',
    description:
      'Corporate leaders, founders, and families requiring bespoke advice on executive service terminations, property acquisitions, and succession structures.',
  },
];

export type EngagementType = 'fixed' | 'retainer' | 'dispute';
export type DisciplineKey = 'sports' | 'ip' | 'corporate' | 'contracts';
export type CurrencyCode = 'KES' | 'USD';

export interface FeeTierConfig {
  title: string;
  subtitle: string;
  badgeDesc: string;
  kesMin: number;
  kesMax: number;
  usdMin: number;
  usdMax: number;
  turnaround: string;
  billedNote: string;
  deliverables: string[];
}

export interface DisciplineConfig {
  key: DisciplineKey;
  label: string;
  sublabel: string;
  consultationCategory: PracticeCategoryValue;
}

export const ESTIMATOR_DISCIPLINES: DisciplineConfig[] = [
  {
    key: 'sports',
    label: 'Sports & Athletics',
    sublabel: 'Player contracts, transfer vetting & deals',
    consultationCategory: 'Sports Law',
  },
  {
    key: 'ip',
    label: 'Entertainment & IP',
    sublabel: 'Brand endorsements, KECOBO & sync',
    consultationCategory: 'Entertainment & Media',
  },
  {
    key: 'corporate',
    label: 'Commercial & Corporate',
    sublabel: 'Company formation, SHA & governance',
    consultationCategory: 'Commercial & Corporate',
  },
  {
    key: 'contracts',
    label: 'Contract Audit & Review',
    sublabel: 'Forensic redlining, NDAs & vendor pacts',
    consultationCategory: 'Contract Review',
  },
];

export const ESTIMATOR_MATRIX: Record<EngagementType, Record<DisciplineKey, [FeeTierConfig, FeeTierConfig, FeeTierConfig]>> = {
  fixed: {
    sports: [
      {
        title: 'Standard Routine',
        subtitle: 'Single club contract or endorsement audit',
        badgeDesc: 'Standard Routine Scope',
        kesMin: 45000,
        kesMax: 85000,
        usdMin: 350,
        usdMax: 650,
        turnaround: '48 – 72 Business Hours (Priority Review)',
        billedNote: 'One-off fee fixed upon document scope confirmation',
        deliverables: [
          'Principal Advocate Contract Review & Tracked Redlines',
          'Executive Advisory Risk Brief & Image Rights Audit',
          'Turnaround within 48 to 72 Business Hours',
          'Direct WhatsApp & Encrypted Call Advisory Access',
          'Post-Execution Advocate Advisory Debrief (30 Mins)',
        ],
      },
      {
        title: 'Multi-Party Negotiation',
        subtitle: 'Transfer protocols, boot deals & redlines',
        badgeDesc: 'Negotiated Transfer & Endorsement',
        kesMin: 95000,
        kesMax: 165000,
        usdMin: 730,
        usdMax: 1270,
        turnaround: '3 – 5 Business Days (Transfer Window Expedited)',
        billedNote: 'Covers up to 3 negotiation rounds with counterparty counsel',
        deliverables: [
          'Full Player/Agent Contract Drafting & Counter-Proposals',
          'Federation & FIFA/FKF Regulatory Compliance Check',
          'Image Rights & Commercial Split Carve-Out Schedule',
          'Direct Advocate Representation in 2 Deal Calls',
          'Final Execution Pack & Stamp Duty Guidance',
        ],
      },
      {
        title: 'Bespoke Structuring',
        subtitle: 'Academy formation, international transfer',
        badgeDesc: 'Cross-Border & Multi-Entity',
        kesMin: 185000,
        kesMax: 350000,
        usdMin: 1420,
        usdMax: 2700,
        turnaround: '5 – 8 Business Days (Comprehensive Mandate)',
        billedNote: 'Tailored ARO Phase Billing upon formal instruction',
        deliverables: [
          'International Transfer & Dual-Jurisdiction Tax/IP Structuring',
          'Sports Academy or Club Governance Constitution & By-Laws',
          'Multi-Sponsor Portfolio Harmonization & Exclusivity Guardrails',
          'Dedicated Senior Counsel Access Throughout Closing',
          '90-Day Post-Signing Compliance Check-In',
        ],
      },
    ],
    ip: [
      {
        title: 'Standard Routine',
        subtitle: 'Influencer brand deal or KECOBO filing',
        badgeDesc: 'Creator & Copyright Protection',
        kesMin: 35000,
        kesMax: 65000,
        usdMin: 270,
        usdMax: 500,
        turnaround: '48 – 72 Business Hours (Campaign Ready)',
        billedNote: 'One-off fee excluding statutory KIPI / KECOBO filing disbursements',
        deliverables: [
          'Brand Ambassador / Influencer Agreement Redline & Perpetuity Audit',
          'Usage Rights, Whitelisting & Exclusivity Term Capping',
          'KECOBO Copyright or KIPI Trademark Search Brief',
          'Payment Milestone & Kill-Fee Protection Clauses',
          '30-Minute Creator Strategy Debrief',
        ],
      },
      {
        title: 'Multi-Party Negotiation',
        subtitle: 'Music master/sync licensing or talent agency pact',
        badgeDesc: 'Catalog & Production Licensing',
        kesMin: 75000,
        kesMax: 145000,
        usdMin: 580,
        usdMax: 1120,
        turnaround: '3 – 5 Business Days',
        billedNote: 'Covers bespoke licensing schedule and split-sheet drafting',
        deliverables: [
          'Bespoke Master, Publishing & Synchronisation Licensing Agreement',
          'Producer / Featured Artist Split-Sheet & Royalty Waterfall',
          'Counterparty Counsel Redline Negotiations (Up to 3 Rounds)',
          'MCSK / PRISK / KAMP Collective Management Alignment Check',
          'Execution Briefing Memo for Management Team',
        ],
      },
      {
        title: 'Bespoke Structuring',
        subtitle: 'Film production slate or multi-territory IP portfolio',
        badgeDesc: 'Studio & Full Portfolio Architecture',
        kesMin: 160000,
        kesMax: 320000,
        usdMin: 1230,
        usdMax: 2460,
        turnaround: '7 – 10 Business Days',
        billedNote: 'Phased production/portfolio milestone billing per ARO',
        deliverables: [
          'End-to-End Film/Series Chain of Title & Option Agreements',
          'Cast, Crew, Director & Location Release Suite',
          'Regional East Africa Trademark & Brand Portfolio Filing Strategy',
          'Investor Financing & Revenue Recoupment Waterfall',
          'Ongoing Distribution Agreement Audit',
        ],
      },
    ],
    corporate: [
      {
        title: 'Standard Routine',
        subtitle: 'Private company incorporation & CR12 setup',
        badgeDesc: 'Foundational Entity Setup',
        kesMin: 55000,
        kesMax: 95000,
        usdMin: 425,
        usdMax: 730,
        turnaround: '5 – 7 Business Days (eCitizen Registry Dependent)',
        billedNote: 'Professional fees; statutory BRS disbursements itemized separately',
        deliverables: [
          'Name Reservation, Articles of Association & BRS Incorporation',
          'Founders Equity Split & Vesting Term Sheet Review',
          'Beneficial Ownership Register & Initial Statutory Filings',
          'Standard Commercial NDA & Client Service Template',
          'Corporate Governance Onboarding Briefing',
        ],
      },
      {
        title: 'Multi-Party Negotiation',
        subtitle: 'Shareholders agreement (SHA) & seed round',
        badgeDesc: 'Co-Founder & Investor Structuring',
        kesMin: 130000,
        kesMax: 240000,
        usdMin: 1000,
        usdMax: 1850,
        turnaround: '5 – 8 Business Days',
        billedNote: 'Fixed scope covering drafting and up to 2 cap-table revisions',
        deliverables: [
          'Bespoke Shareholders Agreement & Drag/Tag-Along Protections',
          'IP Assignment Deeds from Founders & Contractors to Company',
          'Board Composition, Reserved Matters & Deadlock Resolution',
          'SAFE / Convertible Note or Seed Subscription Review',
          'Joint Founders & Investor Alignment Call',
        ],
      },
      {
        title: 'Bespoke Structuring',
        subtitle: 'Cross-border expansion, M&A or group restructure',
        badgeDesc: 'Enterprise & Cross-Border Mandate',
        kesMin: 280000,
        kesMax: 550000,
        usdMin: 2150,
        usdMax: 4230,
        turnaround: '10 – 15 Business Days',
        billedNote: 'Scoped in accordance with Advocates Remuneration Order transaction value',
        deliverables: [
          'Full Legal Due Diligence Report & Risk Mitigation Matrix',
          'Share Purchase / Asset Transfer & Holding Structure Design',
          'CMA / CAK / Sector Regulatory Clearance Strategy',
          'Multi-Jurisdiction East Africa Subsidiary Playbook',
          'Closing Binder & Post-Completion Secretarial Filings',
        ],
      },
    ],
    contracts: [
      {
        title: 'Standard Routine',
        subtitle: 'Single agreement audit up to 12 pages',
        badgeDesc: 'Focused Forensic Review',
        kesMin: 25000,
        kesMax: 50000,
        usdMin: 195,
        usdMax: 385,
        turnaround: '24 – 48 Business Hours',
        billedNote: 'Fixed per-document fee confirmed upon page count inspection',
        deliverables: [
          'Clause-by-Clause Risk Redline & Liability Audit',
          'Indemnity, Termination & Payment Protection Fixes',
          'Plain-English Executive Risk Summary Memo',
          '24 to 48 Hour Priority Turnaround',
          '20-Minute Walkthrough Call Before Signing',
        ],
      },
      {
        title: 'Multi-Party Negotiation',
        subtitle: 'Bespoke drafting + counterparty negotiations',
        badgeDesc: 'Custom Contract & Redline Rounds',
        kesMin: 65000,
        kesMax: 120000,
        usdMin: 500,
        usdMax: 925,
        turnaround: '3 – 5 Business Days',
        billedNote: 'Includes original drafting and up to 3 negotiation turns',
        deliverables: [
          'Bespoke Master Service, Agency, or Distribution Agreement',
          'NCIA Arbitration & Kenyan Law Governing Clause Calibration',
          'Intellectual Property Ownership & Confidentiality Shielding',
          'Direct Advocate-to-Advocate Redline Resolution',
          'Clean Execution Copy Ready for E-Signature',
        ],
      },
      {
        title: 'Bespoke Structuring',
        subtitle: 'Commercial contract suite (5+ core templates)',
        badgeDesc: 'Enterprise Playbook Suite',
        kesMin: 150000,
        kesMax: 290000,
        usdMin: 1150,
        usdMax: 2230,
        turnaround: '7 – 10 Business Days',
        billedNote: 'Complete suite tailored to business operational model',
        deliverables: [
          '5 Custom Operational Agreements (MSA, SLA, NDA, Vendor, Employment)',
          'Internal Deal-Desk Fallback Clauses & Approval Matrix',
          'Data Protection Act (Kenya) Privacy & DPA Schedules',
          'Team Training Session on Contract Negotiation Guardrails',
          '60-Day Template Refinement Support',
        ],
      },
    ],
  },
  retainer: {
    sports: [
      {
        title: 'Athlete Shield',
        subtitle: 'Individual athlete / coach ongoing counsel',
        badgeDesc: 'Monthly Talent Counsel',
        kesMin: 45000,
        kesMax: 65000,
        usdMin: 350,
        usdMax: 500,
        turnaround: '24-Hour Priority Response SLA',
        billedNote: 'Billed monthly · Minimum 3-month seasonal engagement',
        deliverables: [
          'Up to 3 Contract or Endorsement Reviews per Month',
          '24-Hour Urgent Turnaround During Transfer Windows',
          'Ongoing Image Rights Monitoring & Cease-and-Desist Notices',
          'Monthly 60-Minute Strategy & Compliance Check-In',
          'Direct WhatsApp Line to Principal Counsel',
        ],
      },
      {
        title: 'Club & Academy Counsel',
        subtitle: 'Sports clubs, academies & management agencies',
        badgeDesc: 'Fractional Sports Legal Dept',
        kesMin: 110000,
        kesMax: 175000,
        usdMin: 850,
        usdMax: 1350,
        turnaround: 'Same-Day Business Hours SLA',
        billedNote: 'Billed monthly · Predictable operational legal budget',
        deliverables: [
          'Unlimited Standard Player, Coach & Staff Agreement Templates',
          'Federation Compliance, Safeguarding & Disciplinary Advisory',
          'Sponsor & Kit Partner Negotiation Support',
          'Quarterly Governance & Board Audit Support',
          '20% Preferential Rate on External Tribunal Representation',
        ],
      },
      {
        title: 'Federation & Enterprise',
        subtitle: 'Governing bodies, leagues & multi-sport groups',
        badgeDesc: 'Institutional Fractional Counsel',
        kesMin: 220000,
        kesMax: 360000,
        usdMin: 1700,
        usdMax: 2770,
        turnaround: 'Dedicated 4-Hour Executive SLA',
        billedNote: 'Billed monthly or quarterly · Custom SLA schedule',
        deliverables: [
          'Dedicated Principal Advocate Attending Monthly Executive Meetings',
          'Broadcast, Media & League-Wide Sponsorship Deal Structuring',
          'Anti-Doping, Integrity & Arbitration Protocol Governance',
          'Employment, HR & Vendor Contract Portfolio Oversight',
          'Priority Representation Before SDT & International Bodies',
        ],
      },
    ],
    ip: [
      {
        title: 'Creator Essentials',
        subtitle: 'Solo influencers, artists & podcasters',
        badgeDesc: 'Monthly Creator Protection',
        kesMin: 35000,
        kesMax: 55000,
        usdMin: 270,
        usdMax: 425,
        turnaround: '24 – 36 Hour Campaign SLA',
        billedNote: 'Billed monthly · Cancel or scale with 30 days notice',
        deliverables: [
          'Up to 4 Brand Sponsorship / Campaign Contract Reviews Monthly',
          'Rapid Perpetuity & Exclusivity Clause Redlining',
          'Unauthorized Re-Use & Content Takedown Enforcement',
          'Monthly Royalty & Tax-Structuring Legal Check-In',
          'Direct WhatsApp Deal Desk Access',
        ],
      },
      {
        title: 'Agency & Label Growth',
        subtitle: 'Talent agencies, studios & record labels',
        badgeDesc: 'Fractional Media Counsel',
        kesMin: 95000,
        kesMax: 160000,
        usdMin: 730,
        usdMax: 1230,
        turnaround: 'Same-Day Campaign Clearance',
        billedNote: 'Billed monthly · Covers full active roster templates',
        deliverables: [
          'Management, Recording, Publishing & Licensing Deal Drafting',
          'Ongoing KIPI Trademark & KECOBO Portfolio Filings Management',
          'Client Campaign Clearance & Advertising Standards Compliance',
          'Contractor & Production Crew IP Assignment Governance',
          'Priority Dispute Escalation & Demand Letters',
        ],
      },
      {
        title: 'Media Network',
        subtitle: 'Production houses, broadcasters & streaming platforms',
        badgeDesc: 'Enterprise Media & IP Retainer',
        kesMin: 210000,
        kesMax: 340000,
        usdMin: 1615,
        usdMax: 2615,
        turnaround: 'Dedicated Pre-Broadcast Clearance',
        billedNote: 'Billed monthly · Tailored to slate volume',
        deliverables: [
          'Pre-Broadcast Defamation, Privacy & Clearance Vetting',
          'Multi-Territory Content Licensing & Co-Production Pacts',
          'Executive Talent, Showrunner & Commissioning Agreements',
          'Data Protection & Digital Platform Terms Compliance',
          'Board-Level IP Valuation & Risk Reporting',
        ],
      },
    ],
    corporate: [
      {
        title: 'Startup Fractional',
        subtitle: 'Early-stage founders & creative-tech ventures',
        badgeDesc: 'Growth-Stage Legal Partner',
        kesMin: 60000,
        kesMax: 95000,
        usdMin: 460,
        usdMax: 730,
        turnaround: '24 – 48 Hour Turnaround',
        billedNote: 'Billed monthly · Built for Seed to Series A velocity',
        deliverables: [
          'Ongoing Commercial Contract Drafting & Customer MSA Updates',
          'Employment Agreements, ESOP & HR Policy Governance',
          'Board Minutes, Cap-Table & Statutory BRS Compliance',
          'Monthly 90-Minute Leadership Legal Clinic',
          'Investor Data Room Readiness Maintenance',
        ],
      },
      {
        title: 'SME General Counsel',
        subtitle: 'Established Kenyan businesses (15–75 staff)',
        badgeDesc: 'Outsourced Legal Department',
        kesMin: 135000,
        kesMax: 220000,
        usdMin: 1040,
        usdMax: 1690,
        turnaround: 'Same-Day Business Hours SLA',
        billedNote: 'Billed monthly · Replaces full-time in-house overhead',
        deliverables: [
          'Full Commercial Supplier, Lease & Distribution Contract Desk',
          'Employment Act Compliance, Disciplinary & Severance Advisory',
          'ODPC Data Protection & Sector Regulatory Filings',
          'Debt Recovery Demand Letters & Pre-Litigation Settlement',
          'Quarterly Executive Risk & Compliance Audit',
        ],
      },
      {
        title: 'Corporate Group',
        subtitle: 'Multi-entity corporations & regional groups',
        badgeDesc: 'Board & Multi-Subsidiary Retainer',
        kesMin: 260000,
        kesMax: 450000,
        usdMin: 2000,
        usdMax: 3460,
        turnaround: 'Dedicated 4-Hour Executive SLA',
        billedNote: 'Billed monthly or quarterly · Cross-border EAC coverage',
        deliverables: [
          'Principal Advocate Attendance at Board & Risk Committees',
          'Regional East Africa Joint Ventures & Commercial Structuring',
          'High-Value Procurement, Banking & Facility Reviews',
          'Executive Employment, Non-Compete & Succession Governance',
          'Preferred Litigation & Arbitration Retainer Credits',
        ],
      },
    ],
    contracts: [
      {
        title: 'Deal Desk Lite',
        subtitle: 'Up to 6 contract reviews/redlines per month',
        badgeDesc: 'Predictable Review Velocity',
        kesMin: 50000,
        kesMax: 80000,
        usdMin: 385,
        usdMax: 615,
        turnaround: '24 – 48 Hour Redline Turnaround',
        billedNote: 'Billed monthly · Unused review credits roll over 30 days',
        deliverables: [
          'Up to 6 Inbound/Outbound Contract Audits Monthly',
          'Tracked Redlines + Executive Risk Brief on Every Document',
          'Standard NDA & Amendment Drafting Included',
          'Direct WhatsApp Clarification with Reviewing Advocate',
          'Quarterly Contract Risk Pattern Summary',
        ],
      },
      {
        title: 'Commercial Deal Desk',
        subtitle: 'Up to 15 agreements + live vendor negotiations',
        badgeDesc: 'High-Volume Commercial Desk',
        kesMin: 120000,
        kesMax: 195000,
        usdMin: 925,
        usdMax: 1500,
        turnaround: 'Same-Day Priority Queue',
        billedNote: 'Billed monthly · Includes live negotiation calls',
        deliverables: [
          'Up to 15 Monthly Contract Audits & Bespoke Amendments',
          'Live Advocate Participation on Counterparty Negotiation Calls',
          'Custom Clause Playbook & Sales Team Fallback Guidelines',
          'Contract Renewal, Notice & Liability Tracking Log',
          'Priority Escalation for Breached Agreements',
        ],
      },
      {
        title: 'Enterprise Procurement',
        subtitle: 'Unlimited operational review & template governance',
        badgeDesc: 'Full-Scale Contract Operations',
        kesMin: 240000,
        kesMax: 380000,
        usdMin: 1850,
        usdMax: 2925,
        turnaround: '4-Hour Urgent Deal SLA',
        billedNote: 'Billed monthly · Tailored to enterprise procurement teams',
        deliverables: [
          'High-Volume Vendor, SaaS, Enterprise & Distribution Reviews',
          'Cross-Border Tax, Indemnity & Governing Law Calibration',
          'Annual Full Refresh of Corporate Agreement Suite',
          'Dedicated Senior Advocate & Associate Pod',
          'Pre-Dispute Breach Notices & Settlement Strategy',
        ],
      },
    ],
  },
  dispute: {
    sports: [
      {
        title: 'Disciplinary & Grievance',
        subtitle: 'Club hearings, unpaid wages & breach notices',
        badgeDesc: 'Pre-Tribunal & Demand Action',
        kesMin: 55000,
        kesMax: 110000,
        usdMin: 425,
        usdMax: 845,
        turnaround: '24 – 48 Hours Urgent Filing Assessment',
        billedNote: 'Initial dispute brief, statutory demand & hearing prep',
        deliverables: [
          'Evidentiary Case Assessment & Contractual Breach Audit',
          'Formal Statutory Demand & Without-Prejudice Settlement Offer',
          'Written Submissions for Club or Federation Disciplinary Panel',
          'Negotiated Termination / Salary Arrears Recovery Plan',
          'Tribunal Readiness Risk Matrix',
        ],
      },
      {
        title: 'Sports Tribunal (SDT / FKF)',
        subtitle: 'Sports Disputes Tribunal or federation arbitration',
        badgeDesc: 'Formal Tribunal Representation',
        kesMin: 150000,
        kesMax: 320000,
        usdMin: 1150,
        usdMax: 2460,
        turnaround: 'Immediate Filing Strategy (Within 48 Hours)',
        billedNote: 'ARO-compliant brief fee; hearing attendances itemized transparently',
        deliverables: [
          'Statement of Claim / Defence & Witness Statement Preparation',
          'Urgent Interim Stay or Player Clearance Applications',
          'Oral Advocacy Before the Sports Disputes Tribunal (SDT)',
          'Federation Regulatory & FIFA DRC Procedural Alignment',
          'Post-Award Enforcement & Settlement Structuring',
        ],
      },
      {
        title: 'International / CAS Mandate',
        subtitle: 'High-stakes international federation & CAS disputes',
        badgeDesc: 'Cross-Border Sports Arbitration',
        kesMin: 380000,
        kesMax: 750000,
        usdMin: 2925,
        usdMax: 5770,
        turnaround: 'Strict Appeal Window Mobilization',
        billedNote: 'Phased arbitration fee structure per stage of proceedings',
        deliverables: [
          'Urgent Appeal Brief & Jurisdictional Evaluation (FIFA / CAS)',
          'Comprehensive Evidentiary Record & Quantum Calculations',
          'Coordination with International Co-Counsel Where Required',
          'Full Written Pleadings & Oral Hearing Preparation',
          'Award Recognition & Cross-Border Recovery Strategy',
        ],
      },
    ],
    ip: [
      {
        title: 'Infringement & Takedown',
        subtitle: 'Unauthorized image use, piracy or cease & desist',
        badgeDesc: 'Rapid IP Enforcement',
        kesMin: 40000,
        kesMax: 85000,
        usdMin: 310,
        usdMax: 655,
        turnaround: '24 – 48 Hours Cease & Desist Dispatch',
        billedNote: 'Covers forensic evidence preservation, demand & negotiation',
        deliverables: [
          'Copyright / Image Rights Infringement Audit & Evidence Log',
          'Formal Cease-and-Desist Demand & Licensing Compensation Claim',
          'Platform DMCA / Meta / YouTube Rights Escalation Filings',
          'Negotiated Retroactive Licensing Fee Settlement',
          'Public Statement & Brand Reputation Guardrails',
        ],
      },
      {
        title: 'Opposition & Mediation',
        subtitle: 'Trademark oppositions & royalty accounting disputes',
        badgeDesc: 'KIPI / KECOBO & Mediation',
        kesMin: 120000,
        kesMax: 250000,
        usdMin: 925,
        usdMax: 1925,
        turnaround: '3 – 5 Business Days Filing Prep',
        billedNote: 'Scoped per opposition proceeding or structured mediation',
        deliverables: [
          'KIPI Trademark Opposition / Expungement Pleadings',
          'Royalty & Revenue-Share Audit Demand Notices',
          'Mediation Position Paper & Principal Advocate Attendance',
          'Settlement Deed with Enforceable IP Assignment/Release',
          'Future Portfolio Enforcement Recommendations',
        ],
      },
      {
        title: 'High Court IP Litigation',
        subtitle: 'Urgent injunctions, passing off & damages claims',
        badgeDesc: 'Commercial & IP Court Action',
        kesMin: 280000,
        kesMax: 580000,
        usdMin: 2150,
        usdMax: 4460,
        turnaround: 'Urgent Injunction Filing Within 48 – 72 Hours',
        billedNote: 'Governed by Advocates Remuneration Order (Schedule 6)',
        deliverables: [
          'Certificate of Urgency & Interim Injunction Application',
          'Plaint, Affidavits & Forensic IP Valuation Support',
          'High Court Commercial & Tax Division Advocacy',
          'Anton Piller / Evidence Preservation Strategy if Applicable',
          'Full Trial & Appellate Readiness Briefs',
        ],
      },
    ],
    corporate: [
      {
        title: 'Pre-Litigation Advisory',
        subtitle: 'Shareholder deadlock & breach demand strategy',
        badgeDesc: 'Early Commercial Resolution',
        kesMin: 65000,
        kesMax: 130000,
        usdMin: 500,
        usdMax: 1000,
        turnaround: '48 – 72 Business Hours',
        billedNote: 'Covers legal opinion, demand notice & settlement negotiation',
        deliverables: [
          'Written Legal Opinion on Contractual & Statutory Exposure',
          'Formal Demand / Notice of Default Under Kenyan Law',
          'Structured Without-Prejudice Settlement Conference',
          'Draft Settlement & Mutual Release Deed',
          'Litigation Cost-Benefit & Recovery Assessment',
        ],
      },
      {
        title: 'NCIA / Commercial Arbitration',
        subtitle: 'Private commercial arbitration & mediation',
        badgeDesc: 'Alternative Dispute Resolution',
        kesMin: 195000,
        kesMax: 420000,
        usdMin: 1500,
        usdMax: 3230,
        turnaround: '5 – 7 Business Days Notice of Arbitration',
        billedNote: 'Excludes arbitral tribunal administrative fees',
        deliverables: [
          'Notice of Arbitration & Arbitrator Appointment Strategy',
          'Statement of Claim / Defence & Documentary Bundles',
          'Witness Examination & Oral Hearing Representation',
          'Interim Measures of Protection Applications',
          'High Court Recognition & Enforcement of Arbitral Award',
        ],
      },
      {
        title: 'Complex Commercial Suit',
        subtitle: 'High Court shareholder, insolvency or contract litigation',
        badgeDesc: 'High Court Commercial Defense',
        kesMin: 350000,
        kesMax: 850000,
        usdMin: 2690,
        usdMax: 6540,
        turnaround: 'Priority Case Intake Within 24 Hours',
        billedNote: 'Assessed under Advocates Remuneration Order based on claim value',
        deliverables: [
          'Full Pleadings, Witness Statements & Case Management Briefs',
          'Interlocutory Applications (Injunctions, Security for Costs)',
          'Pre-Trial Discovery & Expert Evidence Coordination',
          'Full High Court Trial Representation',
          'Structured Quarterly Case & Cost Reporting',
        ],
      },
    ],
    contracts: [
      {
        title: 'Breach Audit & Notice',
        subtitle: 'Forensic breach assessment & cure notice',
        badgeDesc: 'Rapid Contract Enforcement',
        kesMin: 40000,
        kesMax: 75000,
        usdMin: 310,
        usdMax: 575,
        turnaround: '24 – 48 Business Hours',
        billedNote: 'Fixed fee for breach opinion and formal contractual notice',
        deliverables: [
          'Forensic Audit of Termination, Force Majeure & Remedy Clauses',
          'Formal Notice of Breach / Termination Strictly Compliant with Contract',
          'Damages & Liquidated Penalty Entitlement Calculation',
          'Counterparty Response Strategy & Settlement Letter',
          '30-Minute Executive Briefing',
        ],
      },
      {
        title: 'Negotiated Exit & Settlement',
        subtitle: 'Disputed termination & commercial buyout pact',
        badgeDesc: 'Controlled Exit Structuring',
        kesMin: 95000,
        kesMax: 180000,
        usdMin: 730,
        usdMax: 1385,
        turnaround: '3 – 5 Business Days',
        billedNote: 'Covers negotiation and full settlement documentation',
        deliverables: [
          'Multi-Round Counsel Negotiation for Amicable Exit',
          'Deed of Termination, Transition & Mutual Release',
          'Post-Termination Confidentiality & Non-Disparagement Terms',
          'Outstanding Invoice & Escrow Release Mechanics',
          'IP & Data Return Certification Schedule',
        ],
      },
      {
        title: 'Disputed Debt & Enforcement',
        subtitle: 'High-value commercial recovery & court enforcement',
        badgeDesc: 'Formal Recovery Proceedings',
        kesMin: 180000,
        kesMax: 390000,
        usdMin: 1385,
        usdMax: 3000,
        turnaround: '48 – 72 Hours Filing Preparation',
        billedNote: 'ARO Schedule 6 compliant fee note based on claim quantum',
        deliverables: [
          'Statutory Demand & Asset/Company Registry Search',
          'Summary Judgment / Recovery Suit Pleadings',
          'Garnishee, Attachment or Security Enforcement Applications',
          'Full Court Appearances & Execution Follow-Through',
          'Transparent Milestone Recovery Updates',
        ],
      },
    ],
  },
};

export interface LegalInsight {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  consultationCategory: PracticeCategoryValue;
  publishedLabel: string;
  author: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export const LEGAL_INSIGHTS: LegalInsight[] = [
  {
    id: 'athlete-contracts',
    category: 'SPORTS LAW',
    readTime: '12 Mins Read',
    title: 'What Every Kenyan Athlete Must Review Before Signing a Professional Club Contract',
    summary:
      'From salary moratorium clauses to unbundled image rights, dissecting the standard traps Kenyan football and athletics stars encounter when transitioning to professional contracts.',
    consultationCategory: 'Sports Law',
    publishedLabel: 'Legal Briefing · Sports Practice',
    author: 'Eddah Ella Mukabane, Managing Advocate',
    keyTakeaways: [
      'Separate playing salary from commercial image rights so personal sponsorships remain unencumbered.',
      'Ensure clear dispute escalation paths (FKF / Sports Disputes Tribunal / FIFA DRC) and realistic notice periods for unpaid wages.',
      'Verify medical insurance, rehabilitation obligations, and injury-termination safeguards before execution.',
    ],
    sections: [
      {
        heading: '1. Unbundling Image Rights from Club Employment',
        body: 'Many standard club contracts in East Africa contain sweeping assignment clauses granting the club unlimited commercial use of an athlete’s name, likeness, jersey number, and social media presence. While clubs legitimately need promotional rights for matchday and team sponsors, an unrestricted assignment can block an athlete from signing lucrative personal boot, beverage, or lifestyle endorsements. Every contract should expressly carve out personal brand partnerships outside team-kit appearances.',
      },
      {
        heading: '2. Salary Payment Triggers, Moratoriums & Unilateral Extensions',
        body: 'Two common traps in regional playing contracts are vague bonus definitions and one-sided club extension options. Performance bonuses must attach to objective, verifiable metrics (appearances, clean sheets, podium finishes) with exact payout dates. Furthermore, unilateral club-only renewal options without corresponding salary uplifts violate core principles of contractual balance under modern sports jurisprudence.',
      },
      {
        heading: '3. Injury Protection & Dispute Resolution Mechanisms',
        body: 'If an athlete suffers a season-ending injury during official training or competition, the agreement must guarantee uninterrupted medical care and salary continuity rather than summary termination on medical grounds. Equally, dispute resolution clauses should specify clear timelines for default notices and access to independent forums such as the Sports Disputes Tribunal (SDT) in Nairobi or international federation chambers.',
      },
    ],
  },
  {
    id: 'creator-brand-guide',
    category: 'INTELLECTUAL PROPERTY',
    readTime: '8 Mins Read',
    title: 'Protecting Your Personal Brand: Essential Legal Guide for Kenyan Content Creators',
    summary:
      'Why relying on informal WhatsApp agreements with FMCG brands exposes you to perpetuity clauses, trademark poaching, and loss of digital distribution ownership.',
    consultationCategory: 'Entertainment & Media',
    publishedLabel: 'Legal Briefing · Media & IP Practice',
    author: 'Eddah Ella Mukabane, Managing Advocate',
    keyTakeaways: [
      'Never grant "in perpetuity, worldwide, all media now known or hereafter devised" rights for a one-off campaign fee.',
      'Register your creator moniker, podcast title, and logo with KIPI and archive original works with KECOBO.',
      'Cap category exclusivity tightly (e.g., 60–90 days within a specific sub-sector) and require kill-fees on cancelled shoots.',
    ],
    sections: [
      {
        heading: '1. The Hidden Cost of "In Perpetuity" Usage Rights',
        body: 'Influencers and digital creators frequently receive brand insertion orders or agency briefs that bury perpetual paid-media licensing inside standard terms. If a brand pays for one Instagram Reel or YouTube integration, it should not gain permanent rights to run that footage as paid Meta/TikTok ads or out-of-home billboards indefinitely. Usage rights must be time-bound (typically 3 to 12 months) and priced separately from creation fees.',
      },
      {
        heading: '2. Securing Your Name & Formats Under Kenyan IP Law',
        body: 'Digital visibility without formal registration leaves creators vulnerable to trademark squatting. Registering your personal brand name, merch line, or show format with the Kenya Industrial Property Institute (KIPI) under the relevant Nice classes gives you enforceable exclusivity, while copyright registration with KECOBO establishes clear prima facie proof of authorship for scripts, jingles, and video assets.',
      },
      {
        heading: '3. Moving Beyond Informal WhatsApp Dealings',
        body: 'WhatsApp messages rarely establish enforceable payment schedules, revision caps, or intellectual property ownership when a campaign stalls. A concise, creator-friendly Master Brand Collaboration Agreement locks in a 50% upfront deposit, limits revisions to two rounds, defines clear approval windows, and prevents brands from indefinitely withholding payment.',
      },
    ],
  },
  {
    id: 'commercial-contract-clauses',
    category: 'COMMERCIAL CONTRACTS',
    readTime: '10 Mins Read',
    title: 'Key Clauses in Kenyan Commercial Contracts That Prevent Costly Court Battles',
    summary:
      'A breakdown of multi-tiered dispute resolution clauses, arbitration seated in Nairobi under NCIA rules, and limitation of liability caps in supply contracts.',
    consultationCategory: 'Contract Review',
    publishedLabel: 'Legal Briefing · Commercial Practice',
    author: 'Eddah Ella Mukabane, Managing Advocate',
    keyTakeaways: [
      'Adopt a tiered dispute escalation clause (Executive Negotiation -> Mediation -> NCIA Arbitration) to resolve deadlocks privately.',
      'Calibrate Limitation of Liability caps carefully so one vendor contract cannot threaten company solvency.',
      'Ensure termination-for-convenience and IP ownership clauses align with Kenya’s Data Protection Act and commercial realities.',
    ],
    sections: [
      {
        heading: '1. Multi-Tiered Dispute Resolution & NCIA Arbitration',
        body: 'Litigation in crowded commercial dockets can tie up working capital for years. Well-drafted Kenyan commercial contracts mandate a structured 14-day executive negotiation window, followed by confidential mediation, and—only if unresolved—expedited arbitration seated in Nairobi under the Nairobi Centre for International Arbitration (NCIA) Rules. This preserves commercial relationships and delivers enforceable awards in months rather than years.',
      },
      {
        heading: '2. Limitation of Liability & Indemnity Guardrails',
        body: 'Many SMEs sign counterparty vendor or enterprise service agreements containing uncapped indemnities for consequential losses or third-party claims. A disciplined contract caps aggregate liability (for instance, at 100% of fees paid in the preceding 12 months) and expressly excludes speculative lost profits, except where statutory law prohibits limitation.',
      },
      {
        heading: '3. Precision in Payment, Variation & Exit Mechanics',
        body: 'Commercial friction most often stems from scope creep and ambiguous exit rights. Including a formal Change Order protocol, clear late-payment interest triggers, and clean post-termination transition obligations ensures both parties can part ways professionally without operational paralysis.',
      },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What are the fees for an initial legal consultation?',
    answer:
      'We provide structured, transparent consultation fees according to the Advocates Remuneration Order (ARO) of Kenya. An initial 30-minute matter evaluation establishes scope and initial risk, while comprehensive 60-minute strategy sessions include document pre-reading. Specific fee quotations are provided upfront prior to confirmation.',
  },
  {
    question: 'Can you represent athletes and creators outside Nairobi?',
    answer:
      'Yes. While our physical chambers are located on the 10th Floor of Applewood Adams, Ngong Road in Nairobi, we regularly advise athletes competing overseas, regional creators in Uganda, Tanzania, and Rwanda, as well as diaspora Kenyans concluding commercial transactions locally. All meetings can be handled seamlessly via encrypted video call.',
  },
  {
    question: 'How fast can a contract review be delivered?',
    answer:
      'Standard contractual forensic reviews are delivered with tracked redlines and an executive advisory memo within 48 to 72 business hours. For urgent transfer window deadlines or time-sensitive brand campaigns, we provide expedited 24-hour turnaround services upon request.',
  },
  {
    question: 'Do you offer monthly corporate retainers for startups and agencies?',
    answer:
      'Yes. We offer Fractional General Counsel retainer tiers tailored for media agencies, talent management firms, and high-growth SMEs. Retainers provide predictable monthly legal costs, priority advocate access, ongoing contract vetting, and employment compliance maintenance.',
  },
];

export interface LegalNoticeDoc {
  id: 'privacy' | 'disclaimer' | 'terms';
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export const LEGAL_NOTICES: Record<LegalNoticeDoc['id'], LegalNoticeDoc> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy & Confidentiality Notice',
    subtitle: 'Data Protection Act (Kenya, 2019) & Advocate-Client Privilege',
    paragraphs: [
      'E. Mukabane & Associates Advocates treats all client inquiries, uploaded matter summaries, and correspondence with strict confidentiality consistent with the Advocates Act (Cap 16) and the Data Protection Act, 2019 of the Republic of Kenya.',
      'Information submitted through our consultation intake form or online fee estimator is used solely for conflict checks, scope evaluation, and scheduling requested advisory sessions. We never sell, rent, or disclose prospective client data to third parties.',
      'For formal data access, correction, or deletion requests, please write directly to mukabanelaw@gmail.com or visit our chambers at Applewood Adams, 10th Floor, Ngong Road, Nairobi.',
    ],
  },
  disclaimer: {
    id: 'disclaimer',
    title: 'Legal & Regulatory Disclaimer',
    subtitle: 'Advocates Act (Cap 16) · Law Society of Kenya',
    paragraphs: [
      'The materials, briefing papers, and fee estimates published on this website are provided for general informational purposes only and do not constitute formal legal advice or create an advocate-client relationship.',
      'Fee ranges displayed in the Interactive Fee Estimator serve as indicative guidance structured in alignment with the Advocates Remuneration Order (ARO). Formal legal representation begins only upon execution of a written Engagement Letter and settlement of agreed instruction fees.',
      'Past matters or industry insights do not guarantee specific legal outcomes in any dispute, regulatory filing, or transaction.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Engagement',
    subtitle: 'Client Onboarding & Fee Protocols',
    paragraphs: [
      'All legal mandates accepted by E. Mukabane & Associates Advocates are governed by a formal Advocate-Client Engagement Agreement specifying scope of work, deliverables, turnaround timelines, and statutory disbursements.',
      'Before any conflict-sensitive advice is rendered, standard Know-Your-Client (KYC) verification and conflict-of-interest screening are conducted in compliance with Law Society of Kenya regulations.',
      'Consultations booked online are confirmed upon scheduling verification by our chambers team within 12 business hours.',
    ],
  },
};

export function formatCurrencyRange(
  tier: FeeTierConfig,
  currency: CurrencyCode
): string {
  if (currency === 'KES') {
    return `KES ${tier.kesMin.toLocaleString('en-KE')} – ${tier.kesMax.toLocaleString('en-KE')}`;
  }
  return `USD $${tier.usdMin.toLocaleString('en-US')} – $${tier.usdMax.toLocaleString('en-US')}`;
}
