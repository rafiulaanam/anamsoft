import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LocalBusinessSchema } from "@/components/seo/local-business-schema";
import { CalendarClock, Palette, Sparkles, Workflow, ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/sections/contact-section";
import { Navbar } from "@/components/navbar";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProjectEstimatorWizard } from "@/components/sections/project-estimator-wizard";
import { ConsultationBookingSection } from "@/components/sections/consultation-booking-section";
import { TemplatesShowcase } from "@/components/sections/templates-showcase";
import { Reveal } from "@/components/motion/reveal";
import type { PortfolioItem, Service } from "@prisma/client";
import {
  getSiteConfig,
  getPublishedServices,
  getPublishedPortfolioItems,
  getPublishedTestimonials,
  getPublishedFaqs,
} from "@/lib/content/public";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const steps = [
  {
    title: "Quick call or chat",
    desc: "We talk about your business, your customers and what the website should actually do for you.",
    icon: CalendarClock,
  },
  {
    title: "Content & structure",
    desc: "We organise your services, prices and proof into a clear structure that people can scan.",
    icon: Workflow,
  },
  {
    title: "Design & build",
    desc: "We design and build a fast, mobile-first website that looks like your brand — not a template.",
    icon: Palette,
  },
  {
    title: "Launch & support",
    desc: "We publish on your domain, connect your tools, and stay available for updates after launch.",
    icon: Sparkles,
  },
];

const HERO_FALLBACK = {
  title: "Websites that win you customers",
  subtitle:
    "Fast, modern websites for small businesses, studios and local services — designed to look credible and turn visitors into enquiries.",
  primaryLabel: "Get a 2-minute estimate",
  primaryLink: "#estimate",
  secondaryLabel: "Book a 20-min consultation",
  secondaryLink: "#consultation",
};

const CLIENTS = [
  "Glow Studio",
  "Northline Trades",
  "Still Wellness",
  "Savour Kitchen",
  "Muse Photo",
  "Boutique Noma",
  "Anchor Clinic",
  "Field & Forge",
];

export default async function HomePage() {
  const year = new Date().getFullYear();

  let siteConfig = null;
  try {
    siteConfig = await getSiteConfig();
  } catch (error) {
    console.error("Failed to load site config", error);
  }

  const email = siteConfig?.email ?? "hello@anamsoft.com";
  const whatsapp = siteConfig?.whatsapp ?? "+37061104553";

  let services: Service[] = [];
  try {
    services = await getPublishedServices();
  } catch (error) {
    console.error("Failed to load services", error);
  }

  let portfolioItems: PortfolioItem[] = [];
  try {
    portfolioItems = await getPublishedPortfolioItems();
  } catch (error) {
    console.error("Failed to load portfolio items", error);
  }

  let testimonialsData: Awaited<ReturnType<typeof getPublishedTestimonials>> = [];
  try {
    testimonialsData = await getPublishedTestimonials();
  } catch (error) {
    console.error("Failed to load testimonials", error);
  }

  let faqItems: { id: string; question: string; answer: string }[] = [];
  try {
    const faqs = await getPublishedFaqs();
    faqItems = faqs.map((faq) => ({
      id: faq.id,
      question: faq.question,
      answer: faq.answer,
    }));
  } catch (error) {
    console.error("Failed to load FAQs", error);
  }

  const heroTitle = siteConfig?.heroTitle ?? HERO_FALLBACK.title;
  const heroSubtitle = siteConfig?.heroSubtitle ?? HERO_FALLBACK.subtitle;
  const heroPrimaryCtaLabel = siteConfig?.heroPrimaryCtaLabel ?? HERO_FALLBACK.primaryLabel;
  const heroPrimaryCtaLink = siteConfig?.heroPrimaryCtaLink ?? HERO_FALLBACK.primaryLink;
  const heroSecondaryCtaLabel = siteConfig?.heroSecondaryCtaLabel ?? HERO_FALLBACK.secondaryLabel;
  const heroSecondaryCtaLink = siteConfig?.heroSecondaryCtaLink ?? HERO_FALLBACK.secondaryLink;
  const serviceOptions = services.map((svc) => ({ id: svc.id, label: svc.title }));

  return (
    <main className="min-h-screen bg-blush-50">
      <div className="absolute inset-0 -z-10 gradient-blob" aria-hidden />

      <Navbar />
      <LocalBusinessSchema
        name="Anam Soft"
        url="https://anamsoft.com"
        telephone={siteConfig?.whatsapp ?? "+370 611 04553"}
        email={siteConfig?.email ?? "hello@anamsoft.com"
        }
        address={{
          streetAddress: "Vilnius",
          addressLocality: "Vilnius",
          addressRegion: "Vilnius County",
          postalCode: "LT-00000",
          addressCountry: "LT",
        }}
      />

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-white/60 bg-gradient-to-br from-white via-blush-50 to-blush-100"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-blush-300/50 to-purple-200/40 blur-3xl float-slow"
          aria-hidden
        />

        <div className="section-shell max-w-6xl py-14 sm:py-20 lg:py-28 grid gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] items-start">
          <div className="space-y-5">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 sm:text-sm sm:tracking-[0.5em]">
                Web design studio · Vilnius
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-[2.125rem] leading-tight font-semibold text-slate-900 sm:text-5xl lg:text-6xl">
                {heroTitle}{" "}
                <span className="text-gradient">online</span>
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <p className="text-base leading-relaxed text-slate-700 max-w-2xl sm:text-lg">{heroSubtitle}</p>
            </Reveal>
            <Reveal delay={200}>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button size="lg" className="w-full shadow-soft hover:shadow-lg group sm:w-auto" asChild>
                  <a href={heroPrimaryCtaLink}>
                    {heroPrimaryCtaLabel}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-slate-200 text-slate-700 hover:border-blush-200 hover:text-blush-700 sm:w-auto"
                  asChild
                >
                  <a href={heroSecondaryCtaLink}>{heroSecondaryCtaLabel}</a>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <p className="text-xs text-slate-500">No commitment • Reply within 24h</p>
            </Reveal>
            <Reveal delay={280}>
              <p className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
                <svg
                  aria-label="WhatsApp"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  className="h-4 w-4 fill-current text-blush-600"
                >
                  <path d="M16 3C9.372 3 4 8.373 4 15.003c0 2.565.77 4.956 2.09 6.95L4 29l7.224-2.04A11.91 11.91 0 0 0 16 27c6.628 0 12-5.373 12-11.997C28 8.373 22.628 3 16 3Zm0 22.195c-1.85 0-3.584-.506-5.07-1.383l-.363-.216-4.287 1.21 1.198-4.183-.236-.383A8.78 8.78 0 0 1 7.805 8.83 8.713 8.713 0 0 1 16 7.195c4.792 0 8.688 3.884 8.688 8.64 0 4.755-3.896 8.66-8.688 8.66Zm4.934-6.482c-.268-.134-1.587-.782-1.834-.87-.247-.089-.427-.134-.606.134-.178.268-.695.87-.852 1.05-.156.178-.313.202-.58.067-.268-.134-1.132-.416-2.157-1.327-.798-.71-1.336-1.587-1.494-1.855-.156-.268-.017-.413.118-.547.122-.121.268-.313.402-.47.134-.156.178-.268.268-.446.089-.178.045-.335-.022-.47-.067-.134-.606-1.465-.83-2.01-.218-.524-.441-.453-.606-.46h-.52c-.178 0-.47.067-.717.335-.247.268-.94.922-.94 2.247 0 1.324.961 2.604 1.095 2.784.134.178 1.891 2.887 4.587 4.044 2.698 1.157 2.698.77 3.184.722.487-.045 1.585-.645 1.81-1.268.223-.623.223-1.157.156-1.268-.067-.112-.245-.178-.513-.313Z" />
                </svg>
                <a
                  className="font-semibold text-blush-700 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blush-200"
                  href={`https://wa.me/${(siteConfig?.whatsapp ?? "+370 611 04553").replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Prefer WhatsApp? Message me
                </a>
              </p>
            </Reveal>
            <Reveal delay={320}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-[0.75rem] text-slate-500">
                <span className="font-semibold text-slate-700">Based in Vilnius</span>
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-blush-500" aria-hidden />
                  Mobile-first
                </span>
                <span aria-hidden>•</span>
                <span>SEO basics</span>
                <span aria-hidden>•</span>
                <span>Booking &amp; payment integrations</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} direction="right">
            <div className="relative">
              <div
                className="absolute -left-12 -top-10 h-36 w-36 rounded-full bg-blush-300/40 blur-3xl float-slow"
                aria-hidden
              />
              <Card className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/90 shadow-2xl hover-lift">
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-base font-semibold text-slate-900 sm:text-lg">
                      Client preview
                    </CardTitle>
                    <Badge variant="outline" className="border-slate-200 text-blush-700">
                      Enquiries +32%
                    </Badge>
                  </div>
                  <CardDescription className="text-xs text-slate-500">
                    Local service client · 30-day launch
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-4 pb-6">
                  <div className="space-y-3 rounded-[24px] border border-slate-100 bg-white p-4 shadow-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.4em] text-slate-400">Preview</span>
                      <span className="text-[0.65rem] text-slate-500">Live demo</span>
                    </div>
                    <div className="h-40 w-full rounded-[20px] border border-slate-200 bg-gradient-to-br from-pink-500/60 via-blush-300/50 to-slate-900/60 shadow-inner">
                      <div className="flex h-full items-center justify-center text-center text-sm text-white/90">
                        <span>Real client site mockup</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl border border-slate-100 bg-white px-3 py-3 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        Conversion rate
                      </p>
                      <p className="text-xl font-semibold text-slate-900">+18%</p>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-white px-3 py-3 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Speed</p>
                      <p className="text-xl font-semibold text-slate-900">1.3s load</p>
                    </div>
                  </div>
                  <p className="text-[0.65rem] text-slate-500">
                    Example result • varies by client • see case study
                  </p>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blush-700 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blush-200"
                  >
                    View case studies
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trusted by */}
      <section className="border-b border-white/60 bg-white/80">
        <div className="section-shell max-w-6xl py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Reveal>
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blush-50 text-blush-600">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <span>Trusted by small businesses across Lithuania</span>
              </div>
            </Reveal>

            <Reveal delay={80} direction="left">
              <div className="marquee lg:max-w-3xl" aria-hidden>
                <div className="marquee-track">
                  {[...CLIENTS, ...CLIENTS].map((label, index) => (
                    <div
                      key={`${label}-${index}`}
                      className="mx-4 flex h-8 items-center text-sm font-semibold text-slate-500 transition hover:text-slate-900"
                    >
                      <span className="mr-2 h-[24px] w-[1px] bg-slate-200 opacity-50" />
                      <span className="whitespace-nowrap text-[0.85rem] opacity-70">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
          <p className="mt-4 text-[0.75rem] text-slate-500">
            Average launch: 30 days • Mobile-first • Booking integrations ready
          </p>
        </div>
      </section>

      <TemplatesShowcase limit={3} />

      <PricingSection />

      <ProjectEstimatorWizard />

      <ConsultationBookingSection />

      {/* Process */}
      <section id="process" className="section-shell max-w-5xl py-16 md:py-20 space-y-6">
        <Reveal>
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900">
              A simple 4-step process
            </h2>
            <p className="text-slate-600">
              Clear steps from the first call to launch and ongoing support.
            </p>
          </div>
        </Reveal>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 80}>
              <div className="relative flex gap-4">
                <div className="flex flex-col items-center">
                  <Badge className="bg-blush-100 text-blush-700">Step {index + 1}</Badge>
                  {index < steps.length - 1 && (
                    <div className="h-full w-px bg-gradient-to-b from-blush-200 to-slate-200 flex-1" />
                  )}
                </div>
                <Card className="flex-1 hover-lift">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blush-100 to-purple-100 text-blush-700 flex items-center justify-center">
                      <step.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">{step.desc}</CardContent>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="portfolio" className="section-shell max-w-6xl py-16 md:py-20 space-y-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 space-y-3">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900">Recent work</h2>
              <p className="text-slate-600">
                Selected projects for studios, local services and growing brands.
              </p>
            </div>
            <Button variant="outline" className="group" asChild>
              <Link href="/portfolio">
                See all work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Reveal>

        {portfolioItems.length === 0 ? (
          <Reveal>
            <p className="text-sm text-slate-600">
              Case studies will appear here as soon as they are published in the admin.
            </p>
          </Reveal>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.slice(0, 3).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <Card className="relative h-full overflow-hidden hover-lift shine">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-white via-white to-blush-50"
                    aria-hidden
                  />
                  <div className="relative p-5 space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-blush-100 text-blush-700 px-3 py-1 text-xs font-semibold">
                      {item.type}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-blush-100 bg-blush-50">
                      {item.imageUrl ? (
                        <div
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url(${item.imageUrl})` }}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.4em] text-blush-500">
                          Image coming soon
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent" />
                    </div>
                    <Button variant="outline" size="sm" className="hover:-translate-y-[1px]" asChild>
                      <a href="#contact">Talk about a similar project</a>
                    </Button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section className="section-shell max-w-5xl py-16 md:py-20 space-y-6">
        <Reveal>
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900">What clients say</h2>
            <p className="text-slate-600">A few words from the teams we build for.</p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.length === 0 ? (
            <p className="text-sm text-slate-600">
              No testimonials published yet — add them via <strong>Admin → Testimonials</strong>.
            </p>
          ) : (
            testimonialsData.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70}>
                <Card className="h-full hover-lift gradient-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    {item.subtitle && <CardDescription>{item.subtitle}</CardDescription>}
                  </CardHeader>
                  <CardContent className="text-sm text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </CardContent>
                </Card>
              </Reveal>
            ))
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-shell max-w-5xl py-16 md:py-20 space-y-6">
        <Reveal>
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900">
              Frequently asked questions
            </h2>
            <p className="text-slate-600">Straight answers about timelines, pricing and how we work.</p>
          </div>
        </Reveal>
        {faqItems.length === 0 ? (
          <Reveal>
            <p className="text-sm text-slate-600">
              FAQs will appear here once published via <strong>Admin → FAQs</strong>.
            </p>
          </Reveal>
        ) : (
          <Reveal delay={60}>
            <Accordion
              type="single"
              collapsible
              className="space-y-3"
              defaultValue={faqItems[0]?.id}
            >
              {faqItems.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-[0_20px_40px_rgba(15,23,42,0.07)]"
                >
                  <AccordionTrigger className="px-5 text-base font-semibold text-slate-900">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-5 text-sm text-slate-600">
                    <p>{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        )}
        <Reveal delay={100}>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blush-700 transition-colors hover:text-blush-600"
          >
            Read all questions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      <ContactSection email={email} whatsapp={whatsapp} serviceOptions={serviceOptions} />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/80">
        <div className="section-shell max-w-6xl py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
          <span>© {year} AnamSoft</span>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="hover:text-blush-700">
              Contact
            </Link>
            <Link href="/templates" className="hover:text-blush-700">
              Templates
            </Link>
            <Link href="/portfolio" className="hover:text-blush-700">
              Work
            </Link>
            <Link href="/privacy" className="hover:text-blush-700">
              Privacy
            </Link>
            <Link href="/about" className="hover:text-blush-700">
              About
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
