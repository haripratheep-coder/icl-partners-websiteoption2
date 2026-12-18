export interface NavItem {
  label: string;
  href: string;
  targetId?: string;
  inert?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Design to Sell', href: '#design-to-sell', targetId: 'design-to-sell' },
  { label: 'How We Create Value', href: '#value-levers', targetId: 'value-levers' },
  { label: 'Services', href: '#services', targetId: 'services' },
  { label: 'Our Team', href: '#our-team', targetId: 'our-team' },
  { label: 'Insights', href: '#insights', inert: true },
  { label: 'Contact', href: '#contact', targetId: 'contact' },
];

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const STATS: StatItem[] = [
  { value: 120, suffix: '+', label: 'Businesses supported' },
  { value: 14, suffix: '', label: 'Markets reached' },
  { value: 60, suffix: '+', label: 'Years of combined experience' },
  { value: 85, suffix: '+', label: 'Leadership teams supported' },
];

export interface OutcomeCard {
  number: string;
  line1: string;
  line2: string;
  body: string;
}

export const OUTCOME_CARDS: OutcomeCard[] = [
  {
    number: '01',
    line1: 'More',
    line2: 'value.',
    body: 'A business worth more, whether you sell it or keep it.',
  },
  {
    number: '02',
    line1: 'More',
    line2: 'options.',
    body: 'The choice of when, how and to whom you sell — or not to sell at all.',
  },
  {
    number: '03',
    line1: 'More',
    line2: 'freedom.',
    body: 'Time and decisions that no longer depend on you being in the room.',
  },
];

export interface IndependenceTab {
  id: string;
  number: string;
  tabLabel: string;
  heading: string;
  body: string;
}

export const INDEPENDENCE_TABS: IndependenceTab[] = [
  {
    id: 'value-in-business',
    number: '01',
    tabLabel: 'Value in the business',
    heading: 'Value in the business.',
    body: 'Move critical relationships, knowledge and decision-making into the company so that value belongs to the enterprise, not only to the founder.',
  },
  {
    id: 'leadership-carries',
    number: '02',
    tabLabel: 'Leadership that carries the business',
    heading: 'Leadership that carries the business.',
    body: 'Build a team that can make decisions, execute the strategy and lead with confidence.',
  },
  {
    id: 'growth-improves',
    number: '03',
    tabLabel: 'Growth that improves the company',
    heading: 'Growth that improves the company.',
    body: 'Pursue growth that strengthens performance, market position and future value rather than adding complexity alone.',
  },
  {
    id: 'choices-created',
    number: '04',
    tabLabel: "Choices created before they're needed",
    heading: "Choices created before they're needed.",
    body: 'Prepare the business so the founder can scale, raise capital, bring in partners, step back, transfer ownership or sell from a position of strength.',
  },
];

export interface FounderStage {
  eyebrow: string;
  title: string;
  body: string;
}

export const FOUNDER_STAGES: FounderStage[] = [
  {
    eyebrow: 'STAGE I · IN THE BUSINESS',
    title: 'Operator',
    body: 'Decisions, delivery and key relationships run through you.',
  },
  {
    eyebrow: 'STAGE II · ON THE BUSINESS',
    title: 'Architect',
    body: 'You design the team, systems and structure that run the company.',
  },
  {
    eyebrow: 'STAGE III · ABOVE THE BUSINESS',
    title: 'Investor',
    body: 'You own an asset that creates value whether or not you are in it.',
  },
];

export const MARQUEE_TERMS: string[] = [
  'Transfer ownership',
  'Exit',
  'Scale',
  'Acquire',
  'Raise capital',
];

export interface ValueDriver {
  code: string;
  name: string;
  shortLines: string[];
  centerHeading: string[];
  centerDescription: string;
  isAnchor?: boolean;
}

// Ordered 01 to 09 for the 2-column list and lever code mapping
export const VALUE_DRIVERS: ValueDriver[] = [
  {
    code: '01',
    name: 'Leadership and Team',
    shortLines: ['Leadership and', 'Team'],
    centerHeading: ['Leadership', 'and Team'],
    centerDescription: 'Depth, accountability and the ability to execute beyond the founder.',
  },
  {
    code: '02',
    name: 'Strategy',
    shortLines: ['Strategy'],
    centerHeading: ['Strategy'],
    centerDescription: 'A focused direction supported by clear choices and priorities.',
  },
  {
    code: '03',
    name: 'Market Position',
    shortLines: ['Market Position'],
    centerHeading: ['Market', 'Position'],
    centerDescription: 'A compelling and defensible reason for customers to choose the company.',
  },
  {
    code: '04',
    name: 'Customer Quality',
    shortLines: ['Customer', 'Quality'],
    centerHeading: ['Customer', 'Quality'],
    centerDescription: 'Healthy relationships, manageable concentration and durable demand.',
  },
  {
    code: '05',
    name: 'Revenue Quality',
    shortLines: ['Revenue Quality'],
    centerHeading: ['Revenue', 'Quality'],
    centerDescription: 'Predictability, margins and visibility of future earnings.',
  },
  {
    code: '06',
    name: 'Operations',
    shortLines: ['Operations'],
    centerHeading: ['Operations'],
    centerDescription: 'Reliable ways of working that can scale without heroic effort.',
  },
  {
    code: '07',
    name: 'Financial Health',
    shortLines: ['Financial Health'],
    centerHeading: ['Financial', 'Health'],
    centerDescription: 'Cash, controls and information that support confident decisions.',
  },
  {
    code: '08',
    name: 'Innovation and Growth',
    shortLines: ['Innovation and', 'Growth'],
    centerHeading: ['Innovation', 'and Growth'],
    centerDescription: 'A credible engine for turning opportunity into future value.',
  },
  {
    code: '09',
    name: 'Founder Independence',
    shortLines: ['Founder', 'Independence'],
    centerHeading: ['Founder', 'Independence'],
    centerDescription: 'A business whose value is not trapped inside one person.',
    isAnchor: true,
  },
];

// Clockwise starting at top-left: Founder Independence (09), then 01..08
export const WHEEL_DRIVER_CODES: string[] = [
  '09',
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
];

export interface ValueLever {
  id: string;
  verb: string;
  driverCodes: string[];
  title: string;
  body: string;
}

export const VALUE_LEVERS: ValueLever[] = [
  {
    id: 'improve',
    verb: 'IMPROVE',
    driverCodes: ['05', '06', '07'],
    title: 'Performance',
    body: 'Stronger, more predictable earnings and margins.',
  },
  {
    id: 'strengthen',
    verb: 'STRENGTHEN',
    driverCodes: ['02', '03', '08'],
    title: 'Positioning',
    body: 'A clearer, more defensible place in your market.',
  },
  {
    id: 'reduce',
    verb: 'REDUCE',
    driverCodes: ['01', '04', '09'],
    title: 'Risk',
    body: 'Fewer dependencies on the founder, on key clients and on key people.',
  },
  {
    id: 'accelerate',
    verb: 'ACCELERATE',
    driverCodes: ['01', '02', '06'],
    title: 'Speed',
    body: 'Reaching your goals sooner, with less wasted effort.',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'design-to-sell-blueprint',
    title: 'Design to Sell Blueprint',
    description:
      'A focused assessment that turns strengths, dependencies and risks into a practical value creation agenda.',
  },
  {
    id: 'value-creation-partnership',
    title: 'Value Creation Partnership',
    description:
      'Ongoing guidance and execution support to build the leadership, systems and evidence behind enterprise value.',
  },
  {
    id: 'leadership-alignment',
    title: 'Leadership Alignment and Transformation',
    description:
      'Align the leadership team around the strategy, accountabilities, decisions and behaviours required for the next stage.',
  },
  {
    id: 'ceo-founder-advisory',
    title: 'CEO and Founder Advisory',
    description:
      'A confidential thinking partnership for the decisions, role shifts and leadership demands that sit with the founder or CEO.',
  },
  {
    id: 'strategic-annual-planning',
    title: 'Strategic and Annual Planning',
    description:
      'Translate ambition into focused choices, measurable priorities and an operating rhythm that keeps execution moving.',
  },
  {
    id: 'exit-readiness',
    title: 'Exit Readiness',
    description:
      'Strengthen value, evidence and leadership continuity before a capital event, transfer or sale becomes urgent.',
  },
];

export interface ApproachStage {
  number: string;
  title: string;
  body: string;
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '1',
    title: 'Align',
    body: 'Agree your goals, timeline and what a good outcome looks like.',
  },
  {
    number: '2',
    title: 'Assess',
    body: 'Measure the business against the drivers of value.',
  },
  {
    number: '3',
    title: 'Design',
    body: 'Set the plan: priorities, owners and sequence.',
  },
  {
    number: '4',
    title: 'Build',
    body: 'Put the plan to work and track the results.',
  },
  {
    number: '5',
    title: 'Prepare',
    body: 'Ready the business, and you, for the next step.',
  },
];

export interface CtaOptionCell {
  number: string;
  label: string;
}

export const CTA_OPTIONS: CtaOptionCell[] = [
  { number: '01', label: 'Scaling the business' },
  { number: '02', label: 'Raising capital' },
  { number: '03', label: 'Bringing in partners' },
  { number: '04', label: 'Preparing for succession' },
  { number: '05', label: 'Stepping back from operations' },
  { number: '06', label: 'Preparing for an exit' },
];

export const ENQUIRY_TOPICS: string[] = [
  'Design to Sell Blueprint',
  'Value Creation Partnership',
  'Leadership Alignment and Transformation',
  'CEO and Founder Advisory',
  'Strategic and Annual Planning',
  'Exit Readiness',
  'Scaling the business',
  'Raising capital',
  'Bringing in partners',
  'Preparing for succession',
  'Stepping back from operations',
  'Preparing for an exit',
  'General enquiry',
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  image?: string;
  bio: string;
  bioItalic?: boolean;
  hasSmMark?: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'manoj-chugani',
    name: 'Manoj Chugani',
    role: 'CO-FOUNDER AND PRINCIPAL',
    initials: 'MC',
    image: '/assets/aistudio/Rectangle__3__8548a3c6.png',
    bio: 'Entrepreneur, adviser and coach with more than 30 years of experience helping founders, CEOs and leadership teams work on strategy, growth and enterprise value. ICF PCC and Certified Scaling Up Coach.',
  },
  {
    id: 'rianna-chugani',
    name: 'Rianna Chugani',
    role: 'CO-FOUNDER AND PRINCIPAL',
    initials: 'RC',
    image: '/assets/aistudio/Rectangle__4__8c2ec043.png',
    bio: 'Former intellectual property lawyer and senior executive with Thomson Reuters and Forrester. Adviser and coach working across leadership, culture, strategy and transformation. ICF PCC, Certified Scaling Up Coach and Leadership Circle Profile',
    hasSmMark: true,
  },
  {
    id: 'adrian-pickstock',
    name: 'Adrian Pickstock',
    role: 'STRATEGIC PARTNER',
    initials: 'AP',
    bio: 'Adrian brings more than 25 years of executive leadership across New Zealand, Australia, Dubai and Hong Kong.',
  },
  {
    id: 'ross-polvara',
    name: 'Ross Polvara',
    role: 'STRATEGIC PARTNER',
    initials: 'RP',
    bio: 'Profile to follow.',
    bioItalic: true,
  },
  {
    id: 'konstantinos-lafkas',
    name: 'Konstantinos Lafkas',
    role: 'STRATEGIC PARTNER',
    initials: 'KL',
    bio: 'Profile to follow.',
    bioItalic: true,
  },
];

