import type { StaticImageData } from "next/image";
import assests from "@/assets";

export type SessionMode = "online" | "offline";
export type SessionTopic =
  | "Crypto Basics"
  | "Bitcoin Fundamentals"
  | "Beldex Ecosystem"
  | "Business Mentorship";
export type SessionLanguage = "Tamil" | "English" | "Tamil & English";
export type TimeSlot =
  | "Morning (10 AM – 1 PM)"
  | "Afternoon (2 PM – 5 PM)"
  | "Evening (6 PM – 9 PM)";
export type ReachScope = "international" | "states" | "districts";
export type MeetingCategory = "all" | "beldex" | "bitcoin" | "community";

export interface MeetingMoment {
  id: string;
  image: StaticImageData;
  title: string;
  category: Exclude<MeetingCategory, "all">;
  categoryLabel: string;
  location: string;
  summary: string;
  highlightTag: string;
  objectPosition?: "top" | "center";
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface HeroPillar {
  id: "bitcoin" | "beldex" | "global";
  tabLabel: string;
  badge: string;
  headline: string;
  summary: string;
  metric: string;
  metricLabel: string;
  topic: SessionTopic;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  whoFor: string;
  topicsCovered: string[];
  backHeadline: string;
  backNote: string;
  topicValue: SessionTopic;
  icon: "education" | "bitcoin" | "beldex" | "global";
}

export interface StoryBeat {
  id: string;
  step: string;
  eyebrow: string;
  headline: string;
  body: string;
  takeaway: string;
  milestone: string;
  todo?: string;
}

export interface LocationPoint {
  name: string;
  code?: string;
  note?: string;
  x: number;
  y: number;
  isHub?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  sessionType: string;
}

export interface SessionTier {
  id: SessionMode;
  badge: string;
  title: string;
  price: string;
  highlight: string;
  highlightSub: string;
  duration: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  id: "instagram" | "youtube" | "x" | "email";
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface SiteConfig {
  brand: {
    wordmark: string;
    fullName: string;
    title: string;
    metaTitle: string;
    metaDescription: string;
    siteUrl: string;
    location: string;
    // TODO: Client to confirm full office / street address in Madurai
    fullAddress: string;
    // TODO: Confirm "Naveen" role from client brief before publishing
    coordinatorNote: string;
    coinName: string;
  };
  contact: {
    email: string;
  };
  nav: NavItem[];
  hero: {
    eyebrow: string;
    headlineLines: [string, string];
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    tagline: string;
    portraitSrc: string;
    portraitAlt: string;
    primaryCta: string;
    ctaTagline: string;
    tertiaryCta: string;
    floatingChips: [
      { label: string; sublabel: string },
      { label: string; sublabel: string },
    ];
    interactivePillars: HeroPillar[];
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    coinHighlight: {
      label: string;
      name: string;
      note: string;
    };
    posterSrc: string;
    posterAlt: string;
    posterCaption: string;
  };
  services: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: ServiceItem[];
  };
  story: {
    eyebrow: string;
    headline: string;
    beats: StoryBeat[];
    reachCounter: {
      value: number;
      suffix: string;
      label: string;
      sublabel: string;
    };
  };
  meetings: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: MeetingMoment[];
  };
  reach: {
    eyebrow: string;
    headline: string;
    internationalLabel: string;
    internationalHub: { name: string; x: number; y: number };
    international: LocationPoint[];
    statesLabel: string;
    states: LocationPoint[];
    districtsLabel: string;
    districts: LocationPoint[];
  };
  proof: {
    eyebrow: string;
    counterValue: number;
    counterSuffix: string;
    headline: string;
    // TODO: Replace placeholder testimonials with verified student/client quotes
    placeholderNote: string;
    testimonials: TestimonialItem[];
  };
  sessions: {
    eyebrow: string;
    headline: string;
    note: string;
    tiers: SessionTier[];
    faqs: FaqItem[];
  };
  booking: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    successTitle: string;
    successBody: string;
    bankDetails: {
      accountHolderName: string;
      accountNumber: string;
      bankName: string;
      branch: string;
      ifscCode: string;
    };
    topics: SessionTopic[];
    languages: SessionLanguage[];
    timeSlots: TimeSlot[];
  };
  socials: SocialLink[];
  footer: {
    disclaimer: string;
    copyright: string;
    credits: {
      label: string;
      href: string;
      kind: "website" | "instagram";
    }[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    wordmark: "Umasankar S",
    fullName: "Umasankar S",
    title: "Crypto Strategist & Mentor",
    metaTitle: "Umasankar S | Crypto Strategist & Mentor",
    metaDescription:
      "Crypto Strategist & Mentor in Madurai, Tamil Nadu — helping everyday people and business owners understand Bitcoin, Beldex, and digital business in plain Tamil and English.",
    // TODO: Update with final production domain when deployed
    siteUrl: "https://elevatewithumasankar.com",
    location: "Madurai, Tamil Nadu, India",
    // TODO: Add verified street / office address in Madurai
    fullAddress: "Madurai, Tamil Nadu, India · By Prior Appointment",
    // TODO: Confirm "Naveen" role from client brief (e.g., Operations / Outreach Coordinator)
    coordinatorNote: "Coordination Desk: Naveen (TODO: confirm role)",
    coinName: "BELDEX",
  },
  contact: {
    email: "elevatewithumasankar@gmail.com",
  },
  nav: [
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Topics", href: "#services", sectionId: "services" },
    { label: "Meetings", href: "#meetings", sectionId: "meetings" },
    { label: "Reach", href: "#reach", sectionId: "reach" },
    { label: "Sessions", href: "#sessions", sectionId: "sessions" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],
  hero: {
    eyebrow: "Crypto Strategist · Global Speaker",
    headlineLines: ["Understand crypto", "before you invest."],
    headlinePrefix: "Understand",
    headlineAccent: "Bitcoin & Beldex",
    headlineSuffix: "in plain language.",
    tagline:
      "Speaking across India, UAE, Sri Lanka, and Malaysia — guiding investors, business owners, and everyday learners through Bitcoin, altcoins (especially Beldex), and digital business with clarity.",
    // TODO: Replace /public/images/umashankar.png with studio cut-out PNG portrait
    portraitSrc: "/images/umashankar.png",
    portraitAlt: "Portrait of Umasankar S, Crypto Strategist and Mentor",
    primaryCta: "Book a 1:1 Call",
    ctaTagline:
      "1:1 Clarity Sessions · Tamil & English · Online & In-Person in Madurai",
    tertiaryCta: "Explore 1:1 Sessions",
    floatingChips: [
      { label: "5K+ people guided", sublabel: "Across India & abroad" },
      { label: "13K community", sublabel: "@elevatewithumasankar" },
    ],
    interactivePillars: [
      {
        id: "bitcoin",
        tabLabel: "Bitcoin",
        badge: "Core Foundation",
        headline: "How Bitcoin Actually Works",
        summary:
          "Understand fixed supply, market cycles, and keeping your wallet safe — explained step by step in Tamil or English.",
        metric: "100%",
        metricLabel: "Education-First",
        topic: "Bitcoin Fundamentals",
      },
      {
        id: "beldex",
        tabLabel: "BELDEX",
        badge: "Ecosystem Focus",
        headline: "Beldex Explained Clearly",
        summary:
          "Honest orientation into Beldex, its privacy-focused utility, how the community works, and how to onboard safely.",
        metric: "BELDEX",
        metricLabel: "Ecosystem Focus",
        topic: "Beldex Ecosystem",
      },
      {
        id: "global",
        tabLabel: "Business",
        badge: "Across Borders",
        headline: "Connecting Tamil Entrepreneurs",
        summary:
          "Practical conversations with business owners across 11 Tamil Nadu districts, 4 Indian states, UAE, Sri Lanka, and Malaysia.",
        metric: "5K+",
        metricLabel: "Community Reach",
        topic: "Business Mentorship",
      },
    ],
  },
  about: {
    eyebrow: "About Me",
    headline: "Global perspective. Grounded honesty.",
    paragraphs: [
      "Most people enter crypto chasing hype or short-term promises — and end up confused. As a crypto strategist and speaker, I work with founders, investors, and everyday learners across India and abroad to explain how Bitcoin, Beldex, and digital business actually work.",
      "I never collect funds or promise fixed returns. Instead, we go through your questions calmly, talk openly about both risks and opportunities, and help you make your own informed decisions.",
    ],
    coinHighlight: {
      label: "Beldex Community",
      name: "BELDEX — Privacy-Focused Coin",
      note: "In my seminars and 1:1 sessions, I walk learners through how Beldex works, what makes privacy coins different, and how to stay safe while exploring them.",
    },
    // TODO: Replace /public/images/poster.png with editorial speaking/mentorship photo
    posterSrc: "/images/poster.png",
    posterAlt: "Umasankar S editorial mentorship poster",
    posterCaption: "Global Keynotes · Seminars & 1:1 Advisory",
  },
  services: {
    eyebrow: "What We Cover Together",
    headline: "Pick what you want clarity on.",
    subtitle:
      "Click any topic below to see who it helps, what we talk through in plain words, and book a session directly for that subject.",
    items: [
      {
        id: "crypto-education",
        index: "01",
        title: "Crypto Basics for Beginners",
        description:
          "Starting from scratch in plain Tamil or English so you and your family never feel lost or misled.",
        whoFor: "First-time learners, students, and families",
        topicsCovered: [
          "How exchanges, wallets, and keys actually work",
          "How to spot fake schemes and scam promises",
          "Common mistakes new buyers make — and how to avoid them",
        ],
        backHeadline: "Learn before you spend a rupee",
        backNote:
          "Most beginners buy a coin first and learn how wallets work later. We flip that around — you understand custody, safety, and scam traps upfront.",
        topicValue: "Crypto Basics",
        icon: "education",
      },
      {
        id: "bitcoin-fundamentals",
        index: "02",
        title: "Bitcoin & Market Cycles",
        description:
          "Why Bitcoin has a fixed 21M limit, how bull and bear cycles move, and how to think patiently over years.",
        whoFor: "Long-term holders and serious learners",
        topicsCovered: [
          "Why Bitcoin behaves differently from short-term tokens",
          "Reading market cycles calmly without panic",
          "Self-custody habits to protect what you hold",
        ],
        backHeadline: "Why Bitcoin stands apart",
        backNote:
          "Only 21 million Bitcoin will ever exist. Instead of watching prices every hour, you learn how multi-year cycles move and how to store safely.",
        topicValue: "Bitcoin Fundamentals",
        icon: "bitcoin",
      },
      {
        id: "beldex-onboarding",
        index: "03",
        title: "Beldex Awareness & Walkthrough",
        description:
          "Clear, honest walkthrough of Beldex — its privacy-first purpose, ecosystem tools, and safe community onboarding.",
        whoFor: "Anyone exploring or holding Beldex",
        topicsCovered: [
          "How Beldex works and why privacy matters online",
          "Official ecosystem tools vs fake lookalike links",
          "Setting up safely and asking questions openly",
        ],
        backHeadline: "Inside the Beldex ecosystem",
        backNote:
          "Beldex focuses on digital privacy — from confidential transactions to BChat and BelNet. I walk you through official tools and real risks openly.",
        topicValue: "Beldex Ecosystem",
        icon: "beldex",
      },
      {
        id: "world-business",
        index: "04",
        title: "Digital Business & Community",
        description:
          "Practical guidance for business owners looking to understand global digital commerce and connect across regions.",
        whoFor: "Shop owners, traders, and diaspora founders",
        topicsCovered: [
          "Expanding mindset from local trade to digital markets",
          "Connecting with Tamil business circles in UAE, LK & MY",
          "Structuring time, learning, and team awareness",
        ],
        backHeadline: "Connecting beyond one town",
        backNote:
          "Whether you run a shop in Madurai or work in the UAE, digital commerce connects Tamil entrepreneurs globally — built on real skills, not hype.",
        topicValue: "Business Mentorship",
        icon: "global",
      },
    ],
  },
  story: {
    eyebrow: "My Journey",
    headline: "Why I started teaching — and why patience comes first.",
    beats: [
      {
        id: "uncle",
        step: "01",
        eyebrow: "2017 · School Days",
        headline: "My uncle introduced me to crypto.",
        body: "It started during my school days in 2017 when my uncle first introduced me to the crypto world and told me about Bitcoin. Back then, everything was brand new — we stepped in out of curiosity without knowing how to study the market.",
        takeaway:
          "Every journey begins with a spark — mine started with my uncle in 2017.",
        milestone: "2017 · First Introduction",
      },
      {
        id: "buy-btc",
        step: "02",
        eyebrow: "First Purchase",
        headline: "Bought 3 Bitcoin worth ₹70,000.",
        body: "Without studying or understanding how crypto cycles worked at the time, we bought 3 Bitcoin worth ₹70,000. Soon after buying, the market dropped and the value fell to ₹20,000 — shaking our confidence.",
        takeaway:
          "Buying without studying turns every normal market dip into panic.",
        milestone: "3 BTC · ₹70K → ₹20K",
      },
      {
        id: "sold-btc",
        step: "03",
        eyebrow: "The Hard Lesson",
        headline: "Lost patience and sold 2 coins.",
        body: "After 6 months, we lost patience and sold 2 of those Bitcoin. You already know how expensive Bitcoin became later — reaching tens of thousands of dollars per coin. That moment proved to me that patience is the real key.",
        takeaway:
          "Losing patience costs far more than any dip. Patience is the key.",
        milestone: "6 Months · Lesson in Patience",
      },
      {
        id: "lesson-beldex",
        step: "04",
        eyebrow: "Why I Teach Today",
        headline: "Don't make the mistake we did.",
        body: "Once I learned that patience and real research come first, I explored over 30,000+ crypto coins and found Beldex. Today I guide everyday learners and investors clearly so you study deeply and never repeat our mistake.",
        takeaway:
          "Out of 30,000+ crypto coins, research with clarity — and don't make the mistake we did.",
        milestone: "Beldex · Clarity Over Hype",
      },
    ],
    reachCounter: {
      value: 5000,
      suffix: "+",
      label: "People Reached",
      sublabel: "Through seminars, reels, and 1:1 conversations",
    },
  },
  meetings: {
    eyebrow: "Seminars & Field Sessions",
    headline: "In the room, answering real questions.",
    subtitle:
      "Photos from community seminars, leadership talks on Beldex and Bitcoin, and 1:1 preparation sessions. Click any photo to view it clearly.",
    items: [
      {
        id: "ecosystem-keynote",
        image: assests.images.speech2,
        title: "Speaking on Beldex Privacy & Ecosystem Benefits",
        category: "beldex",
        categoryLabel: "Beldex Seminar",
        location: "Madurai Seminar Hall",
        summary:
          "Walking attendees slide-by-slide through how Beldex works, comparing ecosystem benefits in simple everyday language.",
        highlightTag: "BELDEX · Talk",
        objectPosition: "center",
      },
      {
        id: "hall-seminar",
        image: assests.images.speech,
        title: "Full-Hall Bitcoin & Digital Business Seminar",
        category: "bitcoin",
        categoryLabel: "Bitcoin Seminar",
        location: "Tamil Nadu Community Meet",
        summary:
          "Open Q&A session with families, professionals, and local entrepreneurs covering Bitcoin fundamentals and safe practices.",
        highlightTag: "Bitcoin · Q&A",
        objectPosition: "center",
      },
      {
        id: "strategy-desk",
        image: assests.images.work,
        title: "Preparing Notes Before 1:1 Client Calls",
        category: "bitcoin",
        categoryLabel: "1:1 Prep",
        location: "Madurai Desk",
        summary:
          "Reviewing charts, basic checklists, and tailored answers before sitting down with online and in-person mentees.",
        highlightTag: "1:1 Prep",
        objectPosition: "center",
      },
      {
        id: "regional-summit",
        image: assests.images.me3,
        title: "Meeting Regional Business Circles",
        category: "beldex",
        categoryLabel: "Organization Meet",
        location: "Tamil Nadu",
        summary:
          "Working alongside local organizers across 11 districts to host grounded, transparent awareness meetings.",
        highlightTag: "District Meet",
        objectPosition: "top",
      },
      {
        id: "community-outreach",
        image: assests.images.me2,
        title: "Outreach Travel Across Tamil Nadu",
        category: "community",
        categoryLabel: "Community Tour",
        location: "Tamil Nadu Tour",
        summary:
          "Travelling between towns to meet learners in person and hear what everyday families actually struggle to understand.",
        highlightTag: "On the Road",
        objectPosition: "top",
      },
      {
        id: "leadership-circle",
        image: assests.images.me4,
        title: "Keynote & Community Leadership Session",
        category: "beldex",
        categoryLabel: "Beldex Seminar",
        location: "South India Chapter",
        summary:
          "Discussing privacy-first blockchain utility, long-term patience, and responsible community growth with regional leaders.",
        highlightTag: "BELDEX · Keynote",
        objectPosition: "center",
      },
      {
        id: "mentor-portrait",
        image: assests.images.me,
        title: "1:1 Strategy & Mentorship Sessions",
        category: "community",
        categoryLabel: "1:1 Mentorship",
        location: "Madurai & Online",
        summary:
          "Helping individuals, families, and founders build grounded crypto clarity across India, UAE, Sri Lanka, and Malaysia.",
        highlightTag: "1:1 Advisory",
        objectPosition: "top",
      },
    ],
  },
  reach: {
    eyebrow: "Where People Join From",
    headline: "Based in Madurai. Connected with Tamil communities worldwide.",
    internationalLabel: "Countries",
    internationalHub: { name: "Madurai, India", x: 205, y: 205 },
    international: [
      {
        name: "UAE",
        code: "AE",
        note: "Dubai & Abu Dhabi Tamil professionals",
        x: 78,
        y: 122,
      },
      {
        name: "Sri Lanka",
        code: "LK",
        note: "Learners & business owners",
        x: 238,
        y: 266,
      },
      {
        name: "Malaysia",
        code: "MY",
        note: "Diaspora community & calls",
        x: 344,
        y: 234,
      },
    ],
    statesLabel: "India · States",
    states: [
      {
        name: "Tamil Nadu",
        code: "TN",
        note: "11 active district circles led from Madurai",
        x: 222,
        y: 342,
        isHub: true,
      },
      {
        name: "Kerala",
        code: "KL",
        note: "Kochi, Kozhikode & online learners",
        x: 158,
        y: 356,
      },
      {
        name: "Karnataka",
        code: "KA",
        note: "Bengaluru & Mysuru working professionals",
        x: 162,
        y: 235,
      },
      {
        name: "Andhra Pradesh",
        code: "AP",
        note: "Tirupati, Vijayawada & Visakhapatnam",
        x: 254,
        y: 202,
      },
    ],
    districtsLabel: "Tamil Nadu · 11 Districts",
    districts: [
      {
        name: "Madurai",
        note: "Home Base & In-Person Meetings",
        x: 215,
        y: 345,
        isHub: true,
      },
      { name: "Dindigul", note: "Neighbouring Study Circle", x: 196, y: 318 },
      {
        name: "Coimbatore (CBE)",
        note: "Business & Textile Circle",
        x: 145,
        y: 288,
      },
      { name: "Erode", note: "Traders & Learners Group", x: 172, y: 274 },
      { name: "Karur", note: "Local Business Network", x: 204, y: 294 },
      { name: "Salem", note: "Northern TN Circle", x: 205, y: 256 },
      { name: "Trichy", note: "Central TN Chapter", x: 234, y: 298 },
      { name: "Sivaganga", note: "Southern Community Circle", x: 242, y: 356 },
      { name: "Theni", note: "Regional Learners", x: 184, y: 355 },
      { name: "Tirunelveli", note: "Southern Hub", x: 196, y: 404 },
      { name: "Kanyakumari", note: "Coastal Circle", x: 184, y: 432 },
    ],
  },
  proof: {
    eyebrow: "Community Voices",
    counterValue: 5000,
    counterSuffix: "+",
    headline: "people guided step by step.",
    placeholderNote:
      "Feedback shared by learners and business owners from Madurai, Coimbatore, Trichy, and Dubai.",
    testimonials: [
      {
        id: "t1",
        name: "Karthik R.",
        location: "Madurai, TN",
        sessionType: "Offline 1:1 Session",
        quote:
          "For the first time, someone explained Bitcoin and digital business in plain Tamil without rushing or making empty promises.",
      },
      {
        id: "t2",
        name: "Priya S.",
        location: "Coimbatore, TN",
        sessionType: "Online 1:1 Session",
        quote:
          "My family wanted clarity before exploring crypto. Umasankar S walked us through risks, fundamentals, and Beldex with patience.",
      },
      {
        id: "t3",
        name: "Arjun M.",
        location: "Dubai, UAE",
        sessionType: "Online 1:1 Session",
        quote:
          "Calm, honest guidance. No sales pressure at all — just straight answers to every doubt I had.",
      },
      {
        id: "t4",
        name: "Divya K.",
        location: "Trichy, TN",
        sessionType: "Offline 1:1 Session",
        quote:
          "He focuses on awareness first. You leave the session knowing what to study, what to avoid, and how to think carefully.",
      },
    ],
  },
  sessions: {
    eyebrow: "1:1 Personal Sessions",
    headline: "Have questions? Let's sit down and talk clearly.",
    note: "100% educational. No investment pooling, no fund handling, no false promises.",
    tiers: [
      {
        id: "online",
        badge: "Video Call · Anywhere",
        title: "Online 1:1 Session",
        price: "₹599",
        highlight: "Clarity First",
        highlightSub: "Live 1:1 guidance",
        duration: "45 min video call",
        description:
          "Speak one-to-one on video call from anywhere in India, UAE, Sri Lanka, or Malaysia — in Tamil or English.",
        highlights: [
          "Bitcoin & crypto basics explained from scratch",
          "Beldex awareness & safe setup walkthrough",
          "Open Q&A for all your personal doubts",
        ],
        ctaLabel: "Book Online 1:1",
      },
      {
        id: "offline",
        badge: "In Person · Madurai",
        title: "Offline 1:1 Session",
        price: "₹999",
        highlight: "Deep Strategy",
        highlightSub: "Personal table talk",
        duration: "60 min face-to-face",
        description:
          "Meet in person in Madurai for a focused sit-down — ideal for business owners, families, or deeper strategy talks.",
        highlights: [
          "Unrushed face-to-face discussion in Madurai",
          "Deep-dive on Bitcoin, Beldex & digital business",
          "Clear checklist of next steps to study safely",
        ],
        ctaLabel: "Book In-Person 1:1",
      },
    ],
    faqs: [
      {
        id: "faq-beginner",
        question: "Do I need any prior crypto knowledge before booking?",
        answer:
          "Not at all. Most people who book with me are complete beginners or business owners hearing about Bitcoin and Beldex for the first time. We start at your pace.",
      },
      {
        id: "faq-money",
        question: "Will you manage my money or give guaranteed profit tips?",
        answer:
          "Never. My sessions are strictly for education and clarity. I never collect investment funds, never ask for wallet passwords/seed phrases, and never promise fixed returns.",
      },
      {
        id: "faq-language",
        question: "Can we talk in Tamil, and can my family join the call?",
        answer:
          "Yes — you can choose Tamil, English, or both. Family members or business partners are welcome to sit in on your 1:1 session so everyone has the same clarity.",
      },
      {
        id: "faq-booking",
        question: "How does booking work after I fill the form?",
        answer:
          "Once you fill in your details, transfer the session fee, attach your payment receipt, and submit, your booking is logged immediately and you will receive a confirmation email while we verify your payment.",
      },
    ],
  },
  booking: {
    eyebrow: "Book Your Time",
    headline: "Tell me what you want to learn.",
    subtitle:
      "Pick your format, topic, and language, transfer the session fee, and attach your payment receipt below. A confirmation email will be sent right after submission.",
    successTitle: "Thank you! Booking received.",
    successBody:
      "Thank you for submitting your booking. We will check your payment and details, and reach out to you soon. Thanks!",
    bankDetails: {
      accountHolderName: "UMASANKAR",
      accountNumber: "110062866106",
      bankName: "Canara Bank",
      branch: "P & T Nagar, Madurai",
      ifscCode: "CNRB0003054",
    },
    topics: [
      "Crypto Basics",
      "Bitcoin Fundamentals",
      "Beldex Ecosystem",
      "Business Mentorship",
    ],
    languages: ["Tamil", "English", "Tamil & English"],
    timeSlots: [
      "Morning (10 AM – 1 PM)",
      "Afternoon (2 PM – 5 PM)",
      "Evening (6 PM – 9 PM)",
    ],
  },
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@elevatewithumasankar",
      href: "https://www.instagram.com/elevatewithumasankar",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "Umasankar S Official",
      // TODO: Replace with verified YouTube channel URL
      href: "https://www.youtube.com/@elevatewithumasankar",
      isPlaceholder: true,
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "@elevatewithuma",
      // TODO: Replace with verified X/Twitter profile URL
      href: "https://x.com/elevatewithuma",
      isPlaceholder: true,
    },
    {
      id: "email",
      label: "Email Desk",
      handle: "elevatewithumasankar@gmail.com",
      href: "mailto:elevatewithumasankar@gmail.com",
    },
  ],
  footer: {
    disclaimer:
      "Cryptocurrency involves risk. Sessions and content are strictly for education and awareness — not financial advice, and never guaranteed returns.",
    copyright: `© ${new Date().getFullYear()} Umasankar S. All rights reserved.`,
    credits: [
      {
        label: "www.naveenkumar.site",
        href: "https://www.naveenkumar.site",
        kind: "website",
      },
      {
        label: "nk_freaky",
        href: "https://www.instagram.com/nk_freaky",
        kind: "instagram",
      },
    ],
  },
};
