import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, TrendingUp } from "lucide-react";
import { prisma } from "@/lib/db";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const study = await prisma.caseStudy.findUnique({ where: { slug: params.slug } });

  if (!study || !study.isPublished) {
    return { title: "Case study not found | AnamSoft" };
  }

  return {
    title: `${study.title} — case study | AnamSoft`,
    description: study.summary,
    openGraph: {
      title: `${study.title} — case study`,
      description: study.summary,
      images: study.coverImageUrl ? [{ url: study.coverImageUrl }] : undefined,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = await prisma.caseStudy.findUnique({ where: { slug: params.slug } });

  if (!study || !study.isPublished) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    author: { "@type": "Organization", name: "AnamSoft" },
  };

  return (
    <main className="relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-[32rem] rounded-full bg-gradient-to-br from-blush-200/60 to-purple-100/40 blur-3xl" />

      <section className="section-shell relative pb-16 pt-16 sm:pt-20">
        <Reveal>
          <Link
            href="/portfolio"
            className="text-sm font-medium text-blush-600 transition-colors hover:text-blush-700"
          >
            ← Our work
          </Link>
        </Reveal>

        <Reveal delay={60}>
          <span className="mt-6 inline-flex w-fit rounded-full bg-blush-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-blush-700">
            {study.industryLabel}
          </span>
        </Reveal>

        <Reveal delay={110}>
          <h1 className="mt-4 max-w-3xl font-display text-[2.125rem] font-bold tracking-tight text-slate-900 sm:text-5xl">
            {study.title}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">{study.summary}</p>
        </Reveal>

        {study.results.length > 0 ? (
          <Reveal delay={220}>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {study.results.map((result) => (
                <div
                  key={result}
                  className="card-surface gradient-border flex items-center gap-3 p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blush-500 to-purple-400 text-white">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <p className="font-display text-sm font-semibold text-slate-900">{result}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ) : null}

        {study.coverImageUrl ? (
          <Reveal delay={260}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-slate-100 shadow-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={study.coverImageUrl}
                alt={study.title}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        ) : null}

        {study.body ? (
          <Reveal delay={300}>
            <div className="mt-12 max-w-3xl">
              <h2 className="font-display text-2xl font-bold text-slate-900">The story</h2>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-slate-600">
                {study.body}
              </p>
            </div>
          </Reveal>
        ) : null}

        {study.services.length > 0 ? (
          <Reveal delay={340}>
            <div className="mt-12 max-w-3xl">
              <h2 className="font-display text-2xl font-bold text-slate-900">What we did</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {study.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-700"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-50 text-blush-600">
                      <Check className="h-3 w-3" />
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={380}>
          <div className="mt-16 rounded-3xl bg-gradient-to-br from-blush-500 to-purple-500 p-8 text-white sm:p-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Want a website that does the same for you?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">
              Tell us about your business and we will come back with a plan, a fixed price and a
              timeline within one working day.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blush-700 transition-transform duration-300 hover:-translate-y-0.5"
              >
                Start your project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10"
              >
                Browse templates
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
