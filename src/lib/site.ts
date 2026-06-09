/** Shared site data: brand assets, services, clients, results, nav. */

const CMS  = 'https://cms.ridgemarketing.com/wp-content/uploads';
const LIVE = 'https://ridgemarketing.com/wp-content/uploads';

export const site = {
  name:    'Ridge Marketing',
  legal:   'Ridge Marketing & Design, LLC',
  phone:   '908-340-4480',
  address: '91 S. Maple Ave, Basking Ridge, NJ 07920',
  social: {
    linkedin:  'https://www.linkedin.com/company/ridge-marketing',
    instagram: 'https://www.instagram.com/ridgemarketing',
    facebook:  'https://www.facebook.com/ridgemarketing',
    vimeo:     'https://vimeo.com/ridgemarketing',
  },
};

export const assets = {
  logo:          `${LIVE}/2022/07/Ridge-Logo-Lockup.svg`,
  logoRev:       `${LIVE}/2022/07/Ridge-Logo-Lockup-REV.svg`,
  heroVideo:     `${CMS}/2026/05/Ridge-Home-Hero-2026_V3.mp4`,
  heroPoster:    `${CMS}/2026/02/Hero-Background-1024px@2x.png`,
  aiAudit:       `${CMS}/2026/06/AI-Audit-2x.webp`,
  auditTool1:    `${CMS}/2026/06/Ridge-AI-Audit-Tool-1-2x.webp`,
  auditTool2:    `${CMS}/2026/06/Ridge-AI-Audit-Tool-2-2x.webp`,
  auditTool3:    `${CMS}/2026/06/Ridge-AI-Audit-Tool-3-2x.webp`,
  seoTeam:       `${CMS}/2026/06/Andrea-Eric-SEO-2x.webp`,
  splitPath:     `${CMS}/2026/06/Split-Path-Sign-2x.webp`,
  venn:          `${CMS}/2026/02/Venn-Graphic-2.svg`,
  barn:          `${CMS}/2026/04/Hero-Barn-Exterior-Desktop-parallax.jpg`,
};

export const services = [
  {
    title: 'AI Visibility & SEO/AEO',
    slug:  'ai-seo',
    icon:  `${LIVE}/2022/06/SEO-Icon.svg`,
    blurb: 'Get found — and recommended — by Google, ChatGPT, Perplexity and every engine your buyers ask. Technical SEO, answer-engine optimization and content engineered for citations.',
    featured: true,
  },
  {
    title: 'Website Design & Development',
    slug:  'web-design',
    icon:  `${LIVE}/2022/06/Web-Design-Icon.svg`,
    blurb: 'Fast, beautiful, conversion-engineered websites that turn prospects into pipeline — built to be readable by humans and machines alike.',
  },
  {
    title: 'Digital Marketing Strategy',
    slug:  'strategy',
    icon:  `${LIVE}/2022/06/Digital-Marketing-Icon.svg`,
    blurb: 'A clear, prioritized roadmap that connects brand, channels and budget to the metrics your leadership actually cares about.',
  },
  {
    title: 'Brand Identity',
    slug:  'branding',
    icon:  `${LIVE}/2022/06/Brand-Identity-Icon.svg`,
    blurb: 'Differentiated, well-documented identity systems that make your brand memorable in-market and unmistakable to AI.',
  },
  {
    title: 'Content Marketing',
    slug:  'content',
    icon:  `${LIVE}/2022/06/Content-Marketing-Icon.svg`,
    blurb: 'Whitepapers, infographics and full-funnel content mapped to the buyer journey — the raw material of AI answers.',
  },
  {
    title: 'B2B Demand Generation',
    slug:  'b2b',
    icon:  `${LIVE}/2022/06/B2B-Icon.svg`,
    blurb: 'Lead generation built for long, complex sales cycles. We fill pipelines, not just dashboards.',
  },
  {
    title: 'Digital Advertising (SEM/PPC)',
    slug:  'advertising',
    icon:  `${LIVE}/2023/02/SEM-Icon.svg`,
    blurb: 'Paid search and social programs managed for cost-per-opportunity, not vanity clicks.',
  },
  {
    title: 'Video Production',
    slug:  'video',
    icon:  `${LIVE}/2022/06/Video-Production-Icon.svg`,
    blurb: 'Commercials, product demos, testimonials and animation — produced in-house at the Barn.',
  },
  {
    title: 'Social Media',
    slug:  'social',
    icon:  `${LIVE}/2022/12/Social-Media-Icon.svg`,
    blurb: 'Always-on social programs and influencer outreach that keep your brand in the conversation.',
  },
];

export const clients = [
  { name: 'Hanwha Vision',                 logo: `${CMS}/2026/02/Logo-Hanwha-GRAY.png` },
  { name: 'Dun & Bradstreet',              logo: `${CMS}/2026/02/Logo-DNB-GRAY.png` },
  { name: 'Brother',                       logo: `${CMS}/2026/02/Logo-Brother-GRAY.png` },
  { name: 'Kyocera',                       logo: `${CMS}/2026/02/Logo-Kyocera-GRAY.png` },
  { name: 'Amphenol Broadband Solutions',  logo: `${CMS}/2026/02/Logo-Amphenol-GRAY.png` },
  { name: 'Tingley',                       logo: `${CMS}/2026/02/Logo-Tingley-GRAY.png` },
  { name: 'R&T Deposit Solutions',         logo: `${CMS}/2026/02/Logo-RNT-GRAY.png` },
  { name: 'BullWall',                      logo: `${CMS}/2026/02/Logo-Bullwall-GRAY.png` },
  { name: 'Brinqa',                        logo: `${CMS}/2026/02/Logo-Brinqua-GRAY.png` },
  { name: 'Ansell',                        logo: `${CMS}/2026/02/Logo-Ansell-GRAY.png` },
  { name: 'Fairleigh Dickinson University', logo: `${CMS}/2026/02/Logo-FDU-GRAY.png` },
  { name: 'AllShifts',                     logo: `${CMS}/2026/02/Logo-Allshifts-GRAY.png` },
];

export const results = [
  { value: '600%', label: 'Increase in Web Traffic',  client: 'Carbon Innovation Company' },
  { value: '184%', label: 'Growth in Online Orders',  client: 'Safety Boot & Apparel Brand' },
  { value: '3X',   label: 'Business Growth',          client: 'Healthcare Staffing Agency' },
  { value: '35%',  label: 'MQL Cost Reduction',       client: 'SaaS Provider' },
];

export const testimonial = {
  quote:  'The Ridge team is a true partner, bringing exceptional creativity, responsiveness and a deep understanding of our business that shines through in the quality of their work. We’ve come to trust them implicitly.',
  name:   'Marie Chinnici-Everitt',
  title:  'Strategic Advisor, Marketing',
  org:    'R&T Deposit Solutions',
};

export const work = [
  {
    client:   'Hanwha Vision',
    category: 'B2B Lead Gen · Video',
    blurb:    'Brand awareness and lead-gen campaigns for a global video surveillance manufacturer.',
    image:    `${CMS}/2024/05/Hanwha-Card-OW.jpg`,
    stat:     null,
    wide:     true,
  },
  {
    client:   'Tingley',
    category: 'Ecommerce · Brand',
    blurb:    'A bold digital storefront for a 125-year-old safety footwear and apparel brand.',
    image:    `${CMS}/2022/07/Tingley-Card-2.png`,
    stat:     '184% growth in online orders',
    wide:     false,
  },
  {
    client:   'R&T Deposit Solutions',
    category: 'Fintech · Brand & Web',
    blurb:    'A modernized brand and website for the nation’s leader in deposit solutions.',
    image:    `${CMS}/2023/08/RT-Card-1.png`,
    stat:     null,
    wide:     false,
  },
  {
    client:   'AllShifts',
    category: 'Healthcare · Web & Paid',
    blurb:    'A new website plus Facebook, LinkedIn and Google campaigns for healthcare staffing.',
    image:    `${CMS}/2022/07/AllShifts-Card-1-1.png`,
    stat:     '2X users · 3X growth',
    wide:     false,
  },
  {
    client:   'BullWall',
    category: 'Cybersecurity · Demand Gen',
    blurb:    'Positioning and pipeline for ransomware containment technology.',
    image:    `${CMS}/2023/06/Bullwall-Card-1.png`,
    stat:     null,
    wide:     false,
  },
  {
    client:   'Brother',
    category: 'Global Brand · Campaign',
    blurb:    'Campaign creative and content for a global office-technology leader.',
    image:    `${CMS}/2022/08/Brother-Card-full.png`,
    stat:     null,
    wide:     true,
  },
];

export const platforms = [
  { name: 'Google Partner',    logo: `${CMS}/2025/12/Logo-Experience-Google-partner.svg` },
  { name: 'HubSpot',           logo: `${CMS}/2025/12/Logo-Experience-Hubspot.svg` },
  { name: 'Salesforce',        logo: `${CMS}/2025/12/Logo-Experience-Salesforce.svg` },
  { name: 'Semrush',           logo: `${CMS}/2025/12/Logo-Experience-Semrush.svg` },
  { name: 'Shopify',           logo: `${CMS}/2025/12/Logo-Experience-Shopify.svg` },
  { name: 'WordPress',         logo: `${CMS}/2025/12/Logo-Experience-Wordpress.svg` },
  { name: 'Mailchimp',         logo: `${CMS}/2025/12/Logo-Experience-Mailchimp.svg` },
  { name: 'StackAdapt',        logo: `${CMS}/2025/12/Logo-Experience-StackAdapt.svg` },
  { name: 'Clutch Top B2B',    logo: `${CMS}/2025/12/Logo-Experience-Clutch.svg` },
];

export const aiEngines = [
  { name: 'Google',     logo: `${CMS}/2026/02/Logo-Experience-Google.jpg` },
  { name: 'ChatGPT',    logo: `${CMS}/2026/02/Logo-Experience-Chat-GPT.jpg` },
  { name: 'Gemini',     logo: `${CMS}/2026/02/Logo-Experience-Gemini.jpg` },
  { name: 'Perplexity', logo: `${CMS}/2026/02/Logo-Experience-Perplexity.jpg` },
  { name: 'Claude',     logo: `${CMS}/2026/02/Logo-Experience-Claude.jpg` },
  { name: 'Bing',       logo: `${CMS}/2026/02/Logo-Experience-Bing.jpg` },
];

export const nav = [
  { label: 'Work',      href: '/#work' },
  { label: 'Services',  href: '/#services' },
  { label: 'AI Search', href: '/ai-search-audit/' },
  { label: 'Results',   href: '/#results' },
  { label: 'Agency',    href: '/#agency' },
  { label: 'Insights',  href: '/#insights' },
];
