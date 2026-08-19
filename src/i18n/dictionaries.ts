import type { Locale } from "@/i18n/config";

export const en = {
  meta: {
    title: "iWinto — Social. Commerce. Finance.",
    description:
      "iWinto unifies social networking, e-commerce, a digital wallet, and rewards into one super app. Built in Dubai for the global marketplace.",
  },
  nav: {
    features: "Features",
    marketplace: "Marketplace",
    wallet: "Wallet",
    winicoins: "WiniCoins",
    invest: "Invest",
    signIn: "Sign In",
    getStarted: "Get Started",
    getStartedFree: "Get Started Free",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    badge: "Launching globally — Dubai HQ",
    title1: "One App.",
    title2: "Social. Commerce.",
    title3: "Finance.",
    description:
      "iWinto unifies your social world, online store, digital wallet, and reward ecosystem into a single seamless platform — built for the modern global marketplace.",
    start: "Start for Free",
    demo: "Watch Demo",
    stats: [
      { value: "50M+", label: "Users Globally" },
      { value: "190+", label: "Countries" },
      { value: "$50M", label: "Valuation AED" },
    ],
    coins: "✦ 1,240 WiniCoins",
    feed: [
      { name: "Ahmed Al Rashid", action: "Listed new products", avatar: "A", time: "2m ago", color: "#0088FF" },
      { name: "Tech Store Dubai", action: "Going Live in 5 min", avatar: "T", time: "4m ago", color: "#10B981" },
      { name: "Sarah K.", action: "Earned 80 WiniCoins", avatar: "S", time: "8m ago", color: "#CDAA63" },
    ],
    walletBalance: "Wallet Balance",
    actions: ["Send", "Receive", "QR Pay"],
    salesLabel: "Today's Sales",
    salesChange: "↑ 24.3% this week",
    coinsEarned: "WiniCoins Earned",
    coinsRedeem: "Redeem for discounts",
    scroll: "Scroll to explore",
  },
  features: {
    badge: "Everything in one platform",
    title: "Six superpowers.",
    titleAccent: "One app.",
    description:
      "iWinto combines everything you need to run a modern digital life — from connecting with customers to managing your money.",
    items: [
      {
        key: "social",
        title: "Social Network",
        desc: "Business pages, live streaming, personalized feeds, and seamless cross-posting to Instagram, Facebook, and X.",
        tag: "Connect",
      },
      {
        key: "shop",
        title: "E-Commerce Marketplace",
        desc: "Launch your branded store, manage inventory, run promos, and sell products or digital services globally.",
        tag: "Sell",
      },
      {
        key: "wallet",
        title: "Digital Wallet",
        desc: "Send, receive, and manage money. Apple Pay, PayPal, bank transfers, virtual cards, POS, and QR payments.",
        tag: "Pay",
      },
      {
        key: "rewards",
        title: "WiniCoins Rewards",
        desc: "Earn coins for every purchase, review, and referral. Redeem for discounts, services, or in-app benefits.",
        tag: "Earn",
      },
      {
        key: "marketing",
        title: "Marketing & Analytics",
        desc: "Targeted paid ads, performance dashboards, and advanced marketing tools for brands and entrepreneurs.",
        tag: "Grow",
      },
      {
        key: "security",
        title: "Security & Trust",
        desc: "KYC verification, AI fraud detection, 2FA, full AML compliance, and 24/7 support with dispute resolution.",
        tag: "Trust",
      },
    ],
  },
  marketplace: {
    badge: "iWinto Marketplace",
    title: "Your store. Your brand.",
    titleAccent: "Your customers.",
    description:
      "Build a fully branded online store inside iWinto. Manage inventory, run promotional campaigns, track analytics, and reach millions of active buyers across 190+ countries.",
    highlights: [
      "Free & paid subscription plans",
      "Sell products, services & digital goods",
      "Targeted ad campaigns with analytics",
      "Live stream to market your products",
    ],
    sectors: ["Business", "Education", "Health", "Entertainment", "Technology", "Consulting", "Employment", "Industry"],
    storeName: "Tech Hub Dubai",
    storeMeta: "⭐ 4.9 · 2,840 sales",
    verified: "Verified",
    products: [
      { name: "Pro Wireless Earbuds", price: "AED 349", img: "📱", sold: "824 sold", sale: null },
      { name: "Smart Watch Series X", price: "AED 899", img: "⌚", sold: "1.2k sold", sale: "-20%" },
      { name: "UltraSlim Laptop", price: "AED 3,499", img: "💻", sold: "342 sold", sale: null },
      { name: "4K Action Camera", price: "AED 1,250", img: "📷", sold: "567 sold", sale: "-15%" },
    ],
    revenue: "Monthly Revenue",
    growth: "Growth",
  },
  wallet: {
    badge: "iWinto Wallet",
    title: "Your money,",
    titleAccent: "fully digital.",
    description:
      "The iWinto digital wallet lets you send, receive, and manage your finances seamlessly — with virtual and physical payment cards, instant QR payments, and complete transaction history.",
    cardBrand: "iWinto Pay",
    cardHolderLabel: "CARD HOLDER",
    expires: "EXPIRES",
    payments: "Supported payments",
    methods: ["Visa", "Mastercard", "PayPal", "Apple Pay", "Bank Transfer", "QR Pay"],
    recent: "Recent Transactions",
    transactions: [
      { label: "Tech Hub Dubai", amount: "+AED 340", color: "#10B981", time: "Today 14:22" },
      { label: "Grocery Store", amount: "-AED 85", color: "#EF4444", time: "Today 09:40" },
      { label: "WiniCoins Reward", amount: "+AED 42", color: "#CDAA63", time: "Yesterday" },
    ],
    items: [
      { key: "qr", title: "QR Payments", desc: "Instant scan-to-pay anywhere" },
      { key: "phone", title: "Mobile Money", desc: "Send money in seconds" },
      { key: "security", title: "Bank-Level Security", desc: "KYC + 2FA + AI fraud protection" },
      { key: "globe", title: "Global Reach", desc: "Operate in 190+ countries" },
    ],
  },
  winicoins: {
    badge: "✦ WiniCoins Reward System",
    title: "Earn while you ",
    titleAccent: "live, shop & connect.",
    description:
      "Every interaction on iWinto earns you WiniCoins. Redeem them for discounts, services, and exclusive in-app rewards.",
    methods: [
      { emoji: "🛒", action: "Make a Purchase", coins: "+50–500", desc: "Earn on every order you place" },
      { emoji: "⭐", action: "Write a Review", coins: "+25", desc: "Share your experience and earn" },
      { emoji: "👥", action: "Refer a Friend", coins: "+200", desc: "When they join and make a purchase" },
      { emoji: "📱", action: "Daily Engagement", coins: "+10", desc: "Log in and interact every day" },
    ],
    disclaimer:
      "WiniCoins are redeemable for in-platform discounts and services. They cannot be converted to cash directly. iWinto is not a pyramid scheme and fully complies with AML regulations.",
  },
  stats: [
    { value: "190+", label: "Countries Served", sub: "Global reach" },
    { value: "AED 50M", label: "Company Valuation", sub: "And growing" },
    { value: "6", label: "Core Platforms", sub: "All-in-one" },
    { value: "24/7", label: "Customer Support", sub: "Always here" },
  ],
  invest: {
    badge: "Investment Opportunities",
    title: "Partner in the future",
    titleAccent: "of digital commerce.",
    description: "Join the iWinto ecosystem as an investor. Two models, both designed for long-term value creation.",
    regular: "Regular Investor",
    partner: "Equity Partner",
    popular: "Most Popular",
    cta: "Contact Investment Team",
    footnote: "All investment inquiries:",
    company: "Winto General Trading L.L.C, Dubai, UAE",
    regularCards: [
      { tier: "Starter", range: "$25M", ret: "Fixed Annual Return", highlight: false },
      { tier: "Growth", range: "$50M", ret: "Enhanced Annual Return", highlight: true },
      { tier: "Enterprise", range: "$100M+", ret: "Premium Annual Return", highlight: false },
    ],
    partnerCards: [
      { tier: "Seed Partner", range: "$25M", ret: "Equity Stake + Profit Share", highlight: false },
      { tier: "Series Partner", range: "$100M", ret: "Board-level Equity", highlight: true },
      { tier: "Founding Partner", range: "$200M", ret: "Founding Equity + Governance", highlight: false },
    ],
  },
  cta: {
    title: "Ready to unlock",
    titleAccent: "your digital future?",
    description:
      "Join millions of users, merchants, and investors already building with iWinto — the all-in-one super app for a connected world.",
    ios: "📱 Download on iOS",
    android: "🤖 Get on Android",
    trust: ["Bank-Level Security", "190+ Countries", "4.9 App Rating"],
  },
  footer: {
    blurb: "The all-in-one social commerce and digital finance super app. Based in Dubai, UAE.",
    copyright: "© 2026 Winto General Trading L.L.C. All rights reserved. Dubai, United Arab Emirates.",
    legalNote: "Not a pyramid scheme · AML compliant · Regulated fintech",
    groups: [
      {
        title: "Product",
        items: [
          { label: "Features", href: "/#features" },
          { label: "Marketplace", href: "/#marketplace" },
          { label: "Digital Wallet", href: "/#wallet" },
          { label: "WiniCoins", href: "/#winicoins" },
          { label: "Investment", href: "/#invest" },
        ],
      },
      {
        title: "Company",
        items: [
          { label: "About Us", href: "/about" },
          { label: "Careers", href: "/contact" },
          { label: "Press", href: "/about" },
          { label: "Partners", href: "/about" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Support",
        items: [
          { label: "Help Center", href: "/faq" },
          { label: "Contact Us", href: "/contact" },
          { label: "FAQ", href: "/faq" },
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms of Service", href: "/terms" },
        ],
      },
      {
        title: "Legal",
        items: [
          { label: "KYC Policy", href: "/privacy-policy" },
          { label: "AML Compliance", href: "/terms" },
          { label: "Cookie Policy", href: "/privacy-policy" },
          { label: "Disclaimer", href: "/terms" },
        ],
      },
    ],
  },
  about: {
    metaTitle: "About Us",
    metaDescription:
      "Learn about iWinto and Winto General Trading L.L.C — a Dubai-based social commerce and digital finance platform.",
    badge: "About iWinto",
    title: "Built in Dubai for a",
    titleAccent: "connected marketplace.",
    description:
      "iWinto is operated by Winto General Trading L.L.C. We help people and businesses sell online, engage socially, move money, and earn in-app rewards — without network marketing.",
    missionTitle: "Our mission",
    mission:
      "Enable individuals and companies to showcase products and services, sell online, interact socially, and earn rewards inside one trusted ecosystem. The platform is designed for the Middle East, Europe, Asia, and the Americas.",
    snapshot: "Company snapshot",
    snapshotRows: [
      ["Operator", "Winto General Trading L.L.C"],
      ["Headquarters", "Dubai, United Arab Emirates"],
      ["Valuation", "AED 50,000,000"],
      ["Support", "support@iwinto.com"],
      ["Investment", "invest@iwinto.com"],
    ],
    values: [
      {
        title: "One platform",
        desc: "Social, commerce, payments, and rewards live together so users never switch apps to grow a business.",
      },
      {
        title: "Trust first",
        desc: "KYC, two-factor authentication, AI fraud detection, and AML compliance protect every financial action.",
      },
      {
        title: "Global from Dubai",
        desc: "Headquartered in the UAE with a mandate to serve merchants and customers across 190+ countries.",
      },
      {
        title: "Fair rewards",
        desc: "WiniCoins reward real activity. Direct referrals only — never multi-level or pyramid structures.",
      },
    ],
  },
  contact: {
    metaTitle: "Contact Us",
    metaDescription: "Contact iWinto support, merchant, or investment teams in Dubai.",
    badge: "Get in touch",
    title: "We are here",
    titleAccent: "24/7.",
    description:
      "Whether you need support, want to open a store, or explore investment, the iWinto team in Dubai is ready to help.",
    formTitle: "Send a message",
    formDesc: "Tell us how we can help and we will route your request to the right team.",
    name: "Full name",
    namePlaceholder: "Ahmed Al Rashid",
    email: "Email",
    emailPlaceholder: "you@company.com",
    subject: "Subject",
    subjects: [
      { value: "general", label: "General inquiry" },
      { value: "support", label: "Customer support" },
      { value: "merchant", label: "Merchant / marketplace" },
      { value: "invest", label: "Investment" },
    ],
    message: "Message",
    messagePlaceholder: "How can we help?",
    send: "Send Message",
    receivedTitle: "Message received",
    receivedBody: "Thanks for reaching out. Our team in Dubai will get back to you shortly.",
    cards: [
      { key: "mail", title: "Support", value: "support@iwinto.com", href: "mailto:support@iwinto.com" },
      { key: "invest", title: "Investment", value: "invest@iwinto.com", href: "mailto:invest@iwinto.com" },
      { key: "phone", title: "Phone", value: "+971 50 378 0135", href: "tel:+971503780135" },
      { key: "map", title: "Headquarters", value: "Dubai, United Arab Emirates", href: "https://maps.google.com/?q=Dubai" },
    ],
  },
  faq: {
    metaTitle: "FAQ",
    metaDescription: "Answers about iWinto, WiniCoins, payments, security, and investment.",
    badge: "Help Center",
    title: "Questions,",
    titleAccent: "answered.",
    description: "Find quick answers about the app, marketplace, wallet, rewards, and compliance.",
    stillHelp: "Still need help? Our support team is available around the clock.",
    contactSupport: "Contact Support",
    items: [
      {
        q: "What is iWinto?",
        a: "iWinto is an all-in-one super app that combines social networking, e-commerce, a digital wallet, rewards, marketing tools, and investment opportunities in a single platform.",
      },
      {
        q: "Who operates the platform?",
        a: "iWinto is operated by Winto General Trading L.L.C, headquartered in Dubai, United Arab Emirates.",
      },
      {
        q: "Can I sell products and services on iWinto?",
        a: "Yes. You can launch a branded store, manage inventory, run promotions, and sell physical products, services, or digital goods globally.",
      },
      {
        q: "What are WiniCoins?",
        a: "WiniCoins are in-app rewards earned from purchases, reviews, referrals, and daily engagement. They can be redeemed for discounts and services inside the platform, but cannot be converted to cash.",
      },
      {
        q: "Is iWinto a pyramid or multi-level marketing scheme?",
        a: "No. iWinto does not support network marketing or multi-level commissions. Referral rewards are limited to direct referrals only.",
      },
      {
        q: "Which payment methods are supported?",
        a: "The wallet supports cards, PayPal, Apple Pay (where available), bank transfers, virtual and physical cards, POS, mobile payments, and QR payments. Cryptocurrency is not currently supported.",
      },
      {
        q: "How does iWinto keep accounts secure?",
        a: "Financial activity requires KYC verification. The platform uses encryption, two-factor authentication, AI fraud monitoring, and AML compliance, with 24/7 support and dispute resolution.",
      },
      {
        q: "How can I invest in iWinto?",
        a: "There are two models: Regular Investor (fixed annual return) and Equity Partner (equity and profit share). Inquiries go to invest@iwinto.com.",
      },
    ],
  },
  investmentPage: {
    metaTitle: "Investment",
    metaDescription: "Invest in iWinto as a Regular Investor or Equity Partner. Inquiries: invest@iwinto.com.",
    badge: "Investment",
    title: "Long-term value in",
    titleAccent: "digital commerce.",
    description:
      "Two models for partners who want to join the iWinto ecosystem: fixed annual returns or equity with profit share. Company valuation: AED 50 million.",
  },
  privacy: {
    metaTitle: "Privacy Policy",
    metaDescription: "How iWinto collects, uses, and protects personal data.",
    badge: "Legal",
    title: "Privacy",
    titleAccent: "Policy",
    description: "We protect personal and financial data with the same seriousness we apply to KYC, AML, and fraud prevention.",
    sections: [
      {
        title: "Who we are",
        body: "This policy applies to iWinto, operated by Winto General Trading L.L.C in Dubai, United Arab Emirates. Contact support@iwinto.com for privacy requests.",
      },
      {
        title: "Information we collect",
        body: "We collect account details, business profile data, transaction records, device information, and identity documents required for KYC on financial features.",
      },
      {
        title: "How we use data",
        body: "Data is used to operate the social, marketplace, wallet, and rewards services; prevent fraud; meet AML obligations; personalize feeds; and provide 24/7 support.",
      },
      {
        title: "Payments and KYC",
        body: "Wallet activity may require identity verification. Payment processors such as card networks, PayPal, and Apple Pay receive only the data needed to complete a transaction.",
      },
      {
        title: "Cookies",
        body: "We use essential cookies to keep you signed in and optional analytics cookies to improve the product. You can control non-essential cookies in your browser.",
      },
      {
        title: "Sharing",
        body: "We do not sell personal data. We share information with service providers, payment partners, and authorities when required by law or to resolve disputes between buyers and sellers.",
      },
      {
        title: "Retention and security",
        body: "Records are kept for as long as needed to provide the service and satisfy regulatory requirements. We use encryption, access controls, and monitoring to protect accounts.",
      },
      {
        title: "Your rights",
        body: "Depending on your location, you may request access, correction, deletion, or a copy of your data. Email support@iwinto.com and we will respond as required by applicable law.",
      },
    ],
  },
  terms: {
    metaTitle: "Terms of Service",
    metaDescription: "Terms governing use of the iWinto platform, wallet, marketplace, and rewards.",
    badge: "Legal",
    title: "Terms of",
    titleAccent: "Service",
    description: "The rules for using iWinto’s social, commerce, wallet, rewards, and investment features.",
    sections: [
      {
        title: "Agreement",
        body: "By using iWinto you agree to these terms with Winto General Trading L.L.C. If you do not agree, do not use the app or website.",
      },
      {
        title: "Accounts",
        body: "You must provide accurate information and keep your credentials secure. Business accounts may be subject to additional verification before selling or receiving payouts.",
      },
      {
        title: "Marketplace",
        body: "Sellers are responsible for product accuracy, fulfillment, and legal compliance. iWinto may limit catalog size based on free or paid plans and may remove listings that violate policy.",
      },
      {
        title: "Wallet and payments",
        body: "Wallet features may require KYC. Some transfers can carry fees depending on method and location. Cryptocurrency is not supported. We are not a bank; partnered financial institutions issue cards where available.",
      },
      {
        title: "WiniCoins",
        body: "WiniCoins are promotional credits for in-platform discounts and services. They have no cash value, are not transferable outside the app, and are not an investment product for consumers.",
      },
      {
        title: "No pyramid scheme",
        body: "iWinto does not operate multi-level marketing. Referral rewards apply only to direct referrals and cannot be stacked across downlines.",
      },
      {
        title: "AML and prohibited use",
        body: "You must not use iWinto for money laundering, fraud, or illegal goods. We may freeze accounts, report activity, and cooperate with regulators.",
      },
      {
        title: "Investment content",
        body: "Investment pages describe opportunities for qualified counterparties. They are not a public offer of securities. Contact invest@iwinto.com for formal materials.",
      },
      {
        title: "Limitation of liability",
        body: "To the fullest extent permitted by UAE and applicable law, iWinto is not liable for indirect losses arising from marketplace disputes, downtime, or third-party payment failures.",
      },
      {
        title: "Contact",
        body: "Questions about these terms: support@iwinto.com or +971 50 378 0135. Dubai, United Arab Emirates.",
      },
    ],
  },
};

export const ar: typeof en = {
  meta: {
    title: "iWinto — تواصل. تجارة. مال.",
    description:
      "تجمع iWinto بين التواصل الاجتماعي والتجارة الإلكترونية والمحفظة الرقمية والمكافآت في تطبيق واحد. مقرّها دبي للسوق العالمي.",
  },
  nav: {
    features: "المزايا",
    marketplace: "السوق",
    wallet: "المحفظة",
    winicoins: "ويني كوينز",
    invest: "استثمر",
    signIn: "تسجيل الدخول",
    getStarted: "ابدأ الآن",
    getStartedFree: "ابدأ مجاناً",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    language: "اللغة",
  },
  hero: {
    badge: "إطلاق عالمي — المقر دبي",
    title1: "تطبيق واحد.",
    title2: "تواصل. تجارة.",
    title3: "مال.",
    description:
      "توحّد iWinto عالمك الاجتماعي ومتجرك الإلكتروني ومحفظتك الرقمية ونظام المكافآت في منصة واحدة سلسة — مصممة للسوق العالمي الحديث.",
    start: "ابدأ مجاناً",
    demo: "شاهد العرض",
    stats: [
      { value: "+50M", label: "مستخدم حول العالم" },
      { value: "+190", label: "دولة" },
      { value: "50M$", label: "تقييم بالدرهم" },
    ],
    coins: "✦ 1,240 ويني كوين",
    feed: [
      { name: "أحمد الراشد", action: "أضاف منتجات جديدة", avatar: "أ", time: "منذ دقيقتين", color: "#0088FF" },
      { name: "تك ستور دبي", action: "بث مباشر خلال 5 دقائق", avatar: "ت", time: "منذ 4 دقائق", color: "#10B981" },
      { name: "سارة ك.", action: "حصلت على 80 ويني كوين", avatar: "س", time: "منذ 8 دقائق", color: "#CDAA63" },
    ],
    walletBalance: "رصيد المحفظة",
    actions: ["إرسال", "استلام", "دفع QR"],
    salesLabel: "مبيعات اليوم",
    salesChange: "↑ 24.3% هذا الأسبوع",
    coinsEarned: "ويني كوينز مكتسبة",
    coinsRedeem: "استبدلها بخصومات",
    scroll: "مرّر للاستكشاف",
  },
  features: {
    badge: "كل شيء في منصة واحدة",
    title: "ست قدرات.",
    titleAccent: "تطبيق واحد.",
    description: "تجمع iWinto كل ما تحتاجه لحياة رقمية حديثة — من التواصل مع عملائك إلى إدارة أموالك.",
    items: [
      {
        key: "social",
        title: "شبكة اجتماعية",
        desc: "صفحات أعمال وبث مباشر وتغذية مخصصة ومشاركة سلسة إلى إنستغرام وفيسبوك وإكس.",
        tag: "تواصل",
      },
      {
        key: "shop",
        title: "سوق إلكتروني",
        desc: "أطلق متجرك بهويتك، أدر المخزون، نفّذ العروض، وبِع منتجاتك أو خدماتك الرقمية عالمياً.",
        tag: "بِع",
      },
      {
        key: "wallet",
        title: "محفظة رقمية",
        desc: "أرسل واستلم وأدر أموالك. Apple Pay وPayPal والتحويلات البنكية والبطاقات الافتراضية ونقاط البيع ودفع QR.",
        tag: "ادفع",
      },
      {
        key: "rewards",
        title: "مكافآت ويني كوينز",
        desc: "اكسب عملات مع كل شراء ومراجعة وإحالة. استبدلها بخصومات وخدمات ومزايا داخل التطبيق.",
        tag: "اكسب",
      },
      {
        key: "marketing",
        title: "تسويق وتحليلات",
        desc: "إعلانات مدفوعة مستهدفة ولوحات أداء وأدوات تسويق متقدمة للعلامات وروّاد الأعمال.",
        tag: "انمُ",
      },
      {
        key: "security",
        title: "أمان وثقة",
        desc: "تحقق KYC وكشف احتيال بالذكاء الاصطناعي ومصادقة ثنائية والتزام كامل بـ AML ودعم على مدار الساعة.",
        tag: "ثقة",
      },
    ],
  },
  marketplace: {
    badge: "سوق iWinto",
    title: "متجرك. علامتك.",
    titleAccent: "عملاؤك.",
    description:
      "ابنِ متجراً بهويتك داخل iWinto. أدر المخزون، نفّذ الحملات، تابع التحليلات، ووصل إلى ملايين المشترين في أكثر من 190 دولة.",
    highlights: [
      "خطط اشتراك مجانية ومدفوعة",
      "بيع المنتجات والخدمات والسلع الرقمية",
      "حملات إعلانية مستهدفة مع تحليلات",
      "بث مباشر لتسويق منتجاتك",
    ],
    sectors: ["الأعمال", "التعليم", "الصحة", "الترفيه", "التقنية", "الاستشارات", "التوظيف", "الصناعة"],
    storeName: "تك هب دبي",
    storeMeta: "⭐ 4.9 · 2,840 عملية بيع",
    verified: "موثّق",
    products: [
      { name: "سماعات لاسلكية برو", price: "349 درهم", img: "📱", sold: "824 مباع", sale: null },
      { name: "ساعة ذكية سيريز X", price: "899 درهم", img: "⌚", sold: "1.2 ألف مباع", sale: "−20%" },
      { name: "لابتوب ألترا سليم", price: "3,499 درهم", img: "💻", sold: "342 مباع", sale: null },
      { name: "كاميرا أكشن 4K", price: "1,250 درهم", img: "📷", sold: "567 مباع", sale: "−15%" },
    ],
    revenue: "الإيراد الشهري",
    growth: "النمو",
  },
  wallet: {
    badge: "محفظة iWinto",
    title: "أموالك،",
    titleAccent: "رقمية بالكامل.",
    description:
      "تتيح لك محفظة iWinto إرسال الأموال واستلامها وإدارتها بسلاسة — مع بطاقات دفع افتراضية وفيزيائية ودفع QR فوري وسجل معاملات كامل.",
    cardBrand: "iWinto Pay",
    cardHolderLabel: "حامل البطاقة",
    expires: "تنتهي",
    payments: "وسائل الدفع المدعومة",
    methods: ["فيزا", "ماستركارد", "باي بال", "آبل باي", "تحويل بنكي", "دفع QR"],
    recent: "آخر المعاملات",
    transactions: [
      { label: "تك هب دبي", amount: "+340 درهم", color: "#10B981", time: "اليوم 14:22" },
      { label: "بقالة", amount: "−85 درهم", color: "#EF4444", time: "اليوم 09:40" },
      { label: "مكافأة ويني كوينز", amount: "+42 درهم", color: "#CDAA63", time: "أمس" },
    ],
    items: [
      { key: "qr", title: "دفع QR", desc: "امسح وادفع فوراً في أي مكان" },
      { key: "phone", title: "مال عبر الجوال", desc: "أرسل الأموال خلال ثوانٍ" },
      { key: "security", title: "أمان مصرفي", desc: "KYC + مصادقة ثنائية + حماية بالذكاء الاصطناعي" },
      { key: "globe", title: "انتشار عالمي", desc: "اعمل في أكثر من 190 دولة" },
    ],
  },
  winicoins: {
    badge: "✦ نظام مكافآت ويني كوينز",
    title: "اكسب وأنت ",
    titleAccent: "تعيش وتتاجر وتتواصل.",
    description: "كل تفاعل على iWinto يمنحك ويني كوينز. استبدلها بخصومات وخدمات ومكافآت حصرية داخل التطبيق.",
    methods: [
      { emoji: "🛒", action: "أكمل عملية شراء", coins: "+50–500", desc: "اكسب مع كل طلب" },
      { emoji: "⭐", action: "اكتب مراجعة", coins: "+25", desc: "شارك تجربتك واكسب" },
      { emoji: "👥", action: "ادعُ صديقاً", coins: "+200", desc: "عندما ينضم ويكمل عملية شراء" },
      { emoji: "📱", action: "تفاعل يومي", coins: "+10", desc: "سجّل دخولك وتفاعل كل يوم" },
    ],
    disclaimer:
      "ويني كوينز قابلة للاستبدال بخصومات وخدمات داخل المنصة. لا يمكن تحويلها إلى نقد مباشرة. iWinto ليست نظاماً هرمياً وتلتزم بالكامل بأنظمة مكافحة غسل الأموال.",
  },
  stats: [
    { value: "+190", label: "دولة نخدمها", sub: "انتشار عالمي" },
    { value: "50M درهم", label: "تقييم الشركة", sub: "وفي نمو مستمر" },
    { value: "6", label: "منصات أساسية", sub: "كل شيء في واحد" },
    { value: "24/7", label: "دعم العملاء", sub: "دائماً معك" },
  ],
  invest: {
    badge: "فرص الاستثمار",
    title: "شارك في مستقبل",
    titleAccent: "التجارة الرقمية.",
    description: "انضم إلى منظومة iWinto كمستثمر. نموذجان مصممان لخلق قيمة طويلة الأمد.",
    regular: "مستثمر عادي",
    partner: "شريك ملكية",
    popular: "الأكثر طلباً",
    cta: "تواصل مع فريق الاستثمار",
    footnote: "جميع استفسارات الاستثمار:",
    company: "وِنتو للتجارة العامة ذ.م.م، دبي، الإمارات",
    regularCards: [
      { tier: "الانطلاق", range: "25M$", ret: "عائد سنوي ثابت", highlight: false },
      { tier: "النمو", range: "50M$", ret: "عائد سنوي معزّز", highlight: true },
      { tier: "المؤسسات", range: "+100M$", ret: "عائد سنوي مميّز", highlight: false },
    ],
    partnerCards: [
      { tier: "شريك تأسيسي", range: "25M$", ret: "حصة ملكية + نصيب من الأرباح", highlight: false },
      { tier: "شريك السلسلة", range: "100M$", ret: "ملكية على مستوى مجلس الإدارة", highlight: true },
      { tier: "شريك مؤسس", range: "200M$", ret: "ملكية تأسيسية + حوكمة", highlight: false },
    ],
  },
  cta: {
    title: "جاهز لفتح",
    titleAccent: "مستقبلك الرقمي؟",
    description: "انضم إلى ملايين المستخدمين والتجار والمستثمرين الذين يبنون مع iWinto — التطبيق الشامل لعالم متصل.",
    ios: "📱 حمّل على iOS",
    android: "🤖 حمّل على أندرويد",
    trust: ["أمان بمستوى البنوك", "+190 دولة", "تقييم 4.9"],
  },
  footer: {
    blurb: "تطبيق شامل للتواصل الاجتماعي والتجارة والتمويل الرقمي. مقرّه دبي، الإمارات.",
    copyright: "© 2026 وِنتو للتجارة العامة ذ.م.م. جميع الحقوق محفوظة. دبي، الإمارات العربية المتحدة.",
    legalNote: "ليست نظاماً هرمياً · ملتزمة بـ AML · تقنية مالية منظمة",
    groups: [
      {
        title: "المنتج",
        items: [
          { label: "المزايا", href: "/#features" },
          { label: "السوق", href: "/#marketplace" },
          { label: "المحفظة الرقمية", href: "/#wallet" },
          { label: "ويني كوينز", href: "/#winicoins" },
          { label: "الاستثمار", href: "/#invest" },
        ],
      },
      {
        title: "الشركة",
        items: [
          { label: "من نحن", href: "/about" },
          { label: "الوظائف", href: "/contact" },
          { label: "الصحافة", href: "/about" },
          { label: "الشركاء", href: "/about" },
          { label: "تواصل", href: "/contact" },
        ],
      },
      {
        title: "الدعم",
        items: [
          { label: "مركز المساعدة", href: "/faq" },
          { label: "تواصل معنا", href: "/contact" },
          { label: "الأسئلة الشائعة", href: "/faq" },
          { label: "سياسة الخصوصية", href: "/privacy-policy" },
          { label: "شروط الخدمة", href: "/terms" },
        ],
      },
      {
        title: "قانوني",
        items: [
          { label: "سياسة KYC", href: "/privacy-policy" },
          { label: "الامتثال لـ AML", href: "/terms" },
          { label: "سياسة الكوكيز", href: "/privacy-policy" },
          { label: "إخلاء المسؤولية", href: "/terms" },
        ],
      },
    ],
  },
  about: {
    metaTitle: "من نحن",
    metaDescription: "تعرّف على iWinto ووِنتو للتجارة العامة ذ.م.م — منصة دبي للتواصل الاجتماعي والتجارة والتمويل الرقمي.",
    badge: "عن iWinto",
    title: "صُممت في دبي من أجل",
    titleAccent: "سوق متصل.",
    description:
      "تدير iWinto شركة وِنتو للتجارة العامة ذ.م.م. نساعد الأفراد والشركات على البيع أونلاين والتفاعل الاجتماعي وتحريك الأموال وكسب المكافآت — دون تسويق شبكي.",
    missionTitle: "رسالتنا",
    mission:
      "تمكين الأفراد والشركات من عرض المنتجات والخدمات والبيع أونلاين والتفاعل الاجتماعي وكسب المكافآت داخل منظومة موثوقة واحدة. المنصة مصممة للشرق الأوسط وأوروبا وآسيا والأمريكتين.",
    snapshot: "لمحة عن الشركة",
    snapshotRows: [
      ["المشغّل", "وِنتو للتجارة العامة ذ.م.م"],
      ["المقر", "دبي، الإمارات العربية المتحدة"],
      ["التقييم", "50,000,000 درهم"],
      ["الدعم", "support@iwinto.com"],
      ["الاستثمار", "invest@iwinto.com"],
    ],
    values: [
      {
        title: "منصة واحدة",
        desc: "التواصل والتجارة والمدفوعات والمكافآت معاً حتى لا يحتاج المستخدم إلى تبديل التطبيقات لتنمية أعماله.",
      },
      {
        title: "الثقة أولاً",
        desc: "تحقق KYC ومصادقة ثنائية وكشف احتيال بالذكاء الاصطناعي والتزام بـ AML لحماية كل عملية مالية.",
      },
      {
        title: "عالمية من دبي",
        desc: "مقرّنا الإمارات مع مهمة خدمة التجار والعملاء في أكثر من 190 دولة.",
      },
      {
        title: "مكافآت عادلة",
        desc: "ويني كوينز تكافئ النشاط الحقيقي. إحالات مباشرة فقط — بلا مستويات متعددة أو أنظمة هرمية.",
      },
    ],
  },
  contact: {
    metaTitle: "تواصل معنا",
    metaDescription: "تواصل مع فرق الدعم أو التجار أو الاستثمار في iWinto بدبي.",
    badge: "يسعدنا تواصلك",
    title: "نحن هنا",
    titleAccent: "على مدار الساعة.",
    description: "سواء احتجت دعماً أو أردت فتح متجر أو استكشاف الاستثمار، فريق iWinto في دبي جاهز لمساعدتك.",
    formTitle: "أرسل رسالة",
    formDesc: "أخبرنا كيف نساعدك وسنوجّه طلبك إلى الفريق المناسب.",
    name: "الاسم الكامل",
    namePlaceholder: "أحمد الراشد",
    email: "البريد الإلكتروني",
    emailPlaceholder: "you@company.com",
    subject: "الموضوع",
    subjects: [
      { value: "general", label: "استفسار عام" },
      { value: "support", label: "دعم العملاء" },
      { value: "merchant", label: "تاجر / سوق" },
      { value: "invest", label: "استثمار" },
    ],
    message: "الرسالة",
    messagePlaceholder: "كيف يمكننا المساعدة؟",
    send: "إرسال الرسالة",
    receivedTitle: "وصلت رسالتك",
    receivedBody: "شكراً لتواصلك. سيعود إليك فريقنا في دبي قريباً.",
    cards: [
      { key: "mail", title: "الدعم", value: "support@iwinto.com", href: "mailto:support@iwinto.com" },
      { key: "invest", title: "الاستثمار", value: "invest@iwinto.com", href: "mailto:invest@iwinto.com" },
      { key: "phone", title: "الهاتف", value: "+971 50 378 0135", href: "tel:+971503780135" },
      { key: "map", title: "المقر", value: "دبي، الإمارات العربية المتحدة", href: "https://maps.google.com/?q=Dubai" },
    ],
  },
  faq: {
    metaTitle: "الأسئلة الشائعة",
    metaDescription: "إجابات حول iWinto وويني كوينز والمدفوعات والأمان والاستثمار.",
    badge: "مركز المساعدة",
    title: "أسئلة،",
    titleAccent: "بإجابات واضحة.",
    description: "اعثر على إجابات سريعة حول التطبيق والسوق والمحفظة والمكافآت والامتثال.",
    stillHelp: "ما زلت تحتاج مساعدة؟ فريق الدعم متاح على مدار الساعة.",
    contactSupport: "تواصل مع الدعم",
    items: [
      {
        q: "ما هي iWinto؟",
        a: "iWinto تطبيق شامل يجمع التواصل الاجتماعي والتجارة الإلكترونية والمحفظة الرقمية والمكافآت وأدوات التسويق وفرص الاستثمار في منصة واحدة.",
      },
      {
        q: "من يشغّل المنصة؟",
        a: "تشغّل iWinto شركة وِنتو للتجارة العامة ذ.م.م ومقرها دبي، الإمارات العربية المتحدة.",
      },
      {
        q: "هل يمكنني بيع منتجات وخدمات على iWinto؟",
        a: "نعم. يمكنك إطلاق متجر بهويتك وإدارة المخزون وتنفيذ العروض وبيع المنتجات المادية أو الخدمات أو السلع الرقمية عالمياً.",
      },
      {
        q: "ما هي ويني كوينز؟",
        a: "ويني كوينز مكافآت داخل التطبيق تُكتسب من الشراء والمراجعات والإحالات والتفاعل اليومي. يمكن استبدالها بخصومات وخدمات داخل المنصة، ولا يمكن تحويلها إلى نقد.",
      },
      {
        q: "هل iWinto نظام هرمي أو تسويق متعدد المستويات؟",
        a: "لا. لا تدعم iWinto التسويق الشبكي ولا العمولات متعددة المستويات. مكافآت الإحالة مقتصرة على الإحالات المباشرة فقط.",
      },
      {
        q: "ما وسائل الدفع المدعومة؟",
        a: "تدعم المحفظة البطاقات وPayPal وApple Pay حسب المنطقة والتحويلات البنكية والبطاقات الافتراضية والفيزيائية ونقاط البيع والدفع عبر الجوال ودفع QR. العملات المشفرة غير مدعومة حالياً.",
      },
      {
        q: "كيف تحمي iWinto الحسابات؟",
        a: "تتطلب العمليات المالية تحقق KYC. تستخدم المنصة التشفير والمصادقة الثنائية ومراقبة الاحتيال بالذكاء الاصطناعي والامتثال لـ AML، مع دعم على مدار الساعة وحل النزاعات.",
      },
      {
        q: "كيف أستثمر في iWinto؟",
        a: "هناك نموذجان: مستثمر عادي (عائد سنوي ثابت) وشريك ملكية (حصص وأرباح). الاستفسارات عبر invest@iwinto.com.",
      },
    ],
  },
  investmentPage: {
    metaTitle: "الاستثمار",
    metaDescription: "استثمر في iWinto كمستثمر عادي أو شريك ملكية. الاستفسارات: invest@iwinto.com.",
    badge: "الاستثمار",
    title: "قيمة طويلة الأمد في",
    titleAccent: "التجارة الرقمية.",
    description:
      "نموذجان للشركاء الراغبين في الانضمام إلى منظومة iWinto: عائد سنوي ثابت أو ملكية مع نصيب من الأرباح. تقييم الشركة: 50 مليون درهم.",
  },
  privacy: {
    metaTitle: "سياسة الخصوصية",
    metaDescription: "كيف تجمع iWinto البيانات الشخصية وتستخدمها وتحميها.",
    badge: "قانوني",
    title: "سياسة",
    titleAccent: "الخصوصية",
    description: "نحمي البيانات الشخصية والمالية بنفس الجدية التي نطبّق بها KYC وAML ومكافحة الاحتيال.",
    sections: [
      {
        title: "من نحن",
        body: "تنطبق هذه السياسة على iWinto التي تشغّلها وِنتو للتجارة العامة ذ.م.م في دبي، الإمارات العربية المتحدة. للتواصل بشأن الخصوصية: support@iwinto.com.",
      },
      {
        title: "المعلومات التي نجمعها",
        body: "نجمع بيانات الحساب وملف الأعمال وسجلات المعاملات ومعلومات الجهاز ومستندات الهوية المطلوبة لـ KYC في الميزات المالية.",
      },
      {
        title: "كيف نستخدم البيانات",
        body: "تُستخدم البيانات لتشغيل خدمات التواصل والسوق والمحفظة والمكافآت، ومنع الاحتيال، والوفاء بالتزامات AML، وتخصيص التغذية، وتقديم دعم على مدار الساعة.",
      },
      {
        title: "المدفوعات وKYC",
        body: "قد تتطلب نشاطات المحفظة التحقق من الهوية. يتلقى معالجو الدفع مثل شبكات البطاقات وPayPal وApple Pay البيانات اللازمة لإتمام المعاملة فقط.",
      },
      {
        title: "ملفات التعريف",
        body: "نستخدم ملفات تعريف أساسية لإبقائك مسجّلاً وملفات تحليلات اختيارية لتحسين المنتج. يمكنك التحكم في غير الأساسية من المتصفح.",
      },
      {
        title: "المشاركة",
        body: "لا نبيع البيانات الشخصية. نشارك المعلومات مع مزودي الخدمة وشركاء الدفع والجهات المختصة عند اقتضاء القانون أو لحل النزاعات بين البائع والمشتري.",
      },
      {
        title: "الاحتفاظ والأمان",
        body: "تُحفظ السجلات طالما لزم تقديم الخدمة واستيفاء المتطلبات التنظيمية. نستخدم التشفير وضوابط الوصول والمراقبة لحماية الحسابات.",
      },
      {
        title: "حقوقك",
        body: "حسب موقعك، يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها أو الحصول على نسخة منها. راسل support@iwinto.com وسنرد وفق القانون المعمول به.",
      },
    ],
  },
  terms: {
    metaTitle: "شروط الخدمة",
    metaDescription: "الشروط المنظمة لاستخدام منصة iWinto والمحفظة والسوق والمكافآت.",
    badge: "قانوني",
    title: "شروط",
    titleAccent: "الخدمة",
    description: "قواعد استخدام ميزات iWinto الاجتماعية والتجارية والمحفظة والمكافآت والاستثمار.",
    sections: [
      {
        title: "الاتفاق",
        body: "باستخدامك iWinto فإنك توافق على هذه الشروط مع وِنتو للتجارة العامة ذ.م.م. إن لم توافق فلا تستخدم التطبيق أو الموقع.",
      },
      {
        title: "الحسابات",
        body: "يجب تقديم معلومات دقيقة والحفاظ على أمان بيانات الدخول. قد تخضع حسابات الأعمال لتحقق إضافي قبل البيع أو استلام المدفوعات.",
      },
      {
        title: "السوق",
        body: "البائع مسؤول عن دقة المنتجات والتنفيذ والامتثال القانوني. قد تحد iWinto عدد المنتجات حسب الخطة وقد تزيل القوائم المخالفة.",
      },
      {
        title: "المحفظة والمدفوعات",
        body: "قد تتطلب ميزات المحفظة KYC. قد تفرض بعض التحويلات رسوماً حسب الوسيلة والموقع. العملات المشفرة غير مدعومة. لسنا بنكاً؛ تصدر البطاقات عبر مؤسسات مالية شريكة حيث تتوفر.",
      },
      {
        title: "ويني كوينز",
        body: "ويني كوينز أرصدة ترويجية لخصومات وخدمات داخل المنصة. لا قيمة نقدية لها ولا تُنقل خارج التطبيق وليست منتجاً استثمارياً للمستهلك.",
      },
      {
        title: "ليست نظاماً هرمياً",
        body: "لا تعمل iWinto بنظام تسويق متعدد المستويات. مكافآت الإحالة تنطبق على الإحالات المباشرة فقط ولا تتراكم عبر خطوط سفلية.",
      },
      {
        title: "مكافحة غسل الأموال والاستخدام المحظور",
        body: "يُحظر استخدام iWinto لغسل الأموال أو الاحتيال أو السلع غير القانونية. قد نجمّد الحسابات ونبلّغ الجهات المختصة ونتعاون مع المنظمين.",
      },
      {
        title: "محتوى الاستثمار",
        body: "تصف صفحات الاستثمار فرصاً لأطراف مؤهلة. وهي ليست طرحاً عاماً لأوراق مالية. للتفاصيل الرسمية راسل invest@iwinto.com.",
      },
      {
        title: "حدود المسؤولية",
        body: "إلى أقصى حد يسمح به قانون الإمارات والقوانين المعمول بها، لا تتحمل iWinto الخسائر غير المباشرة الناشئة عن نزاعات السوق أو التوقف أو إخفاق مدفوعات الأطراف الثالثة.",
      },
      {
        title: "التواصل",
        body: "لأسئلة حول هذه الشروط: support@iwinto.com أو +971 50 378 0135. دبي، الإمارات العربية المتحدة.",
      },
    ],
  },
};

export type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = { en, ar };

export function getDictionary(locale: Locale): Messages {
  return dictionaries[locale];
}
