/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for facts, contact details, insurance and booking.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  HOW TO USE THIS FILE
 *
 *  Anything written as "[TODO: ...]" is an UNVERIFIED PLACEHOLDER. Nothing here
 *  is invented — fields Alice has not supplied stay blank on purpose, because a
 *  plausible guess on a healthcare site is worse than a visible gap.
 *
 *  Placeholders render on the page with a visible highlight, and the highlight
 *  disappears automatically once you replace the text.
 *
 *  Items marked `confirm: true` are real but came from conflicting sources, so
 *  Alice should sign them off. They show a "CONFIRM" chip on the page.
 *
 *  Run `npm run check:todo` to list everything still outstanding.
 */

export const TODO_MARKER = '[TODO';

/** True when a value is still an unverified placeholder. */
export function isTodo(value: unknown): boolean {
  return typeof value === 'string' && value.includes(TODO_MARKER);
}

export interface BookingPlatform {
  /** Stable key; also the i18n key suffix for the platform blurb. */
  id: string;
  /** Platform brand name (not translated). */
  name: string;
  /** Direct scheduling URL, or a placeholder until supplied. */
  url: string;
  /** Insurance plans that route through this platform. */
  insurers: readonly string[];
  /** Private pay is presented as rates rather than a plan list. */
  isPrivatePay?: boolean;
}

export interface Specialty {
  id: string;
  icon: 'anxiety' | 'trauma' | 'women' | 'depression' | 'stress' | 'culture';
  /** Listed by Alice as a top specialty. */
  top?: boolean;
}

export const site = {
  practiceName: 'Alice Zhang Therapy',
  practiceNameZh: 'Alice Zhang 心理咨询',

  /**
   * Branding uses the broader "Therapist" to reach a wider audience.
   * The formal licence title is used only where credentials are claimed —
   * the qualifications section and the footer.
   */
  brandTitle: 'Therapist',
  credentialTitle: 'Licensed Marriage and Family Therapist',
  credentialAbbrev: 'LMFT',

  contact: {
    email: '[TODO: professional email address]',
    phone: '(949) 264-2108',
    phoneHref: 'tel:+19492642108',
    location: 'Irvine, CA 92612',
    statesServed: 'California',
    consultationNote: '[TODO: consultation length and availability]',
    sessionFormat: '[TODO: online, in-person, or both]',
  },

  credentials: {
    licenseType: 'LMFT (Licensed Marriage/Family Therapist)',
    licenseNumber: '[TODO: LMFT licence number]',
    licenseState: 'California',
    yearsInPractice: '5 years',
    education: ['MS (Master of Science), California State University, San Bernardino'],
    languages: ['English', '中文(Chinese)'],
    affiliations: ['[TODO: professional affiliations, if any]'],
  },

  /** Verified — supplied directly by the client. */
  directories: [
    {
      label: 'Psychology Today',
      url: 'https://www.psychologytoday.com/us/therapists/alice-zhang-irvine-ca/1376776',
    },
    {
      label: 'Headway',
      url: 'https://care.headway.co/providers/alice-zhang',
    },
  ],

  careTypes: ['individual', 'couples'] as const,
  agesServed: 'adults',

  specialties: <Specialty[]>[
    { id: 'anxiety', icon: 'anxiety', top: true },
    { id: 'womens', icon: 'women', top: true },
    { id: 'trauma', icon: 'trauma', top: true },
    { id: 'ptsd', icon: 'trauma', top: true },
    { id: 'depression', icon: 'depression' },
    { id: 'stress', icon: 'stress' },
    { id: 'cultural', icon: 'culture' },
  ],

  /**
   * Combined from two sources that disagreed: the structured methods list named
   * Narrative Therapy, her written bio named EFT. Both are included and flagged
   * so Alice can confirm or trim.
   */
  methods: [
    { id: 'cbt', confirm: false },
    { id: 'emdr', confirm: false },
    { id: 'gottman', confirm: false },
    { id: 'attachment', confirm: false },
    { id: 'narrative', confirm: true },
    { id: 'eft', confirm: true },
  ],

  /**
   * Insurance routed by scheduling platform. A visitor should be able to find
   * their plan and reach the right platform without reading prose.
   */
  booking: <BookingPlatform[]>[
    {
      id: 'headway',
      name: 'Headway',
      url: 'https://care.headway.co/providers/alice-zhang',
      insurers: ['Aetna', 'Anthem Blue Cross', 'Carelon Behavioral Health', 'Cigna'],
    },
    {
      id: 'rula',
      name: 'Rula',
      url: '[TODO: Rula booking URL]',
      insurers: ['Kaiser Permanente Southern California', 'Optum'],
    },
    {
      id: 'grow',
      name: 'Grow Therapy',
      url: '[TODO: Grow Therapy booking URL]',
      insurers: ['Kaiser Permanente Northern California'],
    },
    {
      id: 'privatepay',
      name: 'Private Pay / Other Insurance',
      url: '',
      insurers: [],
      isPrivatePay: true,
    },
  ],

  privatePay: {
    individual: '$160 per session',
    couples: '$200 per session',
    slidingScaleAvailable: true,
  },

  /** US national crisis resources — publicly published, not practice-specific. */
  crisis: {
    lifeline: '988',
    lifelineUrl: 'https://988lifeline.org/',
    crisisTextLine: 'Text HOME to 741741',
    emergency: '911',
  },

  /** Flip to true once the first post exists; the nav item appears on its own. */
  blogEnabled: false,
} as const;

export type Site = typeof site;
