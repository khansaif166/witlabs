import { websitePlans, marketingPlans, appPlans, launchPackage } from './pricing';

export type ServiceKey = 'website-design' | 'seo' | 'digital-marketing' | 'lms-app';

export interface PricingCard {
  name: string;
  label?: string;
  price: string;
  suffix?: string;
  note?: string;
  featured?: boolean;
  items: string[];
}

export interface ServicePage {
  slug: string;
  key: ServiceKey;
  name: string;
  menuDesc: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  intro: string;
  facts: { value: string; label: string }[];
  problemsTitle: string;
  problems: string[];
  deliverablesTitle: string;
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  pricingTitle: string;
  pricingNote: string;
  pricing: PricingCard[];
  pricingHref: string;
  // Case studies tagged with any of these keys are shown on the page.
  caseStudyServices: ServiceKey[];
  caseStudiesTitle: string;
  faqs: { q: string; a: string }[];
  relatedInsights: { title: string; href: string }[];
}

const take = (items: string[], n = 7) => items.filter((i) => !/charged as per scope/i.test(i)).slice(0, n);

export const servicePages: ServicePage[] = [
  {
    slug: 'website-design-bangalore',
    key: 'website-design',
    name: 'Website Design',
    menuDesc: 'Conversion-first websites for Bangalore businesses',
    seoTitle: 'Website Design Company in Bangalore | WitLabs',
    seoDescription: 'Website design company in Bangalore building fast, mobile-first business websites that bring enquiries. Plans from ₹11,999 with domain and hosting.',
    keywords: ['website design company in Bangalore', 'web design company Bangalore', 'web development company in Bangalore', 'affordable website design Bangalore', 'business website design Bangalore'],
    kicker: 'Website Design · Bengaluru',
    h1: 'Website design company in Bangalore that builds for enquiries',
    intro: 'We design and build fast, mobile-first websites for Bangalore businesses that need more than a good-looking brochure. Every page is planned around one job: turning a visitor into a call, WhatsApp message or form enquiry.',
    facts: [
      { value: '₹11,999', label: 'websites from, one-time' },
      { value: '3 days', label: 'starter delivery' },
      { value: '1 year', label: 'domain + hosting included' },
    ],
    problemsTitle: 'Sound familiar?',
    problems: [
      'Your website looks fine, but almost nobody contacts you through it.',
      'It is slow or awkward on mobile, where most of your customers are.',
      'You do not show up on Google when people search for what you do.',
      'Your agency registered the domain in their name, or disappeared after launch.',
      'Updating a price or adding a project means waiting days for a developer.',
    ],
    deliverablesTitle: 'What every WitLabs website includes',
    deliverables: [
      { title: 'Page strategy before design', text: 'We map what your buyers need to see and in what order, before a single screen is designed.' },
      { title: 'Mobile-first design', text: 'Designed for the phone first, then scaled up. Big tap targets, readable text, no pinch-zooming.' },
      { title: 'Fast loading', text: 'Modern, lightweight builds that load in about 3 seconds on mobile data.' },
      { title: 'Built-in SEO', text: 'Proper titles, descriptions, headings, image alt text, sitemap and structured data from day one.' },
      { title: 'WhatsApp, call and forms', text: 'Clear ways to contact you on every page, with enquiries routed to you instantly.' },
      { title: 'You own everything', text: 'Domain registered in your name, full access handed over, and no lock-in.' },
    ],
    process: [
      { title: 'Discovery call', text: 'A 20-minute call to understand your business, customers and goals.' },
      { title: 'Plan and content', text: 'We agree the page structure and collect your content, photos and details.' },
      { title: 'Design and build', text: 'You review the design and staging site, with rounds of changes included.' },
      { title: 'Launch and support', text: 'We go live, set up Google tools, and support you after launch.' },
    ],
    pricingTitle: 'Website design pricing',
    pricingNote: 'One-time prices. Domain and hosting for the first year included in every plan.',
    pricing: websitePlans.map((p) => ({ name: p.name, label: p.label, price: p.price, note: p.delivery, featured: p.featured, items: take(p.items) })),
    pricingHref: '/pricing/#website-pricing',
    caseStudyServices: ['website-design'],
    caseStudiesTitle: 'Websites we have built',
    faqs: [
      { q: 'How much does website design cost in Bangalore?', a: 'Most small business websites in Bangalore cost between ₹8,000 and ₹50,000 depending on pages and features. WitLabs website plans start at ₹11,999 one-time, including domain and hosting for the first year.' },
      { q: 'How long does it take to build a website?', a: 'A 5-page starter website can be ready in 3 days once we have your content. Business websites take about 7 days and larger custom websites about 15 days.' },
      { q: 'Will my website be registered in my name?', a: 'Yes. The domain is registered in your name and you get full access. You own the website.' },
      { q: 'Do you meet clients in person in Bangalore?', a: 'Yes. We work remotely and are happy to meet at your office anywhere in Bengaluru, or on Google Meet if that is easier.' },
      { q: 'Is SEO included in the website price?', a: 'Basic SEO setup is included in every plan. Business and Growth plans include on-page SEO for all pages, Google Business Profile, Analytics and Search Console setup.' },
      { q: 'Can I update the website myself?', a: 'Yes, simple content updates can be handed over to you. Changes within the free support window are included; after that, changes are charged by scope.' },
    ],
    relatedInsights: [
      { title: 'How to choose a website design company in Bangalore', href: '/insights/website-design-company-bangalore-guide/' },
      { title: 'Why is my website not showing on Google?', href: '/insights/website-not-showing-on-google/' },
      { title: 'Web development services for real estate', href: '/insights/web-development-services-for-real-estate/' },
      { title: 'Digital marketing services for small business', href: '/insights/digital-marketing-services-for-small-business/' },
    ],
  },
  {
    slug: 'seo-company-bangalore',
    key: 'seo',
    name: 'SEO & Local SEO',
    menuDesc: 'Rank on Google and Maps where customers search',
    seoTitle: 'SEO Company in Bangalore | Local SEO & Maps | WitLabs',
    seoDescription: 'SEO company in Bangalore helping local businesses rank on Google and Maps. Local SEO, Google Business Profile, on-page SEO and content from ₹5,999/month.',
    keywords: ['SEO company in Bangalore', 'local SEO services Bangalore', 'Google Business Profile optimization Bangalore', 'SEO services for small business', 'rank on Google Maps Bangalore'],
    kicker: 'SEO & Local SEO · Bengaluru',
    h1: 'SEO company in Bangalore for businesses that want to be found',
    intro: 'Most of your customers search before they call. We help Bangalore businesses show up on Google Search and Google Maps for the searches that bring real enquiries, with honest reporting and no ranking guarantees we cannot keep.',
    facts: [
      { value: '₹4,999', label: 'one-time Google setup' },
      { value: '₹5,999', label: 'monthly SEO from' },
      { value: 'Maps + Search', label: 'local and organic' },
    ],
    problemsTitle: 'Signs your SEO needs work',
    problems: [
      'Competitors show up on Google Maps for your service, and you do not.',
      'Your Google Business Profile has few photos, few reviews or wrong details.',
      'Your website gets visitors, but not for searches that bring customers.',
      'You paid for SEO before and never saw a clear report of what changed.',
      'Your pages have no proper titles, descriptions or structure for Google to read.',
    ],
    deliverablesTitle: 'What our SEO work covers',
    deliverables: [
      { title: 'Technical SEO audit', text: 'Speed, indexing, mobile issues, broken links and structured data, with a prioritised fix list.' },
      { title: 'Keyword research', text: 'The searches your buyers actually use, including Bangalore area and service-specific terms.' },
      { title: 'On-page optimisation', text: 'Titles, descriptions, headings, internal links and content on the pages that matter.' },
      { title: 'Google Business Profile', text: 'Setup or clean-up, categories, services, photos, posts and a simple review process.' },
      { title: 'Content that ranks', text: 'Useful service pages and blog posts written around real customer questions.' },
      { title: 'Monthly reporting', text: 'Plain-language reports on rankings, traffic, calls and enquiries, not vanity numbers.' },
    ],
    process: [
      { title: 'Audit', text: 'We review your website, Google profile and competitors to find the biggest gaps.' },
      { title: 'Foundations', text: 'We fix technical issues and set up Search Console, Analytics and your Google profile.' },
      { title: 'Optimise and publish', text: 'We improve key pages and publish content around high-intent searches.' },
      { title: 'Measure and improve', text: 'Monthly reporting and adjustments based on what is bringing enquiries.' },
    ],
    pricingTitle: 'SEO pricing',
    pricingNote: 'Start with the one-time Google setup, then build visibility month by month.',
    pricing: launchPackage
      .filter((p) => /Post-Launch|SEO/i.test(p.name))
      .map((p, i) => ({ name: p.name, price: p.price, suffix: p.suffix, note: p.note, featured: i === 1, items: take(p.items.filter((item) => !/solar/i.test(item))) })),
    pricingHref: '/pricing/#launch-package',
    caseStudyServices: ['seo'],
    caseStudiesTitle: 'SEO and local visibility work',
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'Local improvements such as Google Business Profile changes can show within weeks. Organic rankings for competitive searches usually take 3 to 6 months of consistent work.' },
      { q: 'Can you guarantee first page on Google?', a: 'No, and no honest SEO company can. Google itself says no one can guarantee a #1 ranking. We focus on the work that improves your chances and report the results clearly.' },
      { q: 'What is local SEO?', a: 'Local SEO helps your business appear when people search for a service near them, for example "interior designer in Whitefield", on Google Search and Google Maps.' },
      { q: 'Do I need a website for local SEO?', a: 'A Google Business Profile alone can bring calls, but a good website makes your profile rank and convert better. The two work best together.' },
      { q: 'Can you help if I work from home and have no office address?', a: 'Yes. Google supports service-area businesses that hide their address. We set up your profile with the areas you serve instead.' },
      { q: 'How much does SEO cost in Bangalore?', a: 'Our Google setup is ₹4,999 one-time and monthly SEO starts at ₹5,999. Larger campaigns are quoted by scope.' },
    ],
    relatedInsights: [
      { title: 'How to rank on Google Maps in Bangalore', href: '/insights/how-to-rank-on-google-maps-bangalore/' },
      { title: 'Why is my website not showing on Google?', href: '/insights/website-not-showing-on-google/' },
      { title: 'How to choose a website design company in Bangalore', href: '/insights/website-design-company-bangalore-guide/' },
      { title: 'Digital marketing services for small business', href: '/insights/digital-marketing-services-for-small-business/' },
      { title: 'Digital marketing for interior designers', href: '/insights/best-digital-marketing-agency-in-india-for-interior-designers/' },
    ],
  },
  {
    slug: 'digital-marketing-agency-bangalore',
    key: 'digital-marketing',
    name: 'Digital Marketing',
    menuDesc: 'Google Ads and Meta Ads that bring real leads',
    seoTitle: 'Digital Marketing Agency in Bangalore | Ads | WitLabs',
    seoDescription: 'Digital marketing agency in Bangalore running Google Ads and Meta Ads for small businesses. Lead-focused campaigns, WhatsApp leads, from ₹17,999/month.',
    keywords: ['digital marketing agency in Bangalore', 'Google Ads agency Bangalore', 'Meta ads agency Bangalore', 'digital marketing for small business Bangalore', 'lead generation agency Bangalore'],
    kicker: 'Digital Marketing · Bengaluru',
    h1: 'Digital marketing agency in Bangalore focused on leads, not likes',
    intro: 'We plan and run Google Ads and Meta Ads for Bangalore businesses that need enquiries they can follow up. Every campaign is tied to a landing page, a tracking setup and a WhatsApp or call path, so you can see what your ad spend brings back.',
    facts: [
      { value: '₹17,999', label: 'per month, from' },
      { value: 'Google + Meta', label: 'ad platforms' },
      { value: 'Weekly', label: 'campaign optimisation' },
    ],
    problemsTitle: 'Where ad budgets usually leak',
    problems: [
      'Ads send people to a homepage instead of a focused landing page.',
      'Leads arrive, but nobody tracks which ad or keyword brought them.',
      'Campaigns are set once and left running without optimisation.',
      'Reports show clicks and impressions, but not enquiries or cost per lead.',
      'WhatsApp leads go unanswered for hours and turn cold.',
    ],
    deliverablesTitle: 'What our campaigns include',
    deliverables: [
      { title: 'Audience and keyword research', text: 'Who to reach, where, and with which searches or interests, before any budget is spent.' },
      { title: 'Campaign setup', text: 'Google Search, Meta (Facebook and Instagram) and retargeting campaigns built properly from the start.' },
      { title: 'Ad copy and creative direction', text: 'Clear offers and messages written for your buyers, with creative testing on higher plans.' },
      { title: 'Landing page review', text: 'We make sure the page behind the ad is built to convert, or build one with you.' },
      { title: 'Lead routing', text: 'WhatsApp lead routing and a lead tracking sheet, so every enquiry is followed up.' },
      { title: 'Reporting', text: 'Monthly reports on spend, leads and cost per lead, with strategy calls to plan the next month.' },
    ],
    process: [
      { title: 'Goals and budget', text: 'We agree the offer, target areas, budget and what a good lead looks like.' },
      { title: 'Setup and tracking', text: 'Campaigns, conversion tracking and lead routing are set up and tested.' },
      { title: 'Launch and optimise', text: 'Campaigns go live and are optimised every week based on lead quality.' },
      { title: 'Report and scale', text: 'Monthly review of results, then we scale what works and cut what does not.' },
    ],
    pricingTitle: 'Digital marketing pricing',
    pricingNote: 'Monthly management fee. Ad spend is paid directly to Google or Meta and is separate.',
    pricing: marketingPlans.map((p) => ({ name: p.name, label: p.badge, price: p.price, suffix: p.suffix, featured: p.featured, items: take(p.items) })),
    pricingHref: '/pricing/#marketing-pricing',
    caseStudyServices: ['digital-marketing', 'seo'],
    caseStudiesTitle: 'Lead generation work',
    faqs: [
      { q: 'How much should I spend on Google Ads or Meta Ads?', a: 'It depends on your industry and area, but most small businesses in Bangalore start with ₹15,000 to ₹50,000 a month in ad spend. We recommend a budget during the planning call.' },
      { q: 'Is ad spend included in your fee?', a: 'No. Our fee covers strategy, setup and management. Ad spend is paid directly to Google or Meta, so you keep full control of the budget.' },
      { q: 'Google Ads or Meta Ads: which is better?', a: 'Google Ads captures people already searching for your service. Meta Ads creates demand among people who match your customer profile. Many businesses use both; our Growth plan runs them together.' },
      { q: 'How soon will I get leads?', a: 'Search campaigns often bring enquiries in the first week. The first month is about learning what works, then cost per lead usually improves with optimisation.' },
      { q: 'Do I need a new website to run ads?', a: 'Not always. We review your current pages first. If they are not built to convert, a focused landing page usually pays for itself quickly.' },
      { q: 'Is there a minimum contract?', a: 'Campaigns need a few weeks to learn and optimise, so we recommend at least 3 months to judge results properly.' },
    ],
    relatedInsights: [
      { title: 'Digital marketing services for small business', href: '/insights/digital-marketing-services-for-small-business/' },
      { title: 'Digital marketing for interior designers', href: '/insights/best-digital-marketing-agency-in-india-for-interior-designers/' },
      { title: 'Web development services for real estate', href: '/insights/web-development-services-for-real-estate/' },
    ],
  },
  {
    slug: 'lms-app-development',
    key: 'lms-app',
    name: 'LMS & App Development',
    menuDesc: 'LMS, marketplaces, CRM and booking systems',
    seoTitle: 'LMS & App Development Company in Bangalore | WitLabs',
    seoDescription: 'LMS and web app development in Bangalore: learning platforms for coaching institutes, marketplaces, CRM, booking systems and e-commerce from ₹34,999.',
    keywords: ['LMS development company India', 'LMS for coaching institutes', 'web app development Bangalore', 'CRM development for small business', 'marketplace website development'],
    kicker: 'LMS & App Development',
    h1: 'LMS and app development for institutes and growing businesses',
    intro: 'We build learning platforms, marketplaces, CRMs, booking systems and online stores that fit how your team and customers actually work. Practical software, scoped clearly and priced upfront, without enterprise bloat.',
    facts: [
      { value: '₹34,999', label: 'apps from' },
      { value: 'LMS', label: 'for coaching institutes' },
      { value: 'Fixed', label: 'scope and price upfront' },
    ],
    problemsTitle: 'When off-the-shelf tools stop working',
    problems: [
      'Student tests, attendance and progress are tracked across WhatsApp groups and spreadsheets.',
      'Leads and follow-ups live in different places, and some fall through the cracks.',
      'Bookings are taken by phone and managed in a notebook.',
      'Generic SaaS tools charge per user and still do not fit your process.',
      'You want an online store or marketplace that you fully own.',
    ],
    deliverablesTitle: 'What we build',
    deliverables: [
      { title: 'LMS / education platforms', text: 'Courses, students, tests, attendance and progress tracking, with admin tools for the institute.' },
      { title: 'Marketplaces and directories', text: 'Buyer and seller journeys, listings, categories, search and direct enquiries.' },
      { title: 'CRM and lead systems', text: 'A central lead pipeline with follow-up reminders, team assignment and status tracking.' },
      { title: 'Booking and appointments', text: 'Customer booking, admin calendar and automated confirmations and reminders.' },
      { title: 'E-commerce', text: 'Product catalogue, cart, checkout and payments, with an order dashboard.' },
      { title: 'Dashboards and automation', text: 'Internal tools and integrations that remove repetitive manual work.' },
    ],
    process: [
      { title: 'Workflow mapping', text: 'We map how your team works today and where software will save the most time.' },
      { title: 'Scope and prototype', text: 'A clear feature list, fixed price and clickable screens before development starts.' },
      { title: 'Build and test', text: 'Development in stages, with demos so you can test real features early.' },
      { title: 'Launch and train', text: 'We launch, train your team and support you as people start using it.' },
    ],
    pricingTitle: 'App and LMS pricing',
    pricingNote: 'Starting prices. Every project gets a written scope and fixed quote before work begins.',
    pricing: appPlans.map((p) => ({ name: p.name, price: p.price, suffix: 'starts from', featured: /LMS/.test(p.name), items: p.items })),
    pricingHref: '/pricing/#app-pricing',
    caseStudyServices: ['lms-app'],
    caseStudiesTitle: 'Platforms we have built',
    faqs: [
      { q: 'How much does an LMS cost to build?', a: 'Our LMS / education platforms start at ₹1,49,999. The final price depends on features such as live classes, test engines, payments and parent access, and is fixed in writing before work starts.' },
      { q: 'Why build a custom LMS instead of using an existing one?', a: 'Off-the-shelf platforms charge per student and rarely fit how coaching institutes run tests, batches and attendance. A custom LMS fits your process and you own it.' },
      { q: 'How long does it take to build an app or LMS?', a: 'Simple systems take a few weeks. Larger platforms are built in stages over one to three months, with working demos along the way.' },
      { q: 'Will it work on mobile?', a: 'Yes. Everything we build is mobile-first, because most students and customers use their phones.' },
      { q: 'Do I own the code and data?', a: 'Yes. You own your platform and your data.' },
      { q: 'Do you provide support after launch?', a: 'Yes. Every project includes a support window after launch, and ongoing maintenance plans are available.' },
    ],
    relatedInsights: [
      { title: 'Web development services for real estate', href: '/insights/web-development-services-for-real-estate/' },
      { title: 'Digital marketing services for small business', href: '/insights/digital-marketing-services-for-small-business/' },
    ],
  },
];

export const servicePageByKey = Object.fromEntries(servicePages.map((s) => [s.key, s])) as Record<ServiceKey, ServicePage>;
