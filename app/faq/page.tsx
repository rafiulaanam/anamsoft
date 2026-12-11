import type { Metadata } from "next";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getPublishedFaqs } from "@/lib/content/public";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Frequently asked questions | AnamSoft",
  description:
    "Answers to the questions we hear most: timelines, prices, ownership, content, booking integrations and after-launch support.",
  openGraph: {
    title: "Frequently asked questions | AnamSoft",
    description: "Answers to the questions we hear most about working with AnamSoft.",
  },
};

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const faqs = await getPublishedFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="pointer-events-none absolute -top-32 left-1/3 h-72 w-[30rem] rounded-full bg-gradient-to-br from-blush-200/60 to-purple-100/40 blur-3xl" />

      <section className="section-shell relative pb-16 pt-16 sm:pt-20">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
            FAQ
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-5 max-w-3xl font-display text-[2.125rem] font-bold tracking-tight text-slate-900 sm:text-5xl">
            Questions, <span className="text-gradient">answered</span>
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            Everything people usually ask before starting a project. If something is missing, send
            us a message and we will reply within one working day.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="card-surface overflow-hidden px-5"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-slate-900 hover:text-blush-700">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-16 max-w-3xl rounded-3xl bg-gradient-to-br from-blush-500 to-purple-500 p-8 text-white">
            <h2 className="font-display text-2xl font-bold">Still have a question?</h2>
            <p className="mt-2 text-sm text-white/85">
              Book a free 20-minute call and we will answer everything — no sales pitch.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-blush-700 transition-transform duration-300 hover:-translate-y-0.5"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
