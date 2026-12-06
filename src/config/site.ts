/**
 * Every configurable contact detail, link and placeholder flag lives here.
 * Replace the values marked PLACEHOLDER before launch.
 */

export interface SiteConfig {
  brandName: string;
  tagline: string;
  subTagline: string;
  /** The middle line of the official Instagram bio, verbatim. */
  disciplines: readonly string[];
  instagramHandle: string;
  instagramUrl: string;
  whatsapp: {
    /** Digits only: country code + number, no "+" or spaces. */
    phoneNumber: string;
    displayNumber: string;
    isPlaceholder: boolean;
    defaultMessage: string;
  };
  email: string;
  emailIsPlaceholder: boolean;
  locationPlaceholder: string;
  founder: {
    namePlaceholder: string;
    role: string;
    /** Set to an image URL or import to replace the placeholder plate. */
    portraitSrc: string | null;
    portraitAlt: string;
    bioPlaceholder: string;
  };
  siteUrl: string;
  isConceptPreview: boolean;
}

export const siteConfig: SiteConfig = {
  brandName: 'KriGenix',
  tagline: 'We scale real expertise into market authority.',
  subTagline: 'Build the reputation your expertise deserves.',
  disciplines: ['Strategy', 'Personal Branding', 'Content'],
  instagramHandle: '@krigenix',
  instagramUrl: 'https://www.instagram.com/krigenix/',
  whatsapp: {
    // PLACEHOLDER: replace with digits-only country code + number, e.g. '919876543210'.
    phoneNumber: '000000000000',
    // PLACEHOLDER: the number as it should be shown to visitors.
    displayNumber: '+[Country Code] [WhatsApp Number Placeholder]',
    isPlaceholder: true,
    defaultMessage:
      'Hello KriGenix, I came across your website and would like to discuss building my personal brand.',
  },
  // PLACEHOLDER: replace with the real enquiry address.
  email: 'hello@krigenix-placeholder.com',
  emailIsPlaceholder: true,
  // PLACEHOLDER: city or region, once confirmed.
  locationPlaceholder: '[City / Region — To Be Confirmed]',
  founder: {
    // PLACEHOLDER: founder's name.
    namePlaceholder: '[Founder Name]',
    role: 'Founder, KriGenix',
    // PLACEHOLDER: e.g. '/founder.jpg' (put the file in /public) or an imported asset.
    portraitSrc: null,
    portraitAlt: 'Founder of KriGenix',
    // PLACEHOLDER: founder biography.
    bioPlaceholder:
      "[Founder biography placeholder — reserved for the founder's background, perspective on personal branding, and story behind starting KriGenix once supplied.]",
  },
  // PLACEHOLDER: the live domain, used for canonical and Open Graph URLs in index.html.
  siteUrl: 'https://krigenix.example',
  isConceptPreview: true,
};
