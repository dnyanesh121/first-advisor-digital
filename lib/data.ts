/* Generated from the original static site data.js — all copy preserved. */

export interface Stat { big: string; label: string }
export interface SiteConfig {
  brand: string; group: string; hashtag: string; city: string; phone: string; phoneRaw: string;
  whatsapp: string; email: string; careersEmail: string; partnersEmail: string; address: string;
  branches: { city: string; address: string }[]; hours: string; founded: string; legalEntity: string;
  cin: string; gstin: string; groupUrl: string; auditWorth: string; minAdSpend: string; rating: string;
  stats: Stat[];
}
export interface Feature { t: string; d?: string; icon?: string }
export interface Package { name: string; desc: string; price: string; popular?: boolean; items: string[] }
export interface Faq { q: string; a: string }
export interface Service {
  key: string; name: string; short?: string; long?: string; icon: string; art: string; home?: boolean;
  tile: string; tileCta: string; title: string; intro: string; problem: [string, string][];
  included: string[]; kpis: string[]; faqs: Faq[]; cta: string; meta: [string, string]; packages?: Package[];
}
export interface Testimonial { text: string; name: string; role: string; rating: number }
export interface CaseStudy { id: number; client: string; art: string; tags: string[]; challenge: string; did: string[]; results: string[] }
export interface Leader { name: string; role: string; bio: string; ini: string }
export interface Milestone { y: string; t: string }
export interface PartnerPlan { name: string; how: string; earn: string; icon: string; popular?: boolean }
export interface Role { t: string; team: string; type: string; icon: string }
export interface Post { id: number; cat: string; art: string; date: string; read: number; title: string; excerpt: string; body: [string, string][] }

/* ==========================================================================
   First Advisors Digital — site content
   All copy lives here so pages stay in sync. Anything in [square brackets]
   is a placeholder: replace it with real, verifiable details before launch.
   Never publish stats, testimonials, results or client logos you can't back up.
   ========================================================================== */


export const CONFIG: SiteConfig = {
  brand: "First Advisors Digital",
  group: "First Advisors Group",
  hashtag: "#GrowthMeinFirst",          // ← campaign hashtag (PDF placeholder was #GrowthKoKaroLift)
  city: "Mumbai",
  phone: "1800-890-9195",               // ← replace with the agency's sales number if different
  phoneRaw: "18008909195",
  whatsapp: "[add]",                    // ← WhatsApp business number, digits only, e.g. 919876543210
  email: "support@firstadvisorsinsurance.com",   // ← e.g. hello@youragency.com
  careersEmail: "[add careers email]",
  partnersEmail: "[add partners email]",
  address: "Office No. 410, A Wing, Express Zone, Western Express Highway, Malad East, Mumbai 400097, Maharashtra",
  branches: [{ city: "[add city]", address: "[add branch address]" }],
  hours: "Mon–Sat, 10 am – 7 pm",
  founded: "[year]",
  legalEntity: "[add registered company name]",
  cin: "[if applicable]",
  gstin: "[add GSTIN]",
  groupUrl: "https://advisor-group-company.netlify.app/",
  auditWorth: "₹[15,000]",
  minAdSpend: "₹[30,000]",
  rating: "[4.9]",
  /* trust stats — replace each [X] with a real, provable figure */
  stats: [
    { big: "[X]+", label: "brands grown across D2C, real estate, healthcare, education and B2B" },
    { big: "₹[X] Cr+", label: "ad spend managed on Google and Meta" },
    { big: "In-house", label: "team of strategists, designers, writers and developers. Nothing outsourced." },
    { big: "[96]%", label: "client retention year on year" }
  ]
};

/* ---------- lead form options (home, service pages, free audit) ---------- */
export const NEEDS: string[] = ["SEO", "Social Media", "Performance Ads", "Website", "Content", "Email & WhatsApp", "Not sure, guide me"];
export const BUDGETS: string[] = ["Under ₹25k", "₹25k – 1L", "₹1L – 5L", "₹5L+"];
export const INDUSTRIES: string[] = ["D2C / E-commerce", "Real Estate", "Healthcare", "Education", "B2B / SaaS", "Finance & Insurance", "Hospitality & Food", "Retail / Local business", "Other"];

/* ---------- shared 4-step process ---------- */
export const PROCESS: Feature[] = [
  { t: "Audit", icon: "search", d: "We study your website, competitors, past campaigns and analytics to find the gaps." },
  { t: "Strategy", icon: "target", d: "You get a clear 90-day plan with goals, channels, budget split and KPIs." },
  { t: "Execute", icon: "rocket", d: "Our in-house team builds, launches and optimises, with weekly updates." },
  { t: "Measure & scale", icon: "chart", d: "Live dashboards and monthly reviews. We double down on what works and cut what doesn't." }
];

/* ---------- services ----------
   key = URL slug (service.html?s=key → /services/key in React)
   tile = home page tile text + button; problem / results = page sections. */
export const SERVICES: Service[] = [
  {
    key: "seo", name: "SEO", long: "Search Engine Optimisation", icon: "search", art: "seo", home: true,
    tile: "Rank on page one and stay there.", tileCta: "Get Free SEO Audit",
    title: "Get found by customers who are <em>already searching for you</em>",
    intro: "Ranking on page two is like not existing. Our SEO programme gets your website in front of high-intent buyers on Google and AI search, and keeps it there.",
    problem: [
      ["Invisible on page two", "Competitors take the clicks for the searches that matter most to you."],
      ["Traffic that doesn't convert", "Visitors arrive for the wrong keywords and leave without enquiring."],
      ["Missing from AI answers", "Google AI Overviews and chat assistants recommend other brands in your category."]
    ],
    included: ["Technical SEO audit and fixes", "Keyword research and mapping", "On-page optimisation", "Local SEO and Google Business Profile", "Content and blog strategy", "Quality link building", "AI search (GEO/AEO) optimisation", "Monthly ranking and traffic reports"],
    kpis: ["Keyword rankings", "Organic traffic", "Leads from organic search", "Google Business Profile calls & directions"],
    faqs: [
      { q: "How long does SEO take?", a: "Most clients see early movement in 3 months and meaningful traffic growth in 6–12 months." },
      { q: "Do you guarantee #1 rankings?", a: "No honest agency can. We guarantee transparent work, clear reporting and a strategy built on what Google rewards." },
      { q: "Do you do local SEO?", a: "Yes, including Google Business Profile, citations and location pages." }
    ],
    cta: "Get My Free SEO Audit",
    meta: ["SEO Services in Mumbai – Rank Higher on Google", "Technical, local and content SEO that brings high-intent traffic. Get a free SEO audit from our certified team."]
  },
  {
    key: "social-media-marketing", name: "Social Media Marketing", short: "Social Media", icon: "thumbs", art: "social", home: true,
    tile: "Content people stop scrolling for.", tileCta: "Get Personalised Plan",
    title: "Social media that builds a community, <em>not just a feed</em>",
    intro: "Posting every day isn't a strategy. We create thumb-stopping content, grow engaged followers and turn them into customers.",
    problem: [
      ["Posting without a plan", "Random posts, no theme, no measurable goal behind the calendar."],
      ["Followers who never buy", "Likes go up, but enquiries and sales from social stay flat."],
      ["No time to keep up", "Reels, trends and replies need daily attention your team doesn't have."]
    ],
    included: ["Platform strategy (Instagram, LinkedIn, Facebook, YouTube, X)", "Monthly content calendar", "Reels, carousels and static creatives", "Copywriting and hashtags", "Community management", "Influencer collaborations", "Monthly analytics"],
    packages: [
      { name: "Starter", desc: "12 posts / month", price: "₹[X]/month", items: ["12 posts a month", "Monthly content calendar", "Copywriting and hashtags", "Monthly analytics"] },
      { name: "Growth", desc: "20 posts + 8 reels", price: "₹[X]/month", popular: true, items: ["20 posts + 8 reels a month", "Everything in Starter", "Community management", "Story designs"] },
      { name: "Premium", desc: "Daily posting, shoots, influencers", price: "₹[X]/month", items: ["Daily posting", "In-studio or on-location shoots", "Influencer collaborations", "Everything in Growth"] }
    ],
    kpis: ["Reach and engagement rate", "Follower growth", "Profile visits and link clicks", "Enquiries from social"],
    faqs: [
      { q: "Do we need to approve posts?", a: "Yes, you approve the monthly calendar before anything goes live." },
      { q: "Do you shoot videos?", a: "Yes, in-studio or on location, depending on your package." }
    ],
    cta: "Get a Personalised Social Plan",
    meta: ["Social Media Marketing Agency in Mumbai", "Strategy, reels, creatives and community management that turn followers into customers. Get a personalised social plan."]
  },
  {
    key: "performance-marketing", name: "Performance Ads", long: "Performance Marketing (Google & Meta)", icon: "target", art: "ads", home: true,
    tile: "Google & Meta ads that pay for themselves.", tileCta: "Get Personalised Plan",
    title: "Ads that <em>pay for themselves</em>",
    intro: "Every rupee you spend should come back with friends. We run Google, Meta, LinkedIn and YouTube campaigns obsessed with cost per lead and return on ad spend, not vanity clicks.",
    problem: [
      ["Rising cost per lead", "Budgets grow every quarter while lead quality falls."],
      ["Broken tracking", "You can't tell which campaign, ad or keyword produced a sale."],
      ["Set-and-forget campaigns", "Ads run for months without new creatives, audiences or tests."]
    ],
    included: ["Google Search, Display, Shopping and Performance Max", "Meta (Facebook & Instagram) ads", "LinkedIn lead generation", "YouTube ads", "Landing page design and CRO", "Conversion tracking (GA4, pixels, CAPI)", "A/B testing of creatives and audiences", "Weekly optimisation"],
    kpis: ["Cost per lead (CPL)", "Return on ad spend (ROAS)", "Conversion rate", "Qualified leads and sales"],
    faqs: [
      { q: "What's the minimum ad budget?", a: "We recommend at least ₹[30,000]/month in ad spend for reliable data." },
      { q: "Do you mark up ad spend?", a: "Never. You pay platforms directly; we charge a flat management fee." },
      { q: "Who owns the ad accounts?", a: "You do, always." }
    ],
    cta: "Get a Free Ads Audit",
    meta: ["Google & Meta Ads Agency – First Advisors Digital", "ROI-focused Google, Meta, LinkedIn and YouTube ads. No markup on ad spend, full account ownership. Free ads audit."]
  },
  {
    key: "website-design", name: "Website Design", long: "Website Design & Development", icon: "monitor", art: "web", home: true,
    tile: "Fast, beautiful sites built to convert.", tileCta: "Get a Quote",
    title: "Websites that look great and <em>work even harder</em>",
    intro: "Your website is your best salesperson, working 24×7. We design fast, mobile-first, SEO-ready websites built to turn visitors into enquiries and sales.",
    problem: [
      ["Slow and dated", "Pages take too long to load on mobile and visitors leave."],
      ["Pretty but not selling", "No clear path from landing to enquiry, call or checkout."],
      ["Hard to update", "Every small change needs a developer and a week of waiting."]
    ],
    included: ["UX/UI design", "WordPress, Shopify and custom builds", "E-commerce stores", "Landing pages", "Speed and Core Web Vitals optimisation", "On-page SEO setup", "Analytics and CRM integration", "Maintenance plans"],
    kpis: ["Page speed and Core Web Vitals", "Conversion rate", "Enquiries and sales from the site", "Bounce rate on key pages"],
    faqs: [
      { q: "How long does a website take?", a: "Landing pages: 1–2 weeks. Business websites: 4–6 weeks. E-commerce: 6–10 weeks." },
      { q: "Can I edit it myself?", a: "Yes. We build on easy CMSs and train your team." }
    ],
    cta: "Get a Website Quote",
    meta: ["Website Design & Development Company in Mumbai", "Fast, mobile-first, SEO-ready websites and Shopify stores built to convert visitors into customers. Get a quote."]
  },
  {
    key: "content-marketing", name: "Content Marketing", short: "Content", icon: "pen", art: "content", home: true,
    tile: "Blogs, videos and copy that sell.", tileCta: "Get Personalised Plan",
    title: "Content that earns attention <em>and converts it</em>",
    intro: "Great content answers your customer's questions before they ask your sales team. We write and produce content that ranks, gets shared and sells.",
    problem: [
      ["Blogs nobody reads", "Articles are published but don't rank or bring enquiries."],
      ["Inconsistent voice", "Website, social and sales decks all sound like different companies."],
      ["Founders with no time", "Your expertise stays in your head instead of on LinkedIn and your site."]
    ],
    included: ["Content strategy", "SEO blog articles", "Website copywriting", "Video scripts and production", "Case studies and whitepapers", "LinkedIn thought-leadership for founders", "Newsletter content"],
    kpis: ["Organic traffic to content", "Time on page and scroll depth", "Shares and saves", "Leads assisted by content"],
    faqs: [
      { q: "Who writes the content?", a: "Our in-house writers, guided by a strategist and reviewed by subject experts from your team before anything goes live." },
      { q: "Will the content be original?", a: "Yes. Every piece is written for your brand and checked for originality before you approve it." }
    ],
    cta: "Get a Content Plan",
    meta: ["Content Marketing & Copywriting Services", "SEO blogs, website copy, video scripts and thought leadership that rank and convert. Get a custom content plan."]
  },
  {
    key: "email-whatsapp-marketing", name: "Email & WhatsApp", long: "Email & WhatsApp Marketing", icon: "whats", art: "email", home: true,
    tile: "Turn one-time buyers into regulars.", tileCta: "Get Personalised Plan",
    title: "Turn one-time buyers into <em>loyal regulars</em>",
    intro: "Getting a new customer costs far more than keeping one. We build automated email and WhatsApp journeys that welcome, nurture, recover and re-engage, on autopilot.",
    problem: [
      ["Leads go cold", "Enquiries that don't buy on day one never hear from you again."],
      ["Abandoned carts", "Shoppers leave at checkout with no reminder or follow-up."],
      ["Blast-to-all messages", "Everyone gets the same broadcast, so unsubscribes climb."]
    ],
    included: ["WhatsApp Business API setup", "Broadcast campaigns", "Abandoned cart and lead nurture flows", "Email newsletter design", "Segmentation and personalisation", "Chatbots", "Performance reports"],
    kpis: ["Open and click rates", "Cart recovery rate", "Repeat purchase rate", "Revenue from automated flows"],
    faqs: [
      { q: "Do we need the WhatsApp Business API?", a: "For automated journeys and broadcasts at scale, yes. We handle the application, verification and template approvals with you." },
      { q: "Will messages be sent without consent?", a: "No. We only message customers who have opted in, and every journey includes an easy way to opt out." }
    ],
    cta: "Get a Retention Plan",
    meta: ["Email & WhatsApp Marketing Services", "Automated email and WhatsApp journeys that nurture leads, recover carts and bring customers back."]
  },
  {
    key: "online-reputation-management", name: "Online Reputation Management", short: "ORM", icon: "star", art: "orm",
    tile: "Make sure people like what they find.", tileCta: "Get a Reputation Check",
    title: "Make sure people like what they find <em>when they Google you</em>",
    intro: "Most customers read reviews before they buy. We help you earn more genuine positive reviews, respond professionally to negative ones and strengthen your brand's search presence.",
    problem: [
      ["Unanswered reviews", "Complaints sit on Google and marketplaces with no reply."],
      ["Too few reviews", "Happy customers never leave feedback, so a few bad ones dominate."],
      ["Mixed search results", "Old news, forums or competitor pages show up for your brand name."]
    ],
    included: ["Review monitoring across Google and marketplaces", "Review generation campaigns (genuine customers only)", "Response management", "Brand mention tracking", "Crisis communication support", "Positive PR and content"],
    kpis: ["Average rating", "Number of new genuine reviews", "Response time to reviews", "Share of positive results for your brand name"],
    faqs: [
      { q: "Can you delete negative reviews?", a: "We can't and won't remove genuine reviews. We help you respond professionally, fix the cause, and report reviews that break the platform's own policies." },
      { q: "Do you write reviews for us?", a: "No. Review campaigns only invite your real customers to share honest feedback." }
    ],
    cta: "Get a Reputation Check",
    meta: ["Online Reputation Management Services", "Monitor, manage and improve your online reviews and brand image across Google and marketplaces."]
  },
  {
    key: "branding", name: "Branding & Creative", short: "Branding", icon: "palette", art: "brand",
    tile: "A brand people remember.", tileCta: "Start My Brand Project",
    title: "A brand people <em>remember and recommend</em>",
    intro: "From logo to tone of voice, we build brand identities that look sharp everywhere and give every campaign a head start.",
    problem: [
      ["Looks like everyone else", "Customers can't tell you apart from the competition."],
      ["Inconsistent visuals", "Every ad, post and brochure uses different colours and fonts."],
      ["Outgrown your identity", "The logo you started with no longer fits the business you are now."]
    ],
    included: ["Brand strategy and positioning", "Logo and visual identity", "Brand guidelines", "Packaging design", "Ad creatives and motion graphics", "Product photography and video"],
    kpis: ["Brand recall and search volume for your name", "Consistency across channels", "Creative performance in ads", "Customer feedback on the new identity"],
    faqs: [
      { q: "How long does a brand identity project take?", a: "Typically 4–8 weeks from discovery workshop to final guidelines, depending on the number of concepts and rounds of feedback." },
      { q: "Do we own the final designs?", a: "Yes. On final payment, you receive the source files and full rights to the approved identity." }
    ],
    cta: "Start My Brand Project",
    meta: ["Branding & Creative Agency – First Advisors Digital", "Brand strategy, logo, identity, packaging and ad creatives that make your brand memorable."]
  }
];

/* ---------- testimonials (PLACEHOLDERS — use real client reviews only) ---------- */
export const TESTIMONIALS: Testimonial[] = [
  { text: "[Specific result, e.g. our enquiries doubled in four months]. The team actually understands our business.", name: "[Client name]", role: "[Designation, Company]", rating: 5 },
  { text: "[Quote about responsiveness or reporting].", name: "[Client name]", role: "[Company]", rating: 5 },
  { text: "[Quote about ROI or creative quality].", name: "[Client name]", role: "[Company]", rating: 4 }
];

/* ---------- why us ---------- */
export const WHY: Feature[] = [
  { t: "Growing brands since [year]", icon: "calendar", d: "Years of hands-on campaigns across industries, so we've seen what works and what burns budget." },
  { t: "Certified experts", icon: "award", d: "Google Ads, Meta Blueprint and HubSpot certified specialists run your account." },
  { t: "Quick and easy onboarding", icon: "bolt", d: "Audit, strategy and first campaigns live in as little as 14 days." },
  { t: "No hidden fees", icon: "rupee", d: "Flat, transparent retainers. Your ad spend goes to the platforms, never marked up." },
  { t: "Dedicated account manager", icon: "user", d: "One point of contact who knows your brand, on call and on WhatsApp." },
  { t: "Trusted by many", icon: "users", d: "[X]+ businesses, from first-time founders to listed companies." },
  { t: "Full-funnel management", icon: "funnel", d: "Awareness, leads, sales and retention, managed as one connected plan." },
  { t: "Live reporting dashboard", icon: "dashboard", d: "See leads, spend and ROI any time, not just at month-end." }
];

/* ---------- platforms (text only: show logos only with partner status / permission) ---------- */
export const PLATFORMS: string[] = ["Google Ads", "Meta (Facebook & Instagram)", "LinkedIn", "YouTube", "Google Analytics 4", "Search Console", "Shopify", "WordPress", "HubSpot", "WhatsApp Business API", "Semrush", "Canva"];

/* ---------- case studies (SAMPLE LAYOUT — replace with real results, with client permission) ---------- */
export const CASE_FILTERS: string[] = ["All", "SEO", "Performance Ads", "Social Media", "Websites", "D2C", "Real Estate", "Healthcare", "Education", "B2B"];
export const CASES: CaseStudy[] = [
  { id: 1, client: "Mumbai skincare D2C brand", art: "social", tags: ["Performance Ads", "Social Media", "D2C"],
    challenge: "High cost per acquisition on Meta and creatives that had stopped performing.",
    did: ["Rebuilt the campaign structure around best-selling products", "Launched UGC-style reels with creators", "Set up Conversions API for cleaner tracking"],
    results: ["[X]x ROAS in [X] months", "–[X]% cost per purchase", "+[X]% repeat orders"] },
  { id: 2, client: "Pune residential real estate developer", art: "ads", tags: ["Performance Ads", "Websites", "Real Estate"],
    challenge: "Plenty of leads from portals, but very few site visits and bookings.",
    did: ["Built project landing pages with instant WhatsApp follow-up", "Moved budget to high-intent Google Search", "Added lead scoring for the sales team"],
    results: ["–[X]% cost per qualified lead", "+[X]% site visits in [X] months", "[X] bookings attributed to campaigns"] },
  { id: 3, client: "Multi-speciality clinic chain", art: "seo", tags: ["SEO", "Healthcare"],
    challenge: "Low visibility in local search and few online appointment requests.",
    did: ["Optimised Google Business Profiles for every location", "Created doctor and treatment pages", "Fixed technical SEO and page speed"],
    results: ["+[X]% organic traffic in 6 months", "+[X]% calls from Google Business Profile", "[X] treatment keywords on page one"] },
  { id: 4, client: "Test-prep institute", art: "content", tags: ["SEO", "Social Media", "Education"],
    challenge: "Admissions depended on seasonal ads with expensive leads.",
    did: ["Published exam-guide content around search demand", "Ran YouTube shorts with faculty", "Nurtured enquiries over WhatsApp"],
    results: ["+[X]% organic enquiries", "–[X]% cost per admission", "[X]k new YouTube subscribers"] },
  { id: 5, client: "Industrial B2B manufacturer", art: "web", tags: ["Websites", "B2B"],
    challenge: "An outdated website that didn't generate RFQs from overseas buyers.",
    did: ["Redesigned the site with product finders and RFQ forms", "Set up LinkedIn lead-gen campaigns", "Integrated enquiries with the CRM"],
    results: ["+[X]% RFQs in [X] months", "[X]x faster page load", "[X] new export markets reached"] },
  { id: 6, client: "Home-décor e-commerce store", art: "email", tags: ["Performance Ads", "D2C"],
    challenge: "Strong traffic but low conversion and few repeat buyers.",
    did: ["Added abandoned-cart email and WhatsApp flows", "Ran Shopping and Performance Max campaigns", "Segmented customers for win-back offers"],
    results: ["+[X]% recovered carts", "+[X]% revenue from automated flows", "[X]x ROAS on Shopping"] }
];

/* ---------- about ---------- */
export const VALUES: Feature[] = [
  { t: "Results over vanity", icon: "target", d: "We measure what moves your business, not what looks good in a slide." },
  { t: "Radical transparency", icon: "eye", d: "Clear pricing, shared dashboards, honest advice, even when it's \"don't spend on this.\"" },
  { t: "Personal, always", icon: "user", d: "A dedicated manager who knows your business, not a ticket number." },
  { t: "Always learning", icon: "sparkle", d: "Algorithms change weekly. So do we." }
];
export const LEADERS: Leader[] = [
  { name: "[Founder name]", role: "Founder & CEO", bio: "[2–3 line bio: experience, brands worked with, specialisation]", ini: "FN" },
  { name: "[Name]", role: "Head of Performance", bio: "[bio]", ini: "HP" },
  { name: "[Name]", role: "Creative Director", bio: "[bio]", ini: "CD" }
];
export const MILESTONES: Milestone[] = [
  { y: "[Year]", t: "Founded" },
  { y: "[Year]", t: "First 50 clients" },
  { y: "[Year]", t: "Google Partner status" },
  { y: "[Year]", t: "Opened [city] office" },
  { y: "2026", t: "[X]+ brands served" }
];

/* ---------- partners ---------- */
export const PARTNER_FOR: Feature[] = [
  { t: "Freelancers", icon: "user" }, { t: "Web developers and designers", icon: "code" }, { t: "Business consultants and CAs", icon: "briefcase" },
  { t: "Small agencies that need a delivery team", icon: "users" }, { t: "Influencers and community builders", icon: "megaphone" }
];
export const PARTNER_PLANS: PartnerPlan[] = [
  { name: "Referral Partner", how: "Introduce a client; we handle everything.", earn: "[10–15]% recurring commission for [12] months", icon: "handshake" },
  { name: "White-Label Partner", how: "Sell under your brand; we deliver behind the scenes.", earn: "Set your own margin on our partner pricing", icon: "layers", popular: true },
  { name: "Strategic Partner", how: "Co-sell and co-deliver larger projects.", earn: "Custom revenue share", icon: "target" }
];
export const PARTNER_WHY: Feature[] = [
  { t: "Recurring monthly payouts", d: "Tracked in a partner dashboard.", icon: "rupee" },
  { t: "Ready-made sales material", d: "Sales decks, proposals and case studies.", icon: "doc" },
  { t: "Dedicated partner manager", d: "One person who helps you close and deliver.", icon: "user" },
  { t: "Free training", d: "On SEO, ads and social media.", icon: "cap" },
  { t: "Complete confidentiality", d: "For your white-label clients.", icon: "lock" }
];

/* ---------- careers ---------- */
export const PERKS: Feature[] = [
  { t: "Real client ownership from day one", icon: "flag" }, { t: "Certification and training budget", icon: "cap" }, { t: "Flexible / hybrid work", icon: "home" },
  { t: "Performance bonuses", icon: "award" }, { t: "A team that celebrates wins together", icon: "smile" }
];
export const ROLES: Role[] = [
  { t: "Performance Marketing Executive", team: "Performance", type: "Full-time", icon: "target" },
  { t: "SEO Specialist", team: "SEO", type: "Full-time", icon: "search" },
  { t: "Social Media Manager", team: "Social", type: "Full-time", icon: "thumbs" },
  { t: "Graphic Designer / Video Editor", team: "Creative", type: "Full-time", icon: "palette" },
  { t: "Content Writer", team: "Content", type: "Full-time", icon: "pen" },
  { t: "Account Manager", team: "Client Servicing", type: "Full-time", icon: "briefcase" },
  { t: "Web Developer (WordPress/Shopify)", team: "Tech", type: "Full-time", icon: "code" },
  { t: "Interns (all departments)", team: "All teams", type: "Internship", icon: "sparkle" }
];

/* ---------- blog ---------- */
export const BLOG_CATS: string[] = ["SEO", "Performance Marketing", "Social Media", "Content", "Websites", "AI in Marketing", "Case Studies", "Agency News"];
export const POSTS: Post[] = [
  { id: 1, cat: "Performance Marketing", art: "audit", date: "2026-11-10", read: 7, title: "How much does digital marketing cost in India? A 2026 pricing guide",
    excerpt: "What really drives the price of SEO, social media, ads and websites, and how to set a budget that fits your stage of growth.",
    body: [
      ["It depends, but not randomly", "Agency pricing in India varies widely because businesses buy very different things under the same label. A local clinic that needs Google Business Profile optimisation and a few posts a month is not buying the same service as a D2C brand spending lakhs on Meta every week. The useful question isn't \"what does it cost?\" but \"what am I paying for?\""],
      ["The four things that move the price", "Scope (how many channels and deliverables), seniority (who actually works on your account), speed (how quickly you want results, which affects content volume and ad testing), and reporting depth (a monthly PDF versus a live dashboard and weekly calls). Ask any agency to break their quote down along these lines."],
      ["Management fee vs ad spend", "For paid ads, keep two numbers separate: the money that goes to Google or Meta, and the agency's fee for managing it. You should pay platforms directly from your own accounts. Be careful with quotes that bundle the two or take a hidden margin on spend."],
      ["How to set a starting budget", "Work backwards from a goal. If you need 100 qualified leads a month and your realistic cost per lead is known from past data or a test campaign, your media budget follows. Add a management fee and creative costs, then start with a 90-day test before committing long-term. [Add your own package price ranges here.]"],
      ["Questions to ask before you sign", "What exactly is included each month? Who owns the accounts and creatives? What is the notice period? How will success be measured, and how often will we review it? A good agency answers all four in writing."]
    ] },
  { id: 2, cat: "SEO", art: "seo", date: "2026-11-03", read: 6, title: "SEO vs Google Ads: which is right for your business?",
    excerpt: "One rents attention, the other builds an asset. Here's how to choose, and why most growing businesses need both.",
    body: [
      ["The short answer", "Google Ads buys you visibility today; SEO earns you visibility that compounds over months. Ads stop the moment you stop paying. SEO keeps working, but takes time to build."],
      ["Choose Google Ads first when", "You need leads this month, you're launching a new product or location, you want to test which keywords and offers convert before investing in content, or your market has a short buying season."],
      ["Choose SEO first when", "Your customers research before buying, you can wait 3–6 months for momentum, cost per click in your category is high, or you want to lower your dependence on paid media over time."],
      ["Why the best answer is usually both", "Ads data shows which keywords actually convert, so SEO effort goes where it pays. As organic rankings grow, you can shift ad budget to new keywords or remarketing instead of paying for clicks you'd get anyway."],
      ["A simple starting split", "Many businesses start ads-heavy and rebalance every quarter as organic traffic grows. Review cost per lead from each channel side by side, not in separate reports."]
    ] },
  { id: 3, cat: "AI in Marketing", art: "content", date: "2026-10-27", read: 6, title: "How to rank in Google's AI Overviews and ChatGPT answers",
    excerpt: "AI search summarises the web before people click. Here's how to make sure your brand is one of the sources it trusts.",
    body: [
      ["What's changed", "Searchers increasingly get a summarised answer from Google AI Overviews or a chat assistant before they see a list of links. Being cited in that answer is the new page one."],
      ["Answer the question directly", "Structure pages so the core answer appears early and clearly, followed by detail. Use plain headings that match how people ask questions, and keep facts specific and current."],
      ["Show real expertise", "Named authors, first-hand experience, original data and clear sourcing all signal that your content is trustworthy enough to quote."],
      ["Make your brand easy to understand", "Consistent business information across your website, Google Business Profile and directories, plus structured data, helps AI systems connect your brand to the topics you serve."],
      ["Measure what you can", "Track branded search, referral traffic from AI tools and the questions where your brand is mentioned. The field is moving quickly, so review your approach every quarter."]
    ] },
  { id: 4, cat: "Social Media", art: "social", date: "2026-10-20", read: 5, title: "10 Instagram Reels ideas for small businesses",
    excerpt: "No studio, no problem. Ten reel formats you can shoot on a phone this week, and what each one is good for.",
    body: [
      ["Behind the scenes", "Show how your product is made or how your team prepares for the day. It builds trust because it's real."],
      ["Before and after", "Perfect for salons, interiors, cleaning, fitness and anything with a visible transformation."],
      ["Answer one FAQ per reel", "Take the questions your sales team hears every day and answer each in under 30 seconds."],
      ["Myth vs fact", "Correct a common misconception in your industry. These are highly shareable."],
      ["Day in the life, customer stories and quick tips", "Follow a team member, feature a happy customer (with permission), or share one practical tip. Rotate formats so your feed doesn't feel repetitive."],
      ["Trends, unboxing, comparisons, launches and offers", "Use a trending audio with your own twist, unbox new stock, compare two options, tease a launch, or announce a limited offer with a clear call to action. Track which formats bring profile visits and enquiries, not just views."]
    ] },
  { id: 5, cat: "Performance Marketing", art: "ads", date: "2026-10-13", read: 6, title: "Meta ads not converting? 7 fixes to try today",
    excerpt: "Before you blame the algorithm, check these seven common leaks in tracking, targeting, creative and landing pages.",
    body: [
      ["1. Check your tracking", "Confirm the pixel and Conversions API are firing the right events once, with correct values. Bad data trains the algorithm on the wrong signals."],
      ["2. Optimise for the right event", "If you optimise for link clicks, Meta finds people who click, not people who buy or enquire."],
      ["3. Refresh tired creatives", "Rising frequency and falling click-through rate are signs your audience has seen the ad too often."],
      ["4. Simplify the account", "Too many small ad sets split the budget and slow learning. Consolidate where you can."],
      ["5. Match the landing page to the ad", "The offer, image and message should continue seamlessly after the click."],
      ["6. Fix mobile speed and forms", "Most traffic is on phones. Shorten forms and remove anything that slows the page."],
      ["7. Follow up fast", "For lead campaigns, reply within minutes on WhatsApp or by phone. Speed often matters more than the ad itself."]
    ] },
  { id: 6, cat: "Agency News", art: "audit", date: "2026-10-06", read: 7, title: "How to choose a digital marketing agency: 12 questions to ask",
    excerpt: "Use these questions in your next agency meeting to separate partners who drive growth from those who just send reports.",
    body: [
      ["About results", "1. What results have you achieved for businesses like ours, and can we speak to that client? 2. Which metrics will you report on, and how often? 3. What will you do if results fall short in the first 90 days?"],
      ["About the team", "4. Who will actually work on our account day to day? 5. Is the work done in-house or outsourced? 6. Which certifications does the team hold?"],
      ["About money and ownership", "7. What exactly is included in the fee? 8. Do you mark up ad spend? 9. Who owns the ad accounts, website and creatives? 10. What is the notice period?"],
      ["About how you work", "11. How do approvals work for content and ads? 12. How do we reach you when something urgent comes up?"],
      ["Red flags", "Guaranteed #1 rankings, refusal to share account access, long lock-in contracts with no exit, and reports full of impressions but no leads or sales."]
    ] },
  { id: 7, cat: "SEO", art: "seo", date: "2026-09-29", read: 5, title: "Local SEO checklist for Mumbai businesses",
    excerpt: "A practical checklist to show up in the map pack and \"near me\" searches across Mumbai's neighbourhoods.",
    body: [
      ["Google Business Profile", "Claim and verify your profile, choose the most accurate primary category, add services, hours, photos and a clear description. Post updates regularly."],
      ["Consistent NAP", "Your business name, address and phone number should match exactly on your website, profile and directories."],
      ["Location pages", "If you serve several areas such as Andheri, Thane or Navi Mumbai, create genuinely useful pages for each, not copies with the area name swapped."],
      ["Reviews", "Ask every happy customer for a review and reply to all of them, good and bad, professionally."],
      ["Local links and mentions", "Get listed with local associations, chambers of commerce, event sponsorships and local news coverage."],
      ["Track it", "Monitor calls, direction requests and website clicks from your profile every month."]
    ] },
  { id: 8, cat: "Content", art: "email", date: "2026-09-22", read: 6, title: "WhatsApp marketing: how to get started with the Business API",
    excerpt: "What the WhatsApp Business API is, when you need it, and how to launch your first automated journey the right way.",
    body: [
      ["App vs API", "The WhatsApp Business app works for a small team replying manually from one phone. The Business API is for automation, multiple agents, chatbots, CRM integration and broadcasts to opted-in customers."],
      ["What you need", "A verified Meta business account, a phone number not already used on WhatsApp, a display name that matches your brand, and a provider to connect the API."],
      ["Consent first", "Only message customers who have opted in, and make opting out easy. It protects your number's quality rating and your brand."],
      ["Templates", "Messages that start a conversation use pre-approved templates. Write them clearly, with a specific purpose like order updates or appointment reminders."],
      ["Your first three journeys", "A welcome message for new leads, an abandoned-cart or follow-up reminder, and a post-purchase message asking for feedback. Measure replies and conversions before adding more."]
    ] },
  { id: 9, cat: "Websites", art: "web", date: "2026-09-15", read: 6, title: "Website redesign checklist: don't lose your rankings",
    excerpt: "A redesign can wipe out years of SEO in a weekend. Use this checklist before, during and after launch.",
    body: [
      ["Before you start", "Crawl the current site and export every URL, title, meta description and ranking page. Note your top pages by traffic and conversions in Google Analytics."],
      ["Plan redirects", "Map every old URL to its closest new URL with 301 redirects. Don't send everything to the home page."],
      ["Keep what works", "Preserve the content, headings and internal links on pages that rank well, even if the design changes."],
      ["Test on staging", "Check speed, mobile layout, forms, tracking codes and structured data before going live. Block staging from search engines."],
      ["After launch", "Submit the new sitemap in Search Console, monitor crawl errors and 404s daily for the first two weeks, and compare rankings and traffic against your baseline."]
    ] },
  { id: 10, cat: "Case Studies", art: "ads", date: "2026-09-08", read: 7, title: "Real estate lead generation: what actually works on Google & Meta",
    excerpt: "Why portal leads disappoint, and how developers and brokers can get more site visits from their own campaigns.",
    body: [
      ["Start with intent", "Google Search captures people actively looking for a project type in a location. Meta builds awareness and reaches people who match your buyer profile but aren't searching yet. Use both, for different jobs."],
      ["Project landing pages", "Send ads to a dedicated page with pricing range, configurations, location advantages, RERA details and a short form, not to your home page."],
      ["Qualify early", "Ask for budget and timeline in the form or follow-up so your sales team focuses on serious buyers."],
      ["Speed to lead", "Call or WhatsApp within five minutes. Interest drops quickly, and buyers often enquire with several projects at once."],
      ["Measure site visits, not just leads", "Track each lead through to site visit and booking in your CRM, and optimise campaigns toward the sources that produce visits."]
    ] }
];

/* ---------- navigation ---------- */
export const svcUrl = (s: Service | string): string => `/services/${typeof s === "string" ? s : s.key}`;
export const getService = (k: string | null | undefined): Service | undefined => SERVICES.find((s) => s.key === k);

/* ---------- formatting helpers from core.js ---------- */
export const escapeHtml = (v: unknown): string => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
export const formatDate = (d: string | Date): string => new Date(typeof d === "string" ? d + "T00:00:00" : d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const isPh = (v: string | undefined | null): boolean => !v || /\[/.test(v);
export const ph = (txt: string): string => escapeHtml(txt).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
export const mail = (v: string): string => isPh(v) ? '<span class="ph">' + escapeHtml(v) + "</span>" : '<a href="mailto:' + v + '">' + v + "</a>";
export const waUrl = (text?: string): string => isPh(CONFIG.whatsapp) ? "/contact" : "https://wa.me/" + CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
