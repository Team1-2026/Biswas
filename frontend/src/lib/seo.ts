import type { Metadata } from 'next';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biswaseducation.com').replace(/\/$/, '');
export const SITE_NAME = 'Biswas Institute';
export const DEFAULT_OG_IMAGE = '/images/campus_hero_hd.webp';

/**
 * Google Tag Manager containers loaded on every page.
 * GTM-K5DG5NX9: Google Analytics container. GTM-PM353FRV: Google Tag Manager container.
 */
export const GTM_CONTAINER_IDS = ['GTM-K5DG5NX9', 'GTM-PM353FRV'] as const;

interface PageSeo {
  /** Page title; " | Biswas Institute" is appended unless absoluteTitle is set. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/ca-courses". Alias routes pass the path of the main page. */
  path: string;
  keywords?: string[];
  /** Use for the home page so the title is not run through the template. */
  absoluteTitle?: boolean;
}

export function buildMetadata({ title, description, path, keywords, absoluteTitle }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    // Always absolute: nested layouts would otherwise break the root title template chain.
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

/** Shared SEO definitions for pages that are reachable from more than one URL. */
export const PAGE_SEO = {
  // Meta title, description and focus keyword below come from the SEO team's
  // "Upload Meta Tags - Biswas - Nov 2026" sheet. Titles are used verbatim (absoluteTitle).
  home: {
    title: 'Biswas Institute | CA, CMA & B.Com Coaching in Kottayam, Kerala',
    description:
      'Biswas Institute provides expert coaching for CA, CMA and B.Com courses in Kerala, with proven All India Rank results, AC classrooms and hostel facilities.',
    path: '/',
    absoluteTitle: true,
    keywords: ['Biswas Institute'],
  },
  aboutUs: {
    title: 'About Us - Biswas Institute of Management Studies',
    description:
      'Biswas Institute of Management Studies, Changanassery, has trained 5000+ CA and CMA students for 20+ years, producing All India Ranks. ICMAI authorised centre.',
    path: '/about-us',
    absoluteTitle: true,
    keywords: ['biswas institute of management studies'],
  },
  caBcom: {
    title: 'B.Com CA Integrated Course – Eligibility, Duration | Biswas',
    description:
      'Don’t put your graduation on hold. Our B.Com CA coaching lets you prepare for CA while earning your B.Com via IGNOU and other open universities.',
    path: '/ca-bcom-coaching',
    absoluteTitle: true,
    keywords: ['bcom ca'],
  },
  caKerala: {
    title: 'Best CA Coaching Classes in Kerala',
    description:
      'Join the best CA coaching classes in Kerala at Biswas Institute: CA Foundation, Intermediate and Final coaching by ranker faculty, with proven All India Rank results.',
    path: '/ca-coaching-classes-in-kerala',
    keywords: ['CA coaching Kerala', 'best CA coaching classes in Kerala', 'CA Foundation coaching', 'CA Inter coaching', 'CA Final coaching'],
  },
  caCourses: {
    title: 'CA Course Foundation to Final | Hostel, Library & AC Classes',
    description:
      'Clear every level of your CA course with ICAI ranker faculty, mock tests and doubt-clearing sessions at Biswas Institute, Kerala. Online batches also available.',
    path: '/ca-courses',
    absoluteTitle: true,
    keywords: ['CA Course'],
  },
  cmaBcom: {
    title: 'B.Com CMA Course – Degree + CMA Foundation to Final | Biswas',
    description:
      'Earn your B.Com while you complete CMA with Biswas Institute’s B.Com CMA course: ICMAI ranker faculty, SAP & GST training, mock tests and online classes.',
    path: '/cma-bcom-coaching',
    absoluteTitle: true,
    keywords: ['bcom cma'],
  },
  cmaCourses: {
    title: 'CMA Course Details, Syllabus & Exams | Biswas Institute',
    description:
      'Join Biswas Institute for your CMA course: CAT to Final coaching, daily doubt clearing, mock tests, online batches, plus hostel and library facilities.',
    path: '/cma-courses',
    absoluteTitle: true,
    keywords: ['CMA Course'],
  },
  contactUs: {
    title: 'Contact Biswas Institute | Coaching Institute in Kerala',
    description:
      'Planning your CA or CMA journey? Contact Biswas Institute, the coaching institute in Changanassery, Kottayam, for batch details, fees and admissions.',
    path: '/contact-us',
    absoluteTitle: true,
    keywords: ['Contact Biswas Institute'],
  },
  demoClasses: {
    title: 'Free CA & CMA Demo Classes',
    description:
      'Watch free CA and CMA demo classes from Biswas Institute faculty and experience our teaching style before you enrol.',
    path: '/demo-classes',
    keywords: ['CA demo class', 'CMA demo class', 'free CA classes', 'Biswas demo classes'],
  },
  faculty: {
    title: 'Our Faculty – CA & CMA Rank Holders | Biswas',
    description:
      'Meet Biswas Institute’s CA and CMA faculty: practising Chartered Accountants, Cost Accountants and All-India rank holders offering personal exam guidance.',
    path: '/faculty',
    absoluteTitle: true,
    keywords: ['faculty'],
  },
  gallery: {
    title: 'Biswas Gallery – Inside Our CA & CMA Campus, Changanassery',
    description:
      'Take a look inside Biswas Institute, Changanassery: AC classrooms, library, hostels, rank holder celebrations and student events from our CA & CMA campus.',
    path: '/gallery',
    absoluteTitle: true,
    keywords: ['Biswas Gallery'],
  },
  blog: {
    title: 'Blog - CA & CMA Exam Tips, Study Guides & Career Advice',
    description:
      'Exam tips, study strategies, course guides and career advice for CA, CMA and B.Com students from the Biswas Institute faculty.',
    path: '/blog',
    keywords: ['Biswas blog', 'CA exam tips', 'CMA exam tips', 'CA study guide'],
  },
} satisfies Record<string, PageSeo>;
