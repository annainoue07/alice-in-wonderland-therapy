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
    email: 'alicezhang.lmft@gmail.com',
    phone: '(949) 264-2108',
    phoneHref: 'tel:+19492642108',
    location: 'Irvine, CA 92612',
    statesServed: 'California',
  },

  credentials: {
    licenseType: 'LMFT (Licensed Marriage and Family Therapist)',
    licenseNumber: '157015',
    licenseState: 'California',
    yearsInPractice: '5 years',
    education: ['MS (Master of Science), California State University, San Bernardino'],
    languages: ['English', '中文(Mandarin)'],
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

  careTypes: ['individual'] as const,
  agesServed: 'adults',

  specialties: <Specialty[]>[
    { id: 'anxiety', icon: 'anxiety', top: true },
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
      url: 'https://www.rula.com/',
      insurers: ['Kaiser Permanente Southern California', 'Optum'],
    },
    {
      id: 'grow',
      name: 'Grow Therapy',
      url: 'https://growtherapy.com/',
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
    slidingScaleAvailable: true,
  },

  /**
   * Structured data for the local-business card Google can show in search.
   *
   * Street address and opening hours have to come from Alice. An invented
   * address or set of hours would be far worse than showing none: people act
   * on them. Until she supplies them, BaseLayout omits both from the markup
   * rather than publishing a guess. Many therapists deliberately keep a
   * practice address private, so leaving streetAddress as a placeholder is a
   * legitimate permanent choice, not an oversight.
   */
  seo: {
    streetAddress: '[TODO: street address, or leave as-is to keep it private]',
    addressLocality: 'Irvine',
    addressRegion: 'CA',
    postalCode: '92612',
    addressCountry: 'US',
    /** Example: [{ days: ['Monday', 'Wednesday'], opens: '09:00', closes: '17:00' }] */
    openingHours: [] as ReadonlyArray<{
      readonly days: readonly string[];
      readonly opens: string;
      readonly closes: string;
    }>,
    priceRange: '$160',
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
