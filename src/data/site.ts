import type { Category } from './media';

// All page copy lives here so it can be edited without touching components.

export const site = {
  name: 'Ensembel Events',
  url: 'https://www.ensembelevents.in',
  title: 'Event Management Company in Delhi NCR | Ensembel Events',
  description:
    'Event management company in New Delhi since 2008. Corporate events, conferences, dealer meets, award shows, product launches and concerts across India.',
  tagline: 'You dream. We make.',
  phone: '+91 98111 14797',
  phoneHref: 'tel:+919811114797',
  whatsapp: 'https://wa.me/919811114797?text=' + encodeURIComponent("Hi, I'd like to plan an event"),
  email: 'sanjaykaran@ensembelevents.com',
  // CLIENT TO VERIFY street address
  address: { street: 'D-3, 3rd Floor, Chhatarpur', city: 'New Delhi', postcode: '110074', country: 'IN' },
  founded: 2008,
};

// New Year theme: gold firework on the logo, and fireworks, confetti and a greeting on the homepage.
// It switches itself off at this time. Next year, change the year and the date; to turn it off now, set a past date.
export const newYear = { year: 2027, until: '2027-01-11T00:00:00+05:30' };

// How the enquiry form sends: 'whatsapp' opens a chat with the details filled in.
// 'email' uses src/pages/api/enquiry.ts and needs SMTP_USER and SMTP_PASS set in Vercel first.
export const enquiryVia: 'whatsapp' | 'email' = 'whatsapp';

// Google tools. Nothing loads while a code is empty.
export const google = {
  // Tag Manager container. It loads Google Analytics (G-2QKZTD98Y9) itself, so do not add that ID to the site as well:
  // every visit would be counted twice.
  tagManagerId: 'GTM-M7QGL3JW',
  // Search Console "HTML tag" code: only the part inside content="...".
  siteVerification: '',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Clients', href: '#clients' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' },
];

export const blogOrigin = site.url;

// Away from the homepage these open their own page instead of a homepage section.
const pageFor: Record<string, string> = { '#services': '/services', '#contact': '/contact' };

/** Section links work from any page: "#work" becomes "/#work" away from the homepage. */
export const navFor = (pathname: string) =>
  nav.map((n) => ({ ...n, href: n.href.startsWith('#') && pathname !== '/' ? (pageFor[n.href] ?? `/${n.href}`) : n.href }));

// Each category re-tints the page when chosen.
export const categories: { id: Category; label: string }[] = [
  { id: 'all', label: 'All events' },
  { id: 'conf', label: 'Conferences' },
  { id: 'awards', label: 'Awards & media' },
  { id: 'launch', label: 'Launches & brand' },
  { id: 'live', label: 'Concerts & shows' },
];

// Eight wall slots per category (media ids from media.ts).
export const wall: Record<Category, string[]> = {
  all: ['almora-b', 'awards-stage', 'coke-conference', 'track-day', 'droom-band', 'coke-tunnel', 'fintech-summit', 'concert'],
  conf: ['coke-conference', 'fintech-summit', 'showreel-loop', 'vertiv-udaan', 'healthcare-conclave', 'conference-stage', 'ballroom-conference', 'boardroom'],
  awards: ['awards-stage', 'droom-band', 'award-night', 'droom-gateway', 'award-presenters', 'art-awards-decor', 'droom-presenters', 'aajtak-sign'],
  launch: ['track-day', 'coke-tunnel', 'aabhar-letters', 'team-launch', 'aabhar-stage', 'shopclues-induction', 'droom-stage', 'brand-display'],
  live: ['almora-a', 'concert', 'almora-b', 'droom-band', 'evening-tent', 'droom-crowd', 'almora-c', 'coke-gala'],
};

export const stats = [
  { value: 2008, prefix: '', suffix: '', label: 'Founded', count: false },
  { value: 12, prefix: '', suffix: '', label: 'Event services', count: true },
  { value: 24, prefix: '', suffix: '+', label: 'Brands served', count: true },
  { value: 0, prefix: '', suffix: '', label: 'Pan-India delivery', count: false, text: 'India' },
];

export const clients = [
  { name: 'India Today Group', src: '/clients/india-today-group.webp', w: 115, h: 110 },
  { name: 'NDTV 24x7', src: '/clients/ndtv-24x7.webp', w: 184, h: 83 },
  { name: 'Network18', src: '/clients/network18.webp', w: 300, h: 72 },
  { name: 'TV9 Bharatvarsh', src: '/clients/tv9-bharatvarsh.webp', w: 196, h: 110 },
  { name: 'The Times of India', src: '/clients/the-times-of-india.webp', w: 279, h: 110 },
  { name: 'Droom', src: '/clients/droom.webp', w: 157, h: 110 },
  { name: 'BenQ', src: '/clients/benq.webp', w: 300, h: 96 },
  { name: 'ETV', src: '/clients/etv.webp', w: 137, h: 110 },
  { name: 'Red FM 93.5', src: '/clients/red-fm-93-5.webp', w: 204, h: 110 },
  { name: 'HSBC', src: '/clients/hsbc.webp', w: 282, h: 85 },
  { name: 'ShopClues', src: '/clients/shopclues.webp', w: 256, h: 81 },
  { name: 'Piramal', src: '/clients/piramal.webp', w: 187, h: 110 },
  { name: 'Donaldson', src: '/clients/donaldson.webp', w: 181, h: 107 },
  { name: 'Cox & Kings', src: '/clients/cox-kings.webp', w: 176, h: 110 },
  { name: 'Elets', src: '/clients/elets.webp', w: 167, h: 65 },
  { name: 'PPS Motors', src: '/clients/pps-motors.webp', w: 156, h: 91 },
  { name: 'cult.fit', src: '/clients/cult-fit.webp', w: 213, h: 88 },
  { name: 'HDFC Bank', src: '/clients/hdfc-bank.webp', w: 300, h: 61 },
  { name: 'CyberMedia', src: '/clients/cybermedia.webp', w: 204, h: 110 },
  { name: 'Mint', src: '/clients/mint.webp', w: 204, h: 83 },
  { name: 'CloudWalker', src: '/clients/cloudwalker.webp', w: 196, h: 110 },
  { name: 'Apollo Hospitals', src: '/clients/apollo-hospitals.webp', w: 252, h: 79 },
  { name: 'Sun Pharma', src: '/clients/sun-pharma.webp', w: 230, h: 97 },
  { name: 'Relaxo', src: '/clients/relaxo.webp', w: 185, h: 110 },
];

// The client's 12 services (plus government events), grouped into four panels.
export const serviceGroups: { title: string; cat: Exclude<Category, 'all'>; media: string; items: string[] }[] = [
  { title: 'Corporate & Government', cat: 'conf', media: 'coke-conference', items: ['Corporate events', 'Conferences', 'Trade & dealer meets', 'Government & institutional events', 'Corporate gifting'] },
  { title: 'Media & Awards', cat: 'awards', media: 'awards-stage', items: ['Award shows', 'Press meets', 'Media conclaves'] },
  { title: 'Launches & Activations', cat: 'launch', media: 'track-day', items: ['Product launches', 'Road shows', 'Retail & branding'] },
  { title: 'Concerts & Experiences', cat: 'live', media: 'almora-b', items: ['Concerts & festivals', 'Theme parties', 'Gaming competitions'] },
];

export const eventTypes = [...serviceGroups.flatMap((g) => g.items)];

// Showreel tabs: loop id plays inline, the full video (with sound) opens on demand.
export const reels = [
  { id: 'almora-b', title: 'Almora Festival 2019', cat: 'live' as const },
  { id: 'droom-band', title: 'Droom Auto Awards', cat: 'awards' as const },
  { id: 'showreel-loop', title: 'Ensembel showreel', cat: 'conf' as const },
];

export const process = ['Discover', 'Define', 'Design', 'Develop', 'Deploy', 'Deliver'];

export const budgets = ['Under ₹5 lakh', '₹5–15 lakh', '₹15–50 lakh', '₹50 lakh – ₹1 crore', 'Above ₹1 crore', 'Not sure yet'];

// Social profiles, shown as icons. `icon` is an SVG path on a 24 x 24 grid.
export const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/73945958/', icon: 'M3.2 8.9h3.7V21H3.2zM5.05 3a2.15 2.15 0 1 1 0 4.3 2.15 2.15 0 0 1 0-4.3zM9.2 8.9h3.55v1.65h.05c.5-.93 1.7-1.92 3.5-1.92 3.75 0 4.45 2.47 4.45 5.68V21h-3.7v-5.93c0-1.42-.03-3.24-1.97-3.24-1.98 0-2.28 1.54-2.28 3.13V21H9.2z' },
  { label: 'YouTube', href: 'https://www.youtube.com/@EnsembelEvents', icon: 'M23 7.2a2.9 2.9 0 0 0-2-2.05C19.2 4.65 12 4.65 12 4.65s-7.2 0-9 .5A2.9 2.9 0 0 0 1 7.2 30 30 0 0 0 .5 12 30 30 0 0 0 1 16.8a2.9 2.9 0 0 0 2 2.05c1.8.5 9 .5 9 .5s7.2 0 9-.5a2.9 2.9 0 0 0 2-2.05 30 30 0 0 0 .5-4.8 30 30 0 0 0-.5-4.8zM9.7 15.4V8.6l6 3.4z' },
  { label: 'Facebook', href: 'https://www.facebook.com/weareensembelevents/', icon: 'M13.6 22v-8.2h2.75l.42-3.2H13.6V8.55c0-.92.26-1.55 1.58-1.55h1.7V4.14A22.6 22.6 0 0 0 14.4 4c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.5v3.2h2.77V22z' },
];

// Shown on the homepage and in llms.txt.
export const faqs = [
  { q: 'What does Ensembel Events do?', a: 'Ensembel Events is an event management company in New Delhi. We plan and produce corporate events, conferences, dealer meets, award shows, press conferences, product launches, road shows, concerts, theme parties and government events.' },
  { q: 'Which cities do you work in?', a: 'Our office is in Chhatarpur, New Delhi. We work across Delhi NCR, including Gurugram, Noida, Greater Noida and Faridabad, and deliver events across India.' },
  { q: 'Who have you worked with?', a: 'Our clients include India Today Group, The Times of India, Network18, Mint, HDFC Bank, Apollo Hospitals, Sun Pharma, Droom and BenQ, among others.' },
  { q: 'How much does an event management company charge in Delhi?', a: 'There is no standard rate. The cost depends on the number of guests, the venue, the stage and sound, artists and travel. Share your date, city, guest count and a budget range, and we will plan to it.' },
  { q: 'How early should we contact you?', a: 'As soon as you have a rough date. Large conferences and festivals need about three months, product launches six to eight weeks, and a simple press meet can be arranged in a few days.' },
  { q: 'How do I get a quote?', a: 'Fill in the enquiry form, message us on WhatsApp or call +91 98111 14797. We respond within one working day.' },
];
