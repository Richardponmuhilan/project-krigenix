import { GENERAL_ENQUIRY } from '../utils/whatsapp';

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

export const footerNav: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

/** Every section in reading order, for the navbar's active state. */
export const sectionIds = ['home', 'about', 'services', 'approach', 'why', 'founder', 'contact'] as const;

/** A run of text, optionally set in italic. Headlines are authored as runs so emphasis stays in the data. */
export interface Run {
  text: string;
  italic?: boolean;
}

export const hero = {
  /** The official bio's first line, split across the cover's two lines. */
  lineOne: 'We scale real expertise',
  lineTwo: { lead: 'into ', emphasis: 'market authority.' },
  lead: 'KriGenix works with founders, specialists, and independent professionals to turn what they know into a clear public reputation.',
};

export const about = {
  chapter: 'Ch. I',
  folio: 'The Premise',
  statement: [
    { text: 'Good work speaks for itself only inside the room you are ' },
    { text: 'already in.', italic: true },
  ] satisfies Run[],
  columns: [
    'Outside that room, people judge your depth by how clearly you show up and explain your thinking. Most capable people stay quiet or post sporadically, leaving their reputation to word of mouth alone.',
    'KriGenix acts as a focused personal branding partner across strategy, personal branding, and content. The goal stays plain: build the reputation your expertise deserves, in a voice that actually sounds like you.',
  ],
  disciplines: [
    { numeral: 'I.', title: 'Strategy', line: 'Deciding what you want to be known for before publishing a single post.' },
    { numeral: 'II.', title: 'Personal Branding', line: 'Shaping a public identity that matches how you think and work.' },
    { numeral: 'III.', title: 'Content', line: 'Turning everyday insight into clear work worth reading and watching.' },
  ],
};

export interface Service {
  id: string;
  numeral: string;
  title: string;
  summary: string;
  body: string;
  /** Exploratory topics, not promised deliverables. */
  topics: string[];
}

export const servicesIntro = {
  chapter: 'Ch. II',
  folio: 'Proposed Practice Areas',
  title: [{ text: 'Where we ' }, { text: 'focus.', italic: true }] satisfies Run[],
  note: 'Four proposed areas shaped around our public positioning. Specific deliverables and formats are decided together on a discovery call.',
  scope:
    "Note on scope: These categories represent proposed service areas drawn from @krigenix's stated positioning. Fixed packages, deliverables, timelines, and pricing are not implied here and are confirmed directly during consultation.",
};

export const services: Service[] = [
  {
    id: 'personal-branding-strategy',
    numeral: 'i.',
    title: 'Personal Branding Strategy',
    summary: 'The foundation behind a credible public voice.',
    body: 'Before chasing reach, you need a clear foundation. This work clarifies how your experience, point of view, and day-to-day craft translate into a coherent personal brand.',
    topics: ['Audience clarity', 'Core narrative', 'Positioning themes', 'Voice and tone'],
  },
  {
    id: 'content-strategy',
    numeral: 'ii.',
    title: 'Content Strategy',
    summary: 'Structured direction for sharing what you know.',
    body: 'Publishing consistently gets easier when every post stems from a clear editorial direction. We map how your practical expertise turns into focused, repeatable content.',
    topics: ['Editorial pillars', 'Educational angles', 'Sustainable cadence', 'Message consistency'],
  },
  {
    id: 'social-media-positioning',
    numeral: 'iii.',
    title: 'Social Media Positioning',
    summary: 'Making the right first impression across profiles.',
    body: 'When someone lands on your profile from a video or referral, they should understand what you do within seconds. This aligns your bio, visual presentation, and public angle.',
    topics: ['Profile clarity', 'Category framing', 'Visual direction', 'Platform focus'],
  },
  {
    id: 'authority-building',
    numeral: 'iv.',
    title: 'Authority Building',
    summary: 'Compounding trust over the long run.',
    body: 'Real reputation takes patience and repetition. This focuses on steadily moving from casual visibility toward being recognized as a thoughtful voice in your field.',
    topics: ['Point-of-view writing', 'Thought leadership direction', 'Long-term consistency', 'Reputation alignment'],
  },
];

export const enquiryFocusOptions: string[] = [...services.map((s) => s.title), GENERAL_ENQUIRY];

export interface ApproachStage {
  numeral: string;
  title: string;
  body: string;
  aim: string;
}

export const approach = {
  chapter: 'Ch. III',
  folio: 'Our Approach',
  title: [{ text: 'Four deliberate ' }, { text: 'stages.', italic: true }] satisfies Run[],
  stages: [
    {
      numeral: '01',
      title: 'Understand expertise',
      body: 'Start with what is actually true. We unpack your domain knowledge, client work, lived opinions, and the specific questions people already come to you to solve.',
      aim: 'Ground your brand in real substance rather than borrowed scripts.',
    },
    {
      numeral: '02',
      title: 'Define positioning',
      body: 'Decide who you are speaking to and the exact lane you want your name tied to. Good positioning says as much about what you ignore as what you cover.',
      aim: 'Remove ambiguity so the right person sees your relevance immediately.',
    },
    {
      numeral: '03',
      title: 'Develop content direction',
      body: 'Turn positioning into practical themes, angles, and formats you can sustain alongside real work. No bloated calendars built around trends you hate.',
      aim: 'Make publishing coherent, manageable, and unmistakably yours.',
    },
    {
      numeral: '04',
      title: 'Build authority',
      body: 'Publish, observe what lands, and refine over time. Authority is simply useful thinking repeated steadily enough that people trust you before you ever meet.',
      aim: 'Let consistency compound into reputation and inbound conversations.',
    },
  ] satisfies ApproachStage[],
};

export const why = {
  chapter: 'Ch. IV',
  folio: 'Why it matters',
  quote: [
    {
      text: 'Most experts post only when they have spare time. A reputation grows when you treat your public voice as part of the ',
    },
    { text: 'work itself.', italic: true },
  ] satisfies Run[],
  values: [
    {
      numeral: '01',
      title: 'Credibility',
      body: 'People decide whether they trust your judgment long before they book a call. Sharing how you think demonstrates competence better than listing credentials.',
    },
    {
      numeral: '02',
      title: 'Positioning',
      body: 'Generalists blend together online. A sharp point of view narrows the crowd and makes you easier to remember and refer.',
    },
    {
      numeral: '03',
      title: 'Consistency',
      body: 'One sharp post gets forgotten by Friday. Showing up with a steady rhythm turns passing readers into people who actively follow your work.',
    },
    {
      numeral: '04',
      title: 'Visibility',
      body: 'Depth alone cannot help someone who has never heard your name. Clear personal branding puts your expertise in front of the rooms you want to enter.',
    },
  ],
};

export const founder = {
  chapter: 'Ch. V',
  folio: 'Founder-Led Practice',
  title: [{ text: 'Built in public, ' }, { text: 'not behind a curtain.', italic: true }] satisfies Run[],
  intro:
    'KriGenix is an early-stage, founder-led personal branding agency. On Instagram at @krigenix, the founder shares direct, practical commentary on growing an audience, shaping a clear niche, and turning genuine expertise into public authority.',
};

export const contact = {
  chapter: 'Ch. VI',
  folio: 'Correspondence',
  title: [{ text: 'Build the reputation your expertise ' }, { text: 'deserves.', italic: true }] satisfies Run[],
  lead: 'Whether you are starting from zero or sharpening a presence you already have, begin with a straightforward conversation.',
};
