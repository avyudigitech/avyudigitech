
/*
 * Site copy that changes rarely lives here. Edit text in this file and redeploy.
 * Projects, testimonials, team and contact details are managed from /admin.
 * Icons are Phosphor names: https://phosphoricons.com
 * Copy rules: no hyphens inside text, sentence case, no invented facts.
 */

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const heroProof = [
  "Five client projects delivered",
  "10 to 15 days of free support after launch",
  "Custom quote before any work starts",
];

export const tagline = ["We build your website,", "get it found on Google,", "and stay with you after launch."];

export const benefits: { icon: string; title: string; text: string }[] = [
  {
    icon: "shopping-cart",
    title: "Built to sell",
    text: "Product pages, cart and checkout connected to a secure payment gateway, so customers can buy without calling you first.",
  },
  {
    icon: "sliders-horizontal",
    title: "Run it yourself",
    text: "An admin panel to add products, change prices and track orders. No developer needed for everyday updates.",
  },
  {
    icon: "magnifying-glass",
    title: "Found on Google",
    text: "Fast pages, clean structure, titles, descriptions and a sitemap in place from launch day.",
  },
  {
    icon: "device-mobile",
    title: "Works on every phone",
    text: "Designed for mobile first and checked on phones, tablets and desktops before it goes live.",
  },
  {
    icon: "lifebuoy",
    title: "Support after launch",
    text: "10 to 15 days of free support after delivery, then optional maintenance whenever you need it.",
  },
];

export type ServiceGroup = 'build' | 'grow' | 'brand';

export const serviceGroups: { id: ServiceGroup; title: string; text: string }[] = [
  { id: 'build', title: 'Build', text: 'Websites, stores and web apps your business runs on.' },
  { id: 'grow', title: 'Market and grow', text: 'Digital marketing that brings the right customers to you, every month.' },
  { id: 'brand', title: 'Brand, measure and support', text: 'A name people trust, numbers you can see, and help whenever you need it.' },
];

export const services: {
  slug: string;
  group: ServiceGroup;
  icon: string;
  title: string;
  short: string;
  points: string[];
}[] = [
  // Build
  {
    slug: 'business-websites',
    group: 'build',
    icon: 'globe',
    title: 'Business websites',
    short: 'A clear, fast website that explains what you do and turns visitors into calls and enquiries.',
    points: ['Business and corporate websites', 'Landing pages for campaigns', 'Redesigns of slow or dated sites', 'Speed and mobile optimisation'],
  },
  {
    slug: 'ecommerce',
    group: 'build',
    icon: 'shopping-bag',
    title: 'Ecommerce stores',
    short: 'An online store your team can run: products, stock, orders and payments in one place.',
    points: ['Product catalogue, cart and checkout', 'Razorpay, Stripe, PayPal and other gateways', 'Admin panel for products and orders', 'Mobile friendly product pages'],
  },
  {
    slug: 'web-applications',
    group: 'build',
    icon: 'code',
    title: 'Custom web applications',
    short: 'Booking systems, dashboards and internal tools built around how your business actually works.',
    points: ['Booking and enquiry systems', 'Customer and admin dashboards', 'Built with Next.js, Angular and Supabase', 'Secure logins and user roles'],
  },
  {
    slug: 'automation',
    group: 'build',
    icon: 'plugs-connected',
    title: 'Automation and integrations',
    short: 'Connect your website to the tools you already use, so fewer tasks need doing by hand.',
    points: ['Payment gateway setup', 'Leads sent straight to WhatsApp or email', 'CRM and third party API connections', 'Workflow automation'],
  },

  // Market and grow
  {
    slug: 'seo',
    group: 'grow',
    icon: 'magnifying-glass',
    title: 'Search engine optimisation',
    short: 'Rank on Google for what your customers search, so enquiries keep coming without paying for every click.',
    points: ['Keyword and competitor research', 'Technical and on page SEO', 'Blog and content planning', 'Link building and ranking reports'],
  },
  {
    slug: 'local-seo',
    group: 'grow',
    icon: 'map-pin',
    title: 'Local SEO and Google Business Profile',
    short: 'Show up on Google Maps when people nearby search for a business like yours.',
    points: ['Google Business Profile setup and optimisation', 'Photos, posts and updates', 'Local listings and citations', 'Review collection plan'],
  },
  {
    slug: 'social-media',
    group: 'grow',
    icon: 'share-network',
    title: 'Social media management',
    short: 'A steady, on brand presence on Instagram, Facebook and LinkedIn that keeps you in front of customers.',
    points: ['Monthly content calendar', 'Post and carousel design', 'Reels and stories', 'Comment and message management'],
  },
  {
    slug: 'meta-ads',
    group: 'grow',
    icon: 'megaphone',
    title: 'Meta Ads',
    short: 'Instagram and Facebook ads shown to the people most likely to buy, with every lead tracked.',
    points: ['Audience research and targeting', 'Ad creatives and copy', 'Lead generation and sales campaigns', 'Retargeting website visitors'],
  },
  {
    slug: 'google-ads',
    group: 'grow',
    icon: 'target',
    title: 'Google Ads',
    short: 'Appear at the top of Google the moment someone searches for what you sell.',
    points: ['Search campaigns', 'Shopping ads for online stores', 'YouTube and display ads', 'Keyword, bid and budget management'],
  },
  {
    slug: 'content-video',
    group: 'grow',
    icon: 'video-camera',
    title: 'Content and video production',
    short: 'Reels, product shoots and written content that make people stop scrolling and start trusting you.',
    points: ['Reels and short videos', 'Product and shop photography', 'Blog posts and website copy', 'Scripts and captions'],
  },
  {
    slug: 'influencer-marketing',
    group: 'grow',
    icon: 'users-three',
    title: 'Influencer marketing',
    short: 'Partnerships with creators whose followers match your customers, in your city, across India or worldwide.',
    points: ['Creator research and outreach', 'Campaign briefs', 'Collaboration management', 'Results tracking'],
  },
  {
    slug: 'whatsapp-email',
    group: 'grow',
    icon: 'chat-circle-dots',
    title: 'WhatsApp and email marketing',
    short: 'Bring past customers back with offers, updates and reminders they actually open.',
    points: ['WhatsApp Business setup and catalogue', 'Broadcast campaigns', 'Email newsletters', 'Automated follow ups'],
  },

  // Brand, measure and support
  {
    slug: 'branding',
    group: 'brand',
    icon: 'paint-brush',
    title: 'Branding and creative',
    short: 'A consistent look that makes your business feel established everywhere customers see it.',
    points: ['Logo and visual identity', 'Social media creatives', 'Brochures and marketing collateral', 'Brand guidelines'],
  },
  {
    slug: 'reputation',
    group: 'brand',
    icon: 'star',
    title: 'Online reputation management',
    short: 'More good reviews, a reply to every review, and a name people trust when they search for you.',
    points: ['Review generation campaigns', 'Review monitoring and replies', 'Brand mention tracking', 'Handling negative feedback'],
  },
  {
    slug: 'analytics',
    group: 'brand',
    icon: 'chart-line-up',
    title: 'Analytics and conversion optimisation',
    short: 'Know where every enquiry and sale comes from, then improve the pages that matter most.',
    points: ['Google Analytics and Search Console setup', 'Ads and conversion tracking', 'Heatmaps and visitor behaviour', 'Monthly performance reports'],
  },
  {
    slug: 'maintenance',
    group: 'brand',
    icon: 'wrench',
    title: 'Maintenance and support',
    short: 'Fixes, updates and small changes after launch, so your website keeps working as your business grows.',
    points: ['10 to 15 days of free support after launch', 'Ongoing maintenance plans', 'Security and performance updates', 'Content and product updates'],
  },
];

export const plans = [
  {
    name: "Essential",
    tagline: "A simple, professional online presence",
    features: [
      "Business website with your core pages",
      "Designed for mobile, tablet and desktop",
      "Enquiry form and WhatsApp button",
      "Basic SEO and Google Business Profile setup",
      "Help with domain and hosting setup",
    ],
  },
  {
    name: "Growth",
    tagline: "Business websites and online stores",
    highlight: "Our core focus",
    features: [
      "Everything in Essential",
      "Online store with catalogue, cart and checkout",
      "Payment gateway integration",
      "Admin panel for products and orders",
      "On page SEO and Google Analytics",
    ],
  },
  {
    name: "Scale",
    tagline: "Advanced builds and ongoing growth",
    features: [
      "Everything in Growth",
      "Custom web apps and dashboards",
      "Automation and third party integrations",
      "Meta Ads and Google Ads management",
      "Ongoing SEO and maintenance",
    ],
  },
];

export const industries: { icon: string; title: string; text: string }[] = [
  { icon: 'storefront', title: 'Retail shops and boutiques', text: 'Bring walk ins from Google Maps and sell online too.' },
  { icon: 't-shirt', title: 'Fashion and clothing', text: 'Reels and catalogues that turn followers into orders.' },
  { icon: 'diamond', title: 'Jewellery', text: 'Product pages and ads that build trust before a store visit.' },
  { icon: 'shopping-cart', title: 'Ecommerce and D2C brands', text: 'Stores, ads and retargeting built for repeat orders.' },
  { icon: 'buildings', title: 'Real estate', text: 'Project pages, ads and lead capture for every listing.' },
  { icon: 'paint-roller', title: 'Interiors and construction', text: 'Portfolios and local search that win bigger projects.' },
  { icon: 'fork-knife', title: 'Restaurants and cafes', text: 'Google Maps, reviews and reels that fill tables.' },
  { icon: 'airplane-tilt', title: 'Hotels, resorts and travel', text: 'Direct bookings through search, social and offers.' },
  { icon: 'first-aid-kit', title: 'Hospitals and clinics', text: 'Appointment booking and local search for patients nearby.' },
  { icon: 'graduation-cap', title: 'Education and coaching', text: 'Admission campaigns and course pages that fill batches.' },
  { icon: 'scissors', title: 'Salons, spas and fitness', text: 'Bookings, offers and reviews that keep regulars coming back.' },
  { icon: 'car', title: 'Automobile and car rentals', text: 'Fleet pages, Google Ads and booking enquiries.' },
  { icon: 'truck', title: 'Logistics and transport', text: 'Services, fleet details and quote requests online.' },
  { icon: 'briefcase', title: 'Professional services', text: 'Credibility and leads for consultants, CAs and law firms.' },
  { icon: 'factory', title: 'Manufacturing and B2B', text: 'Product catalogues and LinkedIn presence that bring trade enquiries.' },
  { icon: 'rocket-launch', title: 'Startups and new businesses', text: 'A credible launch, and marketing that grows with you.' },
];

export const processSteps: { title: string; text: string; deliverables: string[] }[] = [
  {
    title: 'Discovery call',
    text: 'A free call to understand your business, your customers, your competitors and what success looks like for you.',
    deliverables: ['Free consultation', 'Goals and target customers agreed'],
  },
  {
    title: 'Research and strategy',
    text: 'We study your market and competitors, plan the pages and the keywords your customers search, and send a written scope with a custom quote.',
    deliverables: ['Competitor and keyword research', 'Site plan and written scope', 'Custom quote and timeline'],
  },
  {
    title: 'Design for your approval',
    text: 'You see the look and layout of your key pages first. Your feedback shapes the design before any code is written.',
    deliverables: ['Homepage and key page designs', 'Feedback rounds before the build'],
  },
  {
    title: 'Build and content',
    text: 'We build the site with your branding, set up payments and an admin panel where needed, and share a preview link you can open on your phone.',
    deliverables: ['Mobile first development', 'Payments and admin panel', 'Live preview link'],
  },
  {
    title: 'Test and launch',
    text: 'We check every page on phones and desktops, test forms and payments, then connect your domain and the tools that get you found.',
    deliverables: ['Speed, mobile and payment testing', 'Domain, SSL and hosting', 'Analytics, Search Console and Google Business Profile'],
  },
  {
    title: 'Handover, support and growth',
    text: 'We train your team to manage the site and support you free for 10 to 15 days. After that, add maintenance or marketing whenever you want to grow.',
    deliverables: ['Training and handover', '10 to 15 days of free support', 'Optional maintenance and marketing'],
  },
];

export const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on what you need: the number of pages, whether you sell online, and the integrations involved. We send a custom quote based on your requirements before any work starts, so you know the cost upfront.",
  },
  {
    q: "Why should we trust AVYU Digitech?",
    a: "You can open our live client projects in the portfolio, talk to us before you commit, and review the work as it is built. The written scope that comes with your quote makes clear what we will deliver.",
  },
  {
    q: "What does the process look like?",
    a: "Three steps. We understand your requirements and send a quote, we design and build with your feedback on a preview link, then we launch and support you.",
  },
  {
    q: "Who maintains the website after launch?",
    a: "Every project includes 10 to 15 days of free support after delivery to resolve any initial issues. After that you can choose an ongoing maintenance plan, or manage everyday updates yourself.",
  },
  {
    q: "Can we add products and manage orders ourselves?",
    a: "Yes. Online stores we build come with an admin panel where you can add products, change prices and stock, and track orders without touching code. We walk your team through it at handover.",
  },
  {
    q: "Is online payment on our website secure?",
    a: "We integrate established payment gateways such as Razorpay. Card and UPI details are handled by the gateway rather than stored on your website, and the site runs on HTTPS.",
  },
  {
    q: "Will the website work properly on mobile?",
    a: "Yes. Most of your customers will visit on a phone, so we design for mobile first and check every page on phones, tablets and desktops before launch.",
  },
  {
    q: "Will customers find us on Google?",
    a: "Every site launches with SEO basics in place: clean structure, fast pages, titles, descriptions and a sitemap. For stronger visibility over time, we offer ongoing SEO as a separate service.",
  },
  {
    q: "Do you work with businesses outside India?",
    a: "Yes. We work with businesses across India and in other countries. Most of the work happens over video calls, WhatsApp and email with shared preview links, and we schedule calls around your time zone.",
  },
  {
    q: "What technology do you use?",
    a: "Mostly Next.js, Angular and Supabase, deployed on platforms such as Vercel, with payment gateways for online stores. We pick the stack based on what your project needs.",
  },
  {
    q: "Do you also handle digital marketing?",
    a: "Yes. Along with websites we offer SEO, Google Business Profile, social media management, Meta and Google Ads, content and video, influencer, WhatsApp and email marketing, and reputation management. You can take one service or combine them.",
  },
  {
    q: "How soon will marketing show results?",
    a: "Ads can start bringing enquiries soon after a campaign goes live. SEO and organic social media build steadily over a few months. We agree on goals upfront and share reports so you can see what is working.",
  },
  {
    q: "Can you redesign our existing website?",
    a: "Yes. We can redesign your current site, improve its speed and mobile layout, or rebuild it on a modern stack while keeping your content.",
  },
];

export const technologies: { group: string; icon: string; items: string[] }[] = [
  { group: 'Websites and apps', icon: 'code', items: ['Next.js', 'Angular', 'React', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend and data', icon: 'database', items: ['Supabase', 'PostgreSQL', 'Node.js'] },
  { group: 'Payments', icon: 'credit-card', items: ['Razorpay', 'UPI', 'Stripe', 'PayPal', 'Other payment gateways'] },
  { group: 'Hosting', icon: 'cloud', items: ['Vercel', 'Custom domains', 'SSL'] },
  { group: 'Marketing and analytics', icon: 'chart-line-up', items: ['Google Analytics', 'Search Console', 'Meta Ads', 'Google Ads'] },
];

/*
 * Reviews section. Real reviews come from /admin > Testimonials and replace these automatically.
 * Until you add a real one, these SAMPLE cards fill the layout and each carries a visible "Sample" tag.
 * Set showSampleReviews to false to hide the section completely until real reviews exist.
 */
export const showSampleReviews = true;

export const sampleReviews: import('./types').Testimonial[] = [
  { id: 's1', name: 'Lakshmi R.', role: 'Boutique owner', company: 'Hyderabad', quote: 'Our store went from Instagram DMs to a proper website with UPI checkout. Customers now order even while we sleep.', photo_url: null, rating: 5, published: true, sort_order: 1 },
  { id: 's2', name: 'Ravi T.', role: 'Restaurant owner', company: 'Vijayawada', quote: 'Our Google listing finally shows up when people search nearby. Weekend tables fill up much faster.', photo_url: null, rating: 5, published: true, sort_order: 2 },
  { id: 's3', name: 'Priya D.', role: 'Dental clinic', company: 'Guntur', quote: 'Patients book appointments online now, and the reviews on our site build trust before they visit.', photo_url: null, rating: 5, published: true, sort_order: 3 },
  { id: 's4', name: 'Arjun M.', role: 'Car rentals', company: 'Hyderabad', quote: 'Booking enquiries come straight to WhatsApp now. The site loads fast even on slow phones.', photo_url: null, rating: 5, published: true, sort_order: 4 },
  { id: 's5', name: 'Fatima S.', role: 'Skincare brand', company: 'Bengaluru', quote: 'One team handles our store, ads and reels. No more chasing three different vendors.', photo_url: null, rating: 5, published: true, sort_order: 5 },
  { id: 's6', name: 'Mohammed A.', role: 'Logistics firm', company: 'Hyderabad', quote: 'A clean, professional website that finally matches how serious our business is. Support after launch was quick.', photo_url: null, rating: 5, published: true, sort_order: 6 },
  { id: 's7', name: 'Sneha K.', role: 'Jewellery store', company: 'Bengaluru', quote: 'They understood our customers before designing anything. The product pages look as premium as our showroom.', photo_url: null, rating: 5, published: true, sort_order: 7 },
  { id: 's8', name: 'Karthik N.', role: 'Real estate consultant', company: 'Hyderabad', quote: 'Every project page captures leads, and we can see which ad brought in each one.', photo_url: null, rating: 5, published: true, sort_order: 8 },
  { id: 's9', name: 'Anusha V.', role: 'Coaching institute', company: 'Tirupati', quote: 'Our admission campaign brought more enquiries than any season before, and we could track every one.', photo_url: null, rating: 5, published: true, sort_order: 9 },
];
