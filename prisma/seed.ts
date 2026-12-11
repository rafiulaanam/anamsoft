import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SERVICE_SLUG = "website-packages";

const SERVICE_INPUT = {
  title: "Website Packages",
  slug: SERVICE_SLUG,
  shortDescription:
    "Transparent, fixed-price website packages for small businesses, studios and local services.",
  description:
    "A dedicated catalog of website packages that keeps pricing clear for visitors and mirrors the admin-controlled landing section.",
  isActive: true,
};

const PACKAGE_IDS = {
  starterPresence: "pkg_starter_presence",
  bookingReady: "pkg_booking_ready",
  premiumSalon: "pkg_premium_business",
} as const;

type SeedPackage = {
  id: string;
  title: string;
  priceFrom: number;
  currency: string;
  badge: string | null;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  sortOrder: number;
  isFeaturedOnLanding: boolean;
  isRecommended: boolean;
  isActive: boolean;
};

const packages: SeedPackage[] = [
  {
    id: PACKAGE_IDS.starterPresence,
    title: "Starter Presence",
    priceFrom: 399,
    currency: "EUR",
    badge: null,
    description:
      "Perfect for new businesses that need a clean, credible website to look professional online.",
    features: [
      "1–3 pages (Home, Services, Contact)",
      "Mobile-friendly design",
      "Basic SEO setup",
      "Contact form or WhatsApp link",
      "Launch support",
    ],
    ctaLabel: "Book a free call",
    ctaHref: "#contact",
    sortOrder: 1,
    isFeaturedOnLanding: true,
    isRecommended: false,
    isActive: true,
  },
  {
    id: PACKAGE_IDS.bookingReady,
    title: "Booking-Ready Website",
    priceFrom: 699,
    currency: "EUR",
    badge: "Most popular",
    description:
      "Best for businesses that want more enquiries and bookings from Google, Instagram and returning customers.",
    features: [
      "4–6 pages (Home, Services, Prices, Gallery, About, Contact)",
      "Conversion-focused layout (clear buttons and flows)",
      "Booking or enquiry integration (Calendly, Fresha, WhatsApp)",
      "Conversion-focused copy and structure",
      "Basic on-page SEO (title, meta, headings)",
      "Training call on how to use the site",
    ],
    ctaLabel: "Most popular — book a free call",
    ctaHref: "#contact",
    sortOrder: 2,
    isFeaturedOnLanding: true,
    isRecommended: true,
    isActive: true,
  },
  {
    id: PACKAGE_IDS.premiumSalon,
    title: "Premium Business Website",
    priceFrom: 1199,
    currency: "EUR",
    badge: null,
    description:
      "For established brands or multi-location teams that need a custom design and extra integrations.",
    features: [
      "Custom-designed pages (up to 10 pages)",
      "Multi-location or multi-language support",
      "Advanced gallery / portfolio",
      "Blog or news section (optional)",
      "Priority support for the first 3 months",
      "Option to add ongoing maintenance (monthly)",
    ],
    ctaLabel: "Talk about a custom project",
    ctaHref: "#contact",
    sortOrder: 3,
    isFeaturedOnLanding: true,
    isRecommended: false,
    isActive: true,
  },
] as const;

const SITE_CONFIG = {
  heroTitle: "Websites that win you customers",
  heroSubtitle:
    "AnamSoft builds fast, modern websites for small businesses, studios and local services — so you look credible online and turn visitors into enquiries.",
  email: "hello@anamsoft.com",
  whatsapp: "+370 611 04553",
  heroPrimaryCtaLabel: "Get a 2-minute estimate",
  heroPrimaryCtaLink: "#estimate",
  heroSecondaryCtaLabel: "Book a 20-min consultation",
  heroSecondaryCtaLink: "#consultation",
};

type SeedTemplate = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  techStack: string[];
  priceFrom: number | null;
  currency: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
};

const templates: SeedTemplate[] = [
  {
    id: "tpl_salon_spa",
    title: "Glow — Salon & Spa",
    slug: "glow-salon-spa",
    category: "Salon & Spa",
    summary:
      "An elegant booking-first site for salons, nail bars and spas with service menus and online booking.",
    description:
      "Glow is built for appointment-led businesses. It pairs a calm, premium visual style with a services menu, price list, therapist profiles and a booking flow that works on the phone you already use. Perfect for studios that want more bookings without chasing them.",
    features: [
      "Services & price list pages",
      "Booking or enquiry integration",
      "Therapist / team profiles",
      "Gallery with before & after shots",
      "Google Maps + directions",
      "Contact and WhatsApp shortcuts",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    priceFrom: 699,
    currency: "EUR",
    isFeatured: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    id: "tpl_studio_portfolio",
    title: "Muse — Creative Portfolio",
    slug: "muse-creative-portfolio",
    category: "Portfolio",
    summary:
      "A minimal, image-led portfolio for designers, photographers and makers who sell the work.",
    description:
      "Muse puts the work first. Full-bleed project pages, a tight typographic system, subtle motion on scroll and a contact flow that never gets in the way of the images. Built to be edited by you without touching code.",
    features: [
      "Full-bleed project pages",
      "Case study storytelling",
      "Scroll-triggered motion",
      "Testimonials and client list",
      "Enquiry form with budget field",
      "Lightweight, fast on mobile data",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    priceFrom: 599,
    currency: "EUR",
    isFeatured: true,
    isPublished: true,
    sortOrder: 2,
  },
  {
    id: "tpl_local_service",
    title: "Anchor — Local Service",
    slug: "anchor-local-service",
    category: "Local Service",
    summary:
      "A trust-first website for trades, clinics and local teams that need calls and quotes fast.",
    description:
      "Anchor is designed around one job: turning local search traffic into booked jobs. Big phone buttons, service areas, review proof, licence numbers and a quote request that captures the job details you actually need.",
    features: [
      "Click-to-call buttons everywhere",
      "Service area pages",
      "Review and trust proof",
      "Quote request form",
      "Team, licences and insurance info",
      "Local SEO foundations",
    ],
    techStack: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    priceFrom: 649,
    currency: "EUR",
    isFeatured: true,
    isPublished: true,
    sortOrder: 3,
  },
  {
    id: "tpl_restaurant",
    title: "Savour — Restaurant & Café",
    slug: "savour-restaurant-cafe",
    category: "Restaurant",
    summary:
      "A warm, appetite-led site for restaurants and cafés with menus, hours and table bookings.",
    description:
      "Savour leads with food. Menus that read well on a phone, opening hours that are impossible to misread, an events section and a table-booking hand-off that takes seconds. Includes a location block for every venue.",
    features: [
      "Digital menu pages",
      "Opening hours & holidays",
      "Table reservation hand-off",
      "Events and specials",
      "Multi-location support",
      "Menu QR code",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    priceFrom: 749,
    currency: "EUR",
    isFeatured: false,
    isPublished: true,
    sortOrder: 4,
  },
  {
    id: "tpl_wellness",
    title: "Still — Wellness & Fitness",
    slug: "still-wellness-fitness",
    category: "Wellness & Fitness",
    summary:
      "A class-led site for studios and coaches with schedules, plans and membership enquiries.",
    description:
      "Still sells memberships before it sells classes. Clear plan comparison, class timetable, coach bios and an enquiry flow that matches people to the right membership.",
    features: [
      "Class timetable",
      "Membership plan comparison",
      "Coach / instructor bios",
      "Trial class booking",
      "Progress or testimonial section",
      "Mobile-first timetable views",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    priceFrom: 699,
    currency: "EUR",
    isFeatured: false,
    isPublished: true,
    sortOrder: 5,
  },
  {
    id: "tpl_shop",
    title: "Boutique — Small Shop",
    slug: "boutique-small-shop",
    category: "E-commerce",
    summary:
      "A tidy storefront for small brands selling a focused range of products.",
    description:
      "Boutique is a focused storefront: a tight product grid, plain-language product pages and a checkout that does not fight the customer. Ideal for brands with fewer than fifty products.",
    features: [
      "Product grid & product pages",
      "Categories and filtering",
      "Cart and checkout",
      "Shipping & returns pages",
      "Instagram lookbook block",
      "Analytics-ready structure",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Stripe"],
    priceFrom: 999,
    currency: "EUR",
    isFeatured: false,
    isPublished: true,
    sortOrder: 6,
  },
] as const;

const caseStudies = [
  {
    id: "case_lumen_studio",
    slug: "lumen-studio",
    title: "Lumen Studio",
    industryLabel: "Beauty & Wellness",
    summary:
      "A booking-first rebuild that doubled online enquiries in the first two months.",
    body: "Lumen came to us with a tired brochure site and no online bookings. We rebuilt the site around a services menu, a clear price list and a booking flow that matches how their clients actually book — by phone on the way to an appointment. The new site loads in under a second on mobile data and the enquiry form asks only three questions.",
    clientName: "Lumen Studio",
    services: ["Website design", "Next.js build", "Booking flow", "SEO setup"],
    results: ["+118% online enquiries", "0.9s mobile load time", "Top-3 local pack ranking"],
    gallery: [],
    order: 1,
    isPublished: true,
  },
  {
    id: "case_northline_trades",
    slug: "northline-trades",
    title: "Northline Trades",
    industryLabel: "Local Service",
    summary:
      "A trust-first site that turned Google traffic into booked jobs for a regional trades team.",
    body: "Northline were invisible in local search and losing calls to competitors with newer sites. We built a service-area site with click-to-call actions, licence proof and a quote form that captures job details. Traffic from organic search grew steadily over the first quarter and call volume doubled.",
    clientName: "Northline Trades",
    services: ["Local SEO", "Website design", "Copywriting"],
    results: ["2x calls from search", "+64% organic sessions", "12 service-area pages"],
    gallery: [],
    order: 2,
    isPublished: true,
  },
] as const;

const portfolioItems = [
  {
    id: "pf_glow_live",
    slug: "glow-live",
    title: "Glow — live build",
    type: "Template",
    description: "The live deployment of the Glow salon template with booking enabled.",
    isDemo: true,
    isPublished: true,
  },
  {
    id: "pf_muse_live",
    slug: "muse-live",
    title: "Muse — live build",
    type: "Template",
    description: "The live deployment of the Muse portfolio template.",
    isDemo: true,
    isPublished: true,
  },
  {
    id: "case_study_lumen",
    slug: "lumen-studio-preview",
    title: "Lumen Studio",
    type: "Case study",
    description: "Full case study for a booking-first salon website rebuild.",
    isDemo: false,
    isPublished: true,
  },
] as const;

const faqs = [
  {
    id: "faq_timeline",
    question: "How long does a website take?",
    answer:
      "A focused 4–6 page site is usually live in 2–3 weeks from kickoff, depending on how fast content and approvals come back. Larger projects with e-commerce or multi-language run 4–6 weeks.",
    isPublished: true,
  },
  {
    id: "faq_price",
    question: "What does a website cost?",
    answer:
      "Packages start at €399 and go up depending on pages, integrations and how much custom design is involved. You always get the fixed price before we start.",
    isPublished: true,
  },
  {
    id: "faq_ownership",
    question: "Who owns the website when it is done?",
    answer:
      "You do. Domain, hosting, code and content are yours from day one — there is no lock-in and no monthly fee unless you want ongoing care.",
    isPublished: true,
  },
  {
    id: "faq_content",
    question: "Do you write the copy and take the photos?",
    answer:
      "We write the website copy as part of the build and can help with structure and messaging. Photography and logo work can be added on, or you can send us your own assets.",
    isPublished: true,
  },
  {
    id: "faq_booking",
    question: "Can it integrate with my booking or payments tools?",
    answer:
      "Yes. We connect the tools you already use — Calendly, Fresha, Treatwell, Stripe, WhatsApp links — so nothing changes for your customers.",
    isPublished: true,
  },
  {
    id: "faq_care",
    question: "Do you offer support after launch?",
    answer:
      "Every project includes a launch support window. After that you can book ongoing monthly care for updates, hosting and small changes.",
    isPublished: true,
  },
] as const;

const testimonials = [
  {
    id: "ts_lumen",
    name: "Marta, Lumen Studio",
    subtitle: "Beauty salon, Vilnius",
    quote:
      "We went from a page nobody could find to enquiries arriving every week. The process was calm and clear the whole way.",
    rating: 5,
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: "ts_northline",
    name: "Tomas, Northline Trades",
    subtitle: "Local service business",
    quote:
      "Calls started coming in the first week. They explained everything in plain language and handed over a site we can update ourselves.",
    rating: 5,
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: "ts_anonymous",
    name: "Elena, Still Wellness",
    subtitle: "Fitness studio, Kaunas",
    quote:
      "Our class timetable finally looks professional on a phone. The site feels like us, not like a template.",
    rating: 5,
    sortOrder: 3,
    isPublished: true,
  },
] as const;

async function seedAdminUser() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@anamsoft.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "anamsoft-admin";

  await prisma.user.upsert({
    where: { email },
    update: {
      role: "ADMIN",
      emailVerified: new Date(),
      hashedPassword: await bcrypt.hash(password, 10),
    },
    create: {
      email,
      name: "AnamSoft Admin",
      role: "ADMIN",
      emailVerified: new Date(),
      hashedPassword: await bcrypt.hash(password, 10),
    },
  });
}

async function main() {
  const service = await prisma.service.upsert({
    where: { slug: SERVICE_SLUG },
    update: SERVICE_INPUT,
    create: SERVICE_INPUT,
  });

  for (const pkg of packages) {
    await prisma.servicePackage.upsert({
      where: { id: pkg.id },
      update: {
        serviceId: service.id,
        title: pkg.title,
        priceFrom: pkg.priceFrom,
        currency: pkg.currency,
        description: pkg.description,
        features: pkg.features,
        badge: pkg.badge,
        ctaLabel: pkg.ctaLabel,
        ctaHref: pkg.ctaHref,
        sortOrder: pkg.sortOrder,
        isFeaturedOnLanding: pkg.isFeaturedOnLanding,
        isRecommended: pkg.isRecommended,
        isActive: pkg.isActive,
      },
      create: {
        id: pkg.id,
        serviceId: service.id,
        title: pkg.title,
        priceFrom: pkg.priceFrom,
        currency: pkg.currency,
        description: pkg.description,
        features: pkg.features,
        badge: pkg.badge,
        ctaLabel: pkg.ctaLabel,
        ctaHref: pkg.ctaHref,
        sortOrder: pkg.sortOrder,
        isFeaturedOnLanding: pkg.isFeaturedOnLanding,
        isRecommended: pkg.isRecommended,
        isActive: pkg.isActive,
      },
    });
  }

  await prisma.siteConfig.upsert({
    where: { id: "site_config_default" },
    update: SITE_CONFIG,
    create: { id: "site_config_default", ...SITE_CONFIG },
  });

  for (const tpl of templates) {
    await prisma.websiteTemplate.upsert({
      where: { slug: tpl.slug },
      update: {
        title: tpl.title,
        category: tpl.category,
        summary: tpl.summary,
        description: tpl.description,
        features: [...tpl.features],
        techStack: [...tpl.techStack],
        priceFrom: tpl.priceFrom,
        currency: tpl.currency,
        isFeatured: tpl.isFeatured,
        isPublished: tpl.isPublished,
        sortOrder: tpl.sortOrder,
      },
      create: {
        id: tpl.id,
        title: tpl.title,
        slug: tpl.slug,
        category: tpl.category,
        summary: tpl.summary,
        description: tpl.description,
        features: [...tpl.features],
        techStack: [...tpl.techStack],
        priceFrom: tpl.priceFrom,
        currency: tpl.currency,
        isFeatured: tpl.isFeatured,
        isPublished: tpl.isPublished,
        sortOrder: tpl.sortOrder,
      },
    });
  }

  for (const cs of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: cs.slug },
      update: {
        title: cs.title,
        industryLabel: cs.industryLabel,
        summary: cs.summary,
        body: cs.body,
        clientName: cs.clientName,
        services: [...cs.services],
        results: [...cs.results],
        gallery: [...cs.gallery],
        order: cs.order,
        isPublished: cs.isPublished,
      },
      create: {
        id: cs.id,
        slug: cs.slug,
        title: cs.title,
        industryLabel: cs.industryLabel,
        summary: cs.summary,
        body: cs.body,
        clientName: cs.clientName,
        services: [...cs.services],
        results: [...cs.results],
        gallery: [...cs.gallery],
        order: cs.order,
        isPublished: cs.isPublished,
      },
    });
  }

  for (const item of portfolioItems) {
    await prisma.portfolioItem.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        type: item.type,
        description: item.description,
        isDemo: item.isDemo,
        isPublished: item.isPublished,
      },
      create: {
        id: item.id,
        slug: item.slug,
        title: item.title,
        type: item.type,
        description: item.description,
        isDemo: item.isDemo,
        isPublished: item.isPublished,
      },
    });
  }

  for (const faq of faqs) {
    await prisma.faq.upsert({
      where: { id: faq.id },
      update: {
        question: faq.question,
        answer: faq.answer,
        isPublished: faq.isPublished,
      },
      create: { ...faq },
    });
  }

  for (const t of testimonials) {
    await prisma.testimonial.upsert({
      where: { id: t.id },
      update: {
        name: t.name,
        subtitle: t.subtitle,
        quote: t.quote,
        rating: t.rating,
        sortOrder: t.sortOrder,
        isPublished: t.isPublished,
      },
      create: { ...t },
    });
  }

  await seedAdminUser();

  console.log("Seed complete: service, packages, site config, templates, case studies, portfolio, faqs, testimonials, admin user.");
}

main()
  .catch((error) => {
    console.error("Seed failed", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
