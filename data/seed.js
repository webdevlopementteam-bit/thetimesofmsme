export const INITIAL_SETTINGS = {
  siteName: "The Times of MSME",
  tagline: "MSME News, Trends & Insights",
  logoUrl:
    "https://www.thetimesofmsme.com/wp-content/uploads/2024/12/THE-TIMES-OF-MSME-LOGO.png",
  magazinePromoTitle: "The Times of MSME Magazine PRO",
  magazinePromoImage:
    "https://www.thetimesofmsme.com/wp-content/uploads/2024/12/1.jpg",
  accentColor: "#ec3535",
  aboutText:
    "The Times of MSME is one of the fastest-growing platforms dedicated to empowering the business community.",
  copyrightText: "Copyright © 2026 THE TIMES OF MSME. All Rights Reserved",
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    youtube: "https://youtube.com",
  },
  sections: {
    showTopTicker: true,
    showHeroGrid: true,
    showSocialBanner: true,
    showBreaking: true,
    showPolitics: true,
    showCelebrity: true,
    showFoodTravel: true,
    showExclusive: true,
    showRecentAndMarketing: true,
  },
};

export const INITIAL_CATEGORIES = [
  {
    id: "cat-business",
    name: "Business",
    slug: "business",
    description:
      "Core updates covering MSMEs, government notifications, startup guidelines, trade deals, and industry awards.",
    showInNav: true,
    order: 1,
    subcategories: [
      { name: "Business Award Shows", slug: "business-award-shows" },
      { name: "Business Events & Conferences", slug: "business-events-conferences" },
      { name: "Govt. Business News", slug: "govt-business-news" },
    ],
  },
  {
    id: "cat-music",
    name: "Music",
    slug: "music",
    description:
      "Music industry developments, streaming trends, live events, and composer features.",
    showInNav: true,
    order: 2,
    subcategories: [],
  },
  {
    id: "cat-celebrity",
    name: "Celebrity",
    slug: "celebrity",
    description:
      "Celebrity news, box office reports, cultural icons, and lifestyle stories.",
    showInNav: true,
    order: 3,
    subcategories: [],
  },
  {
    id: "cat-politics",
    name: "Politics",
    slug: "politics",
    description:
      "National policy, diplomatic ties, trade agreements, and governance updates.",
    showInNav: true,
    order: 4,
    subcategories: [],
  },
  {
    id: "cat-finance",
    name: "Finance",
    slug: "finance",
    description:
      "Indian equities, banking, asset managers, bullion, crypto, and Union Budget coverage.",
    showInNav: true,
    order: 5,
    subcategories: [],
  },
  {
    id: "cat-travel",
    name: "Travel",
    slug: "travel",
    description:
      "Global travel guides, destinations, trade fairs, and cultural experiences.",
    showInNav: true,
    order: 6,
    subcategories: [],
  },
  {
    id: "cat-food",
    name: "Food",
    slug: "food",
    description:
      "Food & beverage expos, FMCG franchises, commodity trends, and culinary culture.",
    showInNav: true,
    order: 7,
    subcategories: [],
  },
  {
    id: "cat-marketing",
    name: "Marketing",
    slug: "marketing",
    description:
      "AI marketing, digital branding, social media playbooks, and enterprise growth.",
    showInNav: true,
    order: 8,
    subcategories: [],
  },
  {
    id: "cat-tech",
    name: "Tech",
    slug: "tech",
    description:
      "Gadget reviews, digital portals, consumer hardware, and enterprise technology.",
    showInNav: true,
    order: 9,
    subcategories: [],
  },
];

function makeBody(title, lead, bullets = []) {
  const listHtml = bullets.length
    ? `<ul>${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
    : "";
  return `<p><strong>${lead}</strong></p>
<p>${title} has drawn strong attention from entrepreneurs, policymakers, and industry stakeholders across India’s growing MSME ecosystem. As small and medium enterprises accelerate digital adoption and expand into domestic and export markets, timely clarity on policy, capital access, and market demand remains critical.</p>
<h3>Key Takeaways for Businesses &amp; Readers</h3>
${listHtml || "<ul><li>Strengthens operational resilience and market visibility across emerging sectors.</li><li>Creates new partnership avenues for MSMEs, startups, and regional distributors.</li><li>Highlights ongoing shifts in regulatory compliance, consumer demand, and technology adoption.</li></ul>"}
<p>Industry observers note that proactive planning and adherence to updated benchmarks will help businesses unlock sustainable growth over the coming quarters. The Times of MSME will continue tracking verified updates, expert reactions, and implementation milestones as they unfold.</p>`;
}

export const INITIAL_ARTICLES = [
  {
    id: "art-1",
    slug: "dpiit-issues-revised-guidelines-for-startup-recognition-in-india-the-times-of-msme",
    title: "DPIIT Issues Revised Guidelines for Startup Recognition in India – The Times Of MSME",
    category: "business",
    subcategory: "govt-business-news",
    author: "Editorial Desk",
    publishedAt: "2026-12-07T10:29:32.000Z",
    displayDate: "December 7, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/12/Startup-Recognition-Guidelines-Update-696x392.png",
    excerpt:
      "New Delhi: The Department for Promotion of Industry and Internal Trade (DPIIT) has issued updated eligibility and documentation norms for startup recognition across India.",
    content: makeBody(
      "DPIIT Issues Revised Guidelines for Startup Recognition in India",
      "New Delhi: The Department for Promotion of Industry and Internal Trade (DPIIT) has rolled out revised guidelines aimed at streamlining startup recognition and strengthening compliance.",
      [
        "Clarifies turnover thresholds, innovation criteria, and entity age definitions for aspiring startups.",
        "Simplifies single-window verification through the Startup India portal for faster approvals.",
        "Aligns tax-exemption eligibility and IPR support benefits for early-stage MSME innovators.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: true,
    isPopular: true,
    isExclusive: false,
    isEditorsPick: true,
    views: 4820,
  },
  {
    id: "art-2",
    slug: "the-ai-marketing-revolution-redefining-the-future-of-branding-advertising-business-growth",
    title: "The AI Marketing Revolution: Redefining the Future of Branding, Advertising & Business Growth",
    category: "marketing",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-12-07T11:13:47.000Z",
    displayDate: "December 7, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/12/Gemini_Generated_Image_8mbfvp8mbfvp8mbf-1-696x344.jpg",
    excerpt:
      "How artificial intelligence is empowering Indian MSMEs and D2C brands to personalize customer journeys, lower acquisition costs, and scale creative campaigns.",
    content: makeBody(
      "The AI Marketing Revolution: Redefining the Future of Branding",
      "Artificial intelligence has moved from experimental pilots to the core of modern marketing stacks for startups and mid-sized enterprises.",
      [
        "Automated audience segmentation and predictive campaign attribution cut wasted ad spend.",
        "Generative creative workflows enable lean MSME teams to launch multilingual campaigns rapidly.",
        "First-party customer data remains the decisive moat as privacy standards tighten.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: true,
    isExclusive: false,
    isEditorsPick: true,
    views: 4190,
  },
  {
    id: "art-3",
    slug: "government-of-indias-samadhan-portal-a-digital-platform-to-address-employment-related-grievances",
    title: "Government Of India’s SAMADHAN Portal: A Digital Platform to Address Employment-Related Grievances",
    category: "business",
    subcategory: "govt-business-news",
    author: "Editorial Desk",
    publishedAt: "2026-11-16T10:12:48.000Z",
    displayDate: "November 16, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-10-at-12.54.57-PM-696x870.jpeg",
    excerpt:
      "The Ministry of Labour and Employment’s SAMADHAN portal enables transparent digital dispute filing, conciliation tracking, and faster resolution for workers and employers.",
    content: makeBody(
      "Government Of India’s SAMADHAN Portal",
      "Software Application for Monitoring and Disposal, Handling of Industrial Disputes (SAMADHAN) brings industrial dispute resolution online.",
      [
        "Allows employees, unions, and employers to file and track industrial claims digitally.",
        "Reduces paperwork bottlenecks across Regional Labour Commissioners and Conciliation Officers.",
        "Promotes timely compliance and transparent record-keeping for MSME employers.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: true,
    isPopular: true,
    isExclusive: false,
    isEditorsPick: false,
    views: 3120,
  },
  {
    id: "art-4",
    slug: "bfitkart-com-powering-smarter-workouts-with-professional-fitness-equipment-for-every-training-goal",
    title: "BFITKART.COM: Powering Smarter Workouts with Professional Fitness Equipment for Every Training Goal",
    category: "business",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-11-16T10:03:17.000Z",
    displayDate: "November 16, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/11/1793356201885-696x392.png",
    excerpt:
      "BFITKART.COM is transforming home gyms and commercial wellness studios across India with durable, precision-engineered fitness gear.",
    content: makeBody(
      "BFITKART.COM: Powering Smarter Workouts",
      "India’s wellness and fitness equipment sector is experiencing rapid demand from both commercial gym operators and home fitness enthusiasts.",
      [
        "Commercial-grade strength, cardio, and functional training systems tailored for Indian gyms.",
        "Pan-India logistics and installation support for studio founders and fitness entrepreneurs.",
        "Competitive direct-to-buyer pricing backed by warranty and after-sales service.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2150,
  },
  {
    id: "art-5",
    slug: "iitf-2026-goes-digital-download-the-official-app-for-a-seamless-trade-fair-experience",
    title: "IITF 2026 Goes Digital: Download the Official App for a Seamless Trade Fair Experience",
    category: "business",
    subcategory: "business-events-conferences",
    author: "Editorial Desk",
    publishedAt: "2026-11-16T09:54:14.000Z",
    displayDate: "November 16, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-16-at-2.22.46-PM-696x871.jpeg",
    excerpt:
      "Visitors and MSME exhibitors at the India International Trade Fair 2026 can now navigate halls, book tickets, and explore state pavilions via the official mobile app.",
    content: makeBody(
      "IITF 2026 Goes Digital",
      "India Trade Promotion Organisation (ITPO) has introduced enhanced digital navigation and ticketing tools for the India International Trade Fair 2026 at Bharat Mandapam.",
      [
        "Interactive hall maps covering MSME, state, and international pavilions.",
        "Real-time event schedules for business conferences and buyer-seller meets.",
        "Digital exhibitor directory helping buyers connect directly with manufacturers.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: true,
    views: 2890,
  },
  {
    id: "art-6",
    slug: "national-pension-scheme-for-traders-government-offers-assured-monthly-pension-of-up-to-3000",
    title: "National Pension Scheme for Traders: Government Offers Assured Monthly Pension of Up to ₹3,000",
    category: "business",
    subcategory: "govt-business-news",
    author: "Editorial Desk",
    publishedAt: "2026-11-16T09:50:56.000Z",
    displayDate: "November 16, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-16-at-2.21.42-PM-696x870.jpeg",
    excerpt:
      "New Delhi: Under the Pradhan Mantri Laghu Vyapari Maan-dhan Yojana, retail traders and shopkeepers receive an assured ₹3,000 monthly pension after age 60.",
    content: makeBody(
      "National Pension Scheme for Traders",
      "New Delhi: The Ministry of Labour and Employment continues expanding enrollment under the National Pension Scheme for Traders and Self-Employed Persons.",
      [
        "Open to shopkeepers, retail traders, and self-employed proprietors aged 18 to 40.",
        "Matching 50% government contribution alongside nominal monthly subscriber deposits.",
        "Assured minimum pension of ₹3,000 per month upon attaining 60 years of age.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: true,
    isExclusive: false,
    isEditorsPick: true,
    views: 3640,
  },
  {
    id: "art-7",
    slug: "the-times-of-msme-excellence-awards-business-conference-2026-to-bring-together-msmes-entrepreneurs-and-industry-leaders-in-delhi",
    title: "The Times of MSME Excellence Awards & Business Conference 2026 to Bring Together MSMEs, Entrepreneurs and Industry Leaders in Delhi",
    category: "business",
    subcategory: "business-award-shows",
    author: "Editorial Desk",
    publishedAt: "2026-08-21T11:01:56.000Z",
    displayDate: "August 21, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/08/TheMSMETimesExcellenceAwardsAndBusinessConference2026OrganisgedbyCybertricksMediaAndPoweredByBharatBizmart-696x278.png",
    excerpt:
      "New Delhi hosts entrepreneurs, policy experts, investors, and MSME champions for a landmark conference recognizing innovation and enterprise excellence.",
    content: makeBody(
      "The Times of MSME Excellence Awards & Business Conference 2026",
      "Organised to celebrate India’s entrepreneurial backbone, The Times of MSME Excellence Awards & Business Conference 2026 convenes founders, policymakers, and institutional leaders in New Delhi.",
      [
        "Keynote panels on MSME credit access, GeM procurement, and export readiness.",
        "Awards honoring high-impact manufacturing, D2C, agritech, and service-sector MSMEs.",
        "Curated B2B networking and mentorship lounges powered by industry partners.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: true,
    isExclusive: true,
    isEditorsPick: false,
    views: 5910,
  },
  {
    id: "art-8",
    slug: "oil-shock-from-iran-conflict-poised-to-hit-indian-equities-harder-than-most-in-asia",
    title: "Oil Shock From Iran Conflict Poised to Hit Indian Equities Harder Than Most in Asia",
    category: "finance",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-03-06T10:00:10.000Z",
    displayDate: "March 6, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/03/ChatGPT-Image-Mar-5-2026-at-04_25_18-PM-696x464.png",
    excerpt:
      "New Delhi / Mumbai: Rising crude prices amid Middle East tensions put pressure on India’s import bill, logistics margins, and equity valuations.",
    content: makeBody(
      "Oil Shock From Iran Conflict Poised to Hit Indian Equities",
      "New Delhi / Mumbai: Indian stock markets and energy-intensive manufacturing sectors are closely monitoring crude oil volatility amid geopolitical escalation.",
      [
        "Higher Brent crude prices widen India’s current account deficit and freight costs.",
        "Aviation, paints, logistics, and chemical MSMEs face near-term input margin pressure.",
        "Domestic institutional inflows continue cushioning benchmark indices from sharp drawdowns.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 3420,
  },
  {
    id: "art-9",
    slug: "bitcoin-surges-20-from-february-lows-nears-72000-as-institutional-demand-returns",
    title: "Bitcoin Surges ~20% From February Lows, Nears $72,000 as Institutional Demand Returns",
    category: "finance",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-03-05T10:52:30.000Z",
    displayDate: "March 5, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/03/63700aa0-18ab-4bfb-a1fe-c79d6fa2f200-696x464.png",
    excerpt:
      "New York / Mumbai — Bitcoin stages a sharp recovery toward $72,000 backed by renewed spot ETF inflows and improving global risk sentiment.",
    content: makeBody(
      "Bitcoin Surges ~20% From February Lows",
      "New York / Mumbai — Bitcoin, the world’s largest digital asset, climbed nearly 20% from its February lows as institutional allocations picked up pace.",
      [
        "Spot ETF inflows topped weekly highs across major North American funds.",
        "Altcoins and blockchain infrastructure equities tracked the broader risk-on rally.",
        "Analysts caution volatility remains elevated ahead of central bank rate decisions.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2780,
  },
  {
    id: "art-10",
    slug: "afghanistan-pakistan-tensions-escalate-us-issues-advisory-for-citizens-in-pakistan",
    title: "Afghanistan–Pakistan Tensions Escalate; US Issues Advisory for Citizens in Pakistan",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-02-28T11:42:00.000Z",
    displayDate: "February 28, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/02/ChatGPT-Image-Feb-28-2026-at-11_42_55-AM-696x464.png",
    excerpt:
      "New Delhi/Islamabad: Cross-border security incidents prompt heightened diplomatic alerts and travel advisories across the region.",
    content: makeBody(
      "Afghanistan–Pakistan Tensions Escalate",
      "New Delhi/Islamabad: Tensions between Pakistan and Afghanistan have intensified following border clashes, prompting international diplomatic advisories.",
      [
        "Regional trade corridors face temporary disruptions amid heightened security checkpoints.",
        "Foreign missions advise heightened caution for personnel and travelers.",
        "Regional observers emphasize diplomatic de-escalation channels.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: true,
    views: 2450,
  },
  {
    id: "art-11",
    slug: "india-orchestrates-a-strategic-reset-in-global-trade-ties",
    title: "India Orchestrates a Strategic Reset in Global Trade Ties",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-02-15T09:30:00.000Z",
    displayDate: "February 15, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/02/69919f779db5b-how-india-has-orchestrated-a-reset-in-its-trade-ties-152657149-16x9.jpeg-696x392.webp",
    excerpt:
      "New Delhi is recalibrating bilateral trade partnerships across Europe, the Middle East, and Asia to expand market access for Indian exporters.",
    content: makeBody(
      "India Orchestrates a Strategic Reset in Global Trade Ties",
      "New Delhi: India’s trade diplomacy is entering a decisive phase as new bilateral agreements open high-value markets for domestic manufacturers and MSME exporters.",
      [
        "Diversifies export corridors for engineering goods, textiles, pharmaceuticals, and IT services.",
        "Reduces supply-chain concentration risks through resilient manufacturing alliances.",
        "Positions Indian MSMEs to integrate deeper into global value chains.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: true,
    views: 2980,
  },
  {
    id: "art-12",
    slug: "india-eu-seal-mother-of-all-ftas-96-trade-to-go-tariff-free-small-cars-and-dairy-stay-protected",
    title: "India, EU Seal ‘Mother of All FTAs’: 96% Trade to Go Tariff-Free; Small Cars and Dairy Stay Protected",
    category: "business",
    subcategory: "govt-business-news",
    author: "Editorial Desk",
    publishedAt: "2026-01-27T15:23:00.000Z",
    displayDate: "January 27, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-27-at-3.23.43-PM-696x862.jpeg",
    excerpt:
      "Landmark India–European Union Free Trade Agreement removes tariffs on 96% of traded goods while safeguarding sensitive domestic small-car and dairy sectors.",
    content: makeBody(
      "India, EU Seal ‘Mother of All FTAs’",
      "In a historic breakthrough for global commerce, India and the European Union have concluded negotiations on a comprehensive Free Trade Agreement.",
      [
        "Phased tariff elimination covers 96% of bilateral merchandise trade.",
        "Indian textiles, apparel, leather, gems, and MSME engineering exports gain zero-duty EU entry.",
        "Domestic dairy farmers and entry-level small passenger vehicles remain shielded.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 3890,
  },
  {
    id: "art-13",
    slug: "avro-india-pioneers-waste-to-wealth-movement-with-the-nations-largest-flexible-plastic-recycling-unit",
    title: "Avro India Pioneers Waste-to-Wealth Movement with the Nation’s Largest Flexible Plastic Recycling Unit",
    category: "business",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-01-22T11:00:00.000Z",
    displayDate: "January 22, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/01/IMG_3767-696x464.webp",
    excerpt:
      "Avro India scales circular manufacturing by converting hard-to-recycle flexible plastic waste into durable industrial and consumer products.",
    content: makeBody(
      "Avro India Pioneers Waste-to-Wealth Movement",
      "Avro India has commissioned a landmark flexible plastic recycling facility designed to turn post-consumer packaging waste into high-utility moulded goods.",
      [
        "Processes thousands of metric tonnes of multi-layer and flexible plastic annually.",
        "Creates formal green-collar livelihoods across regional waste collection networks.",
        "Helps consumer brands meet Extended Producer Responsibility (EPR) targets.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1940,
  },
  {
    id: "art-14",
    slug: "budget-2026-customs-duty-revamp-amid-prospective-trade-deals",
    title: "Budget 2026: Customs Duty Revamp Amid Prospective Trade Deals",
    category: "finance",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-01-10T10:15:00.000Z",
    displayDate: "January 10, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/01/IMG_3766.jpeg",
    excerpt:
      "Union Budget 2026 rationalizes customs duty slabs on industrial inputs, machinery, and clean-tech components to boost domestic manufacturing competitiveness.",
    content: makeBody(
      "Budget 2026: Customs Duty Revamp",
      "As India negotiates multiple bilateral trade pacts, Budget 2026 introduces a streamlined customs tariff architecture.",
      [
        "Cuts inverted duty structures on electronics, capital goods, and renewable energy parts.",
        "Simplifies classification slabs to lower compliance friction for MSME importers.",
        "Aligns border duties with Make in India domestic value-addition incentives.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2630,
  },
  {
    id: "art-15",
    slug: "us-open-to-venezuelan-oil-sales-to-india-but-agreement-still-taking-shape",
    title: "US Open to Venezuelan Oil Sales to India, but Agreement Still Taking Shape",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-01-10T09:00:00.000Z",
    displayDate: "January 10, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/01/IMG_3765.jpeg",
    excerpt:
      "Washington signals conditional openness toward resuming Venezuelan crude shipments to Indian refineries as energy diplomacy evolves.",
    content: makeBody(
      "US Open to Venezuelan Oil Sales to India",
      "Energy policymakers in Washington and New Delhi are discussing potential frameworks for Indian refiners to source heavy crude from Venezuela.",
      [
        "Indian complex refineries are well-suited to process heavy Venezuelan crude grades.",
        "Payment mechanisms and sanctions compliance remain under active diplomatic review.",
        "Broadens India’s crude sourcing optionality amid shifting global oil flows.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2210,
  },
  {
    id: "art-16",
    slug: "pm-modi-refused-donald-trumps-phone-calls-4-times-in-recent-weeks-amid-us-tariff-tensions-claims-german-newspaper",
    title: "PM Modi refused Donald Trump’s phone calls 4 times in recent weeks amid US tariff tensions, claims German newspaper",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-08-27T09:15:20.000Z",
    displayDate: "August 27, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/08/Modi-Vs-Trump-Phone-Call.png",
    excerpt:
      "International media reports highlight firm trade diplomacy between New Delhi and Washington over reciprocal tariff negotiations.",
    content: makeBody(
      "India–US Tariff Tensions & Diplomatic Outreach",
      "A report in German media has sparked intense debate across diplomatic and business circles regarding ongoing India–US trade tariff negotiations.",
      [
        "New Delhi maintains a firm stance protecting domestic agriculture and MSME manufacturing.",
        "Bilateral trade officials continue structured technical talks to resolve tariff disputes.",
        "Indian exporters monitor US market access across IT, textiles, and engineering goods.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 3180,
  },
  {
    id: "art-17",
    slug: "smt-rekha-gupta-takes-oath-as-delhi-cm-six-ministers-join-assembly",
    title: "Smt Rekha Gupta takes oath as Delhi CM, six ministers join Assembly",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-02-24T09:08:36.000Z",
    displayDate: "February 24, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/02/Smt-Rekha-Gupta-takes-oath-as-Delhi-CM-six-ministers-join-Assembly-696x475.jpg",
    excerpt:
      "Smt Rekha Gupta sworn in as Chief Minister of Delhi alongside six cabinet ministers in a ceremony attended by national leaders and citizens.",
    content: makeBody(
      "Smt Rekha Gupta Takes Oath as Delhi CM",
      "Smt Rekha Gupta officially assumed office as Chief Minister of Delhi at Ramlila Maidan alongside six newly inducted cabinet ministers.",
      [
        "Outlines immediate priorities on urban infrastructure, clean water, and trader ease of doing business.",
        "Delhi MSME associations welcome commitments on industrial estate modernization.",
        "Cabinet portfolios focus on finance, transport, health, and civic governance.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2560,
  },
  {
    id: "art-18",
    slug: "us-trade-court-orders-major-refunds-in-setback-to-trumps-tariff-policy",
    title: "US Trade Court Orders Major Refunds in Setback to Trump’s Tariff Policy",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-03-04T12:00:00.000Z",
    displayDate: "March 4, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/03/us-president-donald-trump-042552133-16x9_1.jpg.avif",
    excerpt:
      "A landmark ruling by the US Court of International Trade mandates duty refunds on disputed import tariffs, reshaping global trade expectations.",
    content: makeBody(
      "US Trade Court Orders Major Refunds",
      "Global exporters and importers are closely assessing a US trade court decision ordering major tariff refunds.",
      [
        "Provides potential relief to US importers sourcing electronics, machinery, and consumer goods.",
        "Signals judicial scrutiny over unilateral emergency tariff authorities.",
        "Indian exporters track implications for upcoming bilateral trade negotiations.",
      ]
    ),
    status: "published",
    isBreaking: true,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2340,
  },
  {
    id: "art-19",
    slug: "silver-prices-surge-8300-kg-on-february-27-near-2-7-lakh-mark-amid-global-uncertainty",
    title: "Silver Prices Surge ₹8,300/kg on February 27, Near ₹2.7 Lakh Mark Amid Global Uncertainty",
    category: "finance",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-02-28T12:58:00.000Z",
    displayDate: "February 28, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/02/ChatGPT-Image-Feb-28-2026-at-12_58_59-PM-696x1044.png",
    excerpt:
      "Safe-haven demand and industrial solar/EV consumption propel domestic silver prices sharply higher in bullion markets.",
    content: makeBody(
      "Silver Prices Surge ₹8,300/kg Amid Global Uncertainty",
      "Domestic bullion markets witnessed a sharp rally in silver rates as safe-haven flows combined with resilient industrial demand.",
      [
        "MCX and spot bullion prices tested record highs near ₹2.7 lakh per kilogram.",
        "Solar manufacturing, electronics, and jewellery sectors adjust procurement strategies.",
        "Analysts advise staggered accumulation amid elevated global macro volatility.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2110,
  },
  {
    id: "art-20",
    slug: "icici-prudential-amc-overtakes-hdfc-amc-to-become-most-valued-asset-manager",
    title: "ICICI Prudential AMC Overtakes HDFC AMC to Become Most Valued Asset Manager",
    category: "finance",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-12-20T12:00:00.000Z",
    displayDate: "December 20, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/12/0de98d_83c2c3f74ba049438cd495638d937568mv2.png.avif",
    excerpt:
      "Sustained SIP inflows and strong equity AUM growth lift ICICI Prudential AMC to the top valuation spot among Indian mutual fund houses.",
    content: makeBody(
      "ICICI Prudential AMC Becomes Most Valued Asset Manager",
      "India’s mutual fund industry reached a fresh milestone as ICICI Prudential Asset Management Company surpassed peers in market valuation.",
      [
        "Retail SIP participation continues hitting record monthly inflows across Tier-2 and Tier-3 cities.",
        "Strong equity and hybrid fund performance boosted fee-generating assets under management.",
        "Highlights deepening financialization of household savings across India.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1990,
  },
  {
    id: "art-21",
    slug: "opportunity-in-namkeen-and-chips-franchise-why-fun-fine-is-the-right-choice",
    title: "Opportunity in Namkeen and Chips Franchise: Why Fun Fine is the Right Choice",
    category: "food",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-11-12T08:05:14.000Z",
    displayDate: "November 12, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/11/3d15e14a-2964-41b6-9362-327981c39466-696x321.jpg",
    excerpt:
      "India has always been known for its rich flavors. Explore how regional snack entrepreneurs are scaling profitable FMCG distributorships.",
    content: makeBody(
      "Opportunity in Namkeen and Chips Franchise",
      "India’s packaged snacks and namkeen market continues outpacing broader FMCG categories across urban and semi-urban retail outlets.",
      [
        "Low entry capital and high repeat purchase frequency make snack distributorships attractive for MSMEs.",
        "Modern automated packaging ensures longer shelf life and consistent crunch.",
        "Strong retail margins and distributor marketing support accelerate territory growth.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1870,
  },
  {
    id: "art-22",
    slug: "chhaava-worldwide-box-office-collection-day-10-vicky-kaushal-film-beats-ranbir-kapoors-brahmastra-crosses-400-crore",
    title: "Chhaava worldwide box office collection day 10: Vicky Kaushal film beats Ranbir Kapoor’s Brahmastra, crosses ₹400 crore",
    category: "celebrity",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-02-24T09:15:15.000Z",
    displayDate: "February 24, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/02/Chhaava_poster.jpg",
    excerpt:
      "Historical epic Chhaava storms past the ₹400 crore worldwide milestone within 10 days of release, buoyed by packed weekend multiplex shows.",
    content: makeBody(
      "Chhaava Crosses ₹400 Crore Worldwide",
      "New Delhi: Vicky Kaushal’s historical drama Chhaava maintained extraordinary box office momentum through its second weekend.",
      [
        "Crossed ₹400 crore globally in just 10 days across domestic and overseas circuits.",
        "Strong word-of-mouth drove high occupancy in Maharashtra, Delhi-NCR, and Gujarat.",
        "Marks one of the biggest theatrical grossers for Indian cinema.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 3100,
  },
  {
    id: "art-24",
    slug: "40th-edition-of-aahar-to-be-held-at-bharat-mandapam-new-delhi-from-march-10-14-2026",
    title: "40th Edition of AAHAR to Be Held at Bharat Mandapam New Delhi from March 10–14, 2026",
    category: "food",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-03-03T12:50:50.000Z",
    displayDate: "March 3, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/03/738ba36a-16ea-43cc-98f9-89085aa3ebe2-696x464.png",
    excerpt:
      "New Delhi: Asia’s premier B2B food & hospitality expo AAHAR returns to Bharat Mandapam showcasing culinary tech, food processing MSMEs, and global brands.",
    content: makeBody(
      "40th Edition of AAHAR at Bharat Mandapam",
      "New Delhi: The 40th edition of AAHAR – The International Food & Hospitality Fair brings together thousands of food processors, HoReCa buyers, and equipment innovators.",
      [
        "Dedicated zones for food processing machinery, F&B ingredients, and cold-chain logistics.",
        "Strong participation from Indian agro-MSMEs and international country pavilions.",
        "B2B matchmaking facilitates export orders and retail distribution tie-ups.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2540,
  },
  {
    id: "art-25",
    slug: "cocoa-prices-plunge-but-chocolate-remains-expensive-industry-struggles-to-pass-through-relief",
    title: "Cocoa Prices Plunge, But Chocolate Remains Expensive: Industry Struggles to Pass Through Relief",
    category: "food",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-12-20T13:07:56.000Z",
    displayDate: "December 20, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/12/840fd8d4b2cfa6aba8927696a929f5ab-696x455.jpeg",
    excerpt:
      "New Delhi: Despite a sharp correction in global cocoa futures, confectionery brands cite locked-in inventory costs and packaging inflation.",
    content: makeBody(
      "Cocoa Prices Plunge, But Chocolate Remains Expensive",
      "New Delhi: Despite a significant drop in global cocoa commodity prices, retail chocolate prices remain elevated for Indian and global consumers.",
      [
        "Manufacturers rely on forward contracts hedged months before spot declines.",
        "Rising dairy, sugar, and cold-chain distribution costs offset raw cocoa savings.",
        "Artisanal and MSME chocolatiers expect gradual margin normalization next quarter.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1740,
  },
  {
    id: "art-26",
    slug: "4th-edition-food-bakery-expo-2026-organized-by-sgfoodees-infotech-llp",
    title: "4th Edition – Food & Bakery Expo 2026 Organized by SGFOODEES INFOTECH LLP",
    category: "food",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-11-25T14:28:59.000Z",
    displayDate: "November 25, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-25-at-7.33.36-PM-696x951.jpeg",
    excerpt:
      "Bakery machinery suppliers, ingredient innovators, and foodservice entrepreneurs gather for the 4th Edition Food & Bakery Expo 2026.",
    content: makeBody(
      "4th Edition – Food & Bakery Expo 2026",
      "New Delhi: The Food & Bakery Expo 2026 spotlighted next-generation commercial ovens, artisanal ingredients, and packaging solutions for India’s bakery boom.",
      [
        "Live culinary demonstrations and franchise discovery sessions for aspiring cafe owners.",
        "Showcases energy-efficient baking equipment built for cloud kitchens and MSME bakeries.",
        "Connects regional raw-material suppliers with national QSR chains.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1620,
  },
  {
    id: "art-36",
    slug: "poco-c85-5g-review-a-budget-smartphone-with-reliable-performance-and-long-lasting-battery",
    title: "Poco C85 5G Review: A Budget Smartphone with Reliable Performance and Long-Lasting Battery",
    category: "tech",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2025-12-12T10:00:00.000Z",
    displayDate: "December 12, 2025",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2025/12/4218764363094fcccaeb2e81a22cfea8-696x696.png",
    excerpt:
      "A comprehensive look at the Poco C85 5G: smooth 5G connectivity, multi-day endurance, and practical value for mobile-first entrepreneurs.",
    content: makeBody(
      "Poco C85 5G Review",
      "Affordable 5G smartphones continue powering India’s digital commerce and UPI adoption across Tier-2 and Tier-3 business hubs.",
      [
        "All-day battery capacity built for field sales teams and small business owners.",
        "Crisp display and dependable 5G modem for video calls and cloud POS apps.",
        "Strong price-to-performance ratio in the entry-level 5G segment.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1690,
  },
  {
    id: "art-38",
    slug: "india-considers-easing-curbs-on-chinese-firms-in-government-contracts-after-five-year-freeze",
    title: "India Considers Easing Curbs on Chinese Firms in Government Contracts After Five-Year Freeze",
    category: "politics",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-01-18T11:30:00.000Z",
    displayDate: "January 18, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/01/china-india-small-flag-blur-600nw-1075372373.jpg.webp",
    excerpt:
      "Policy deliberations evaluate selective easing in non-sensitive infrastructure and industrial supply-chain tenders following bilateral stabilization.",
    content: makeBody(
      "India Considers Easing Curbs in Government Contracts",
      "Senior government ministries are reviewing procurement norms for select non-sensitive industrial components and infrastructure equipment.",
      [
        "Aims to ease critical machinery and intermediate component bottlenecks for domestic factories.",
        "Strategic sectors, telecom, and sensitive digital infrastructure remain strictly ring-fenced.",
        "Domestic MSME associations weigh supply-chain relief against import competition.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 2490,
  },
  {
    id: "art-39",
    slug: "operation-shuddhi-a-national-call-for-participation-and-voluntary-action",
    title: "OPERATION SHUDDHI : A National Call for Participation and Voluntary Action",
    category: "business",
    subcategory: "business-events-conferences",
    author: "Editorial Desk",
    publishedAt: "2026-01-08T11:03:00.000Z",
    displayDate: "January 8, 2026",
    image:
      "https://www.thetimesofmsme.com/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-08-at-11.03.27-AM-696x870.jpeg",
    excerpt:
      "Civic groups, industry chambers, and youth volunteers mobilize under Operation Shuddhi to drive cleanliness and sustainable community action.",
    content: makeBody(
      "OPERATION SHUDDHI: National Call for Voluntary Action",
      "Operation Shuddhi rallies businesses, civic associations, and volunteers around collective environmental stewardship and public cleanliness.",
      [
        "Encourages industrial parks and market associations to adopt zero-waste practices.",
        "Partners with local municipal bodies for sustained neighborhood clean-up drives.",
        "Invites citizen and corporate CSR participation nationwide.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1840,
  },
  {
    id: "art-45",
    slug: "ai-tools-transform-digital-catalogs-and-gst-invoicing-for-indian-msmes",
    title: "AI Tools Transform Digital Catalogs and Smart Billing for Indian MSMEs",
    category: "tech",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-02-10T10:30:00.000Z",
    displayDate: "February 10, 2026",
    image: "/images/covers/ai-catalogs.svg",
    excerpt:
      "Cloud-native SaaS and multilingual AI assistants help small manufacturers automate inventory, WhatsApp catalogs, and GST compliance.",
    content: makeBody(
      "AI Tools Transform Digital Catalogs for Indian MSMEs",
      "Software adoption among India’s micro and small enterprises is accelerating as affordable mobile-first AI tools simplify everyday operations.",
      [
        "Automated invoice reconciliation cuts monthly compliance hours by over half.",
        "Multilingual voice-to-catalog apps let regional sellers publish online listings in minutes.",
        "ONDC and UPI integration lowers customer acquisition friction for local merchants.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1850,
  },
  {
    id: "art-46",
    slug: "enterprise-cybersecurity-checklist-for-growing-startups-and-d2c-brands",
    title: "Enterprise Cybersecurity Checklist for Growing Startups and D2C Brands",
    category: "tech",
    subcategory: "",
    author: "Editorial Desk",
    publishedAt: "2026-01-25T11:00:00.000Z",
    displayDate: "January 25, 2026",
    image: "/images/covers/cybersecurity.svg",
    excerpt:
      "Practical zero-trust steps, payment gateway hardening, and backup hygiene every fast-scaling digital business should implement.",
    content: makeBody(
      "Enterprise Cybersecurity Checklist for Startups",
      "As MSMEs digitize payments, ERP systems, and customer portals, proactive cybersecurity hygiene has become essential boardroom priority.",
      [
        "Enforce multi-factor authentication across accounting, cloud, and storefront dashboards.",
        "Run automated encrypted off-site backups to neutralize ransomware risk.",
        "Audit third-party API tokens and vendor access permissions quarterly.",
      ]
    ),
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isPopular: false,
    isExclusive: false,
    isEditorsPick: false,
    views: 1610,
  },
];

export const INITIAL_SUBSCRIBERS = [
  {
    id: "sub-1",
    email: "founder@bharatmsme.in",
    plan: "Newsletter",
    createdAt: "2026-12-01T08:30:00.000Z",
  },
  {
    id: "sub-2",
    email: "editorial.partner@delhibusiness.org",
    plan: "Newsletter",
    createdAt: "2026-12-04T14:15:00.000Z",
  },
];

export const INITIAL_MESSAGES = [
  {
    id: "msg-1",
    name: "Rajesh Sharma",
    email: "rajesh@msmeventures.in",
    subject: "Sponsorship Inquiry — Excellence Awards 2026",
    message:
      "Hello team, we would like to explore partnership and exhibition booth opportunities for the upcoming Delhi conference.",
    createdAt: "2026-12-05T10:00:00.000Z",
    status: "unread",
  },
];
