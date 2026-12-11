import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedCaseStudies, getPublishedPortfolioItems } from "@/lib/content/public";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Our work | AnamSoft",
  description:
    "Case studies and live websites built by AnamSoft for small businesses — see the problem we solved, what we shipped and the results it produced.",
  openGraph: {
    title: "Our work | AnamSoft",
    description: "Case studies and live websites built by AnamSoft for small businesses.",
  },
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const [caseStudies, portfolioItems] = await Promise.all([
    getPublishedCaseStudies(),
    getPublishedPortfolioItems(),
  ]);

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-72 w-[36rem] rounded-full bg-gradient-to-br from-blush-200/60 via-purple-100/40 to-transparent blur-3xl" />

      <section className="section-shell relative pb-6 pt-16 text-center sm:pt-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
            Our work
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-[2.125rem] font-bold tracking-tight text-slate-900 sm:text-5xl">
            Websites that <span className="text-gradient">did their job</span>
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            Every project starts with a business problem, not a pixel. Here is what we built and
            what changed afterwards.
          </p>
        </Reveal>
      </section>

      {caseStudies.length > 0 ? (
        <section className="section-shell py-12">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-slate-900">Case studies</h2>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((study, index) => (
              <Reveal key={study.id} delay={index * 80}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group card-surface gradient-border hover-lift shine flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-blush-100 via-white to-purple-100">
                    {study.coverImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={study.coverImageUrl}
                        alt={study.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-end p-6">
                        <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-blush-700 backdrop-blur">
                          {study.industryLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold text-slate-900">
                        {study.title}
                      </h3>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blush-100 bg-blush-50 text-blush-600 transition-all duration-300 group-hover:border-transparent group-hover:bg-blush-500 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">{study.summary}</p>
                    {study.results.length > 0 ? (
                      <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                        {study.results.slice(0, 3).map((result) => (
                          <li
                            key={result}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                          >
                            {result}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {portfolioItems.length > 0 ? (
        <section className="section-shell py-12">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-slate-900">Live builds</h2>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <div className="card-surface hover-lift flex h-full flex-col gap-3 p-6">
                  <span className="w-fit rounded-full bg-blush-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blush-700">
                    {item.type}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                  {item.demoUrl ? (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blush-600 transition-colors hover:text-blush-700"
                    >
                      Visit site <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
