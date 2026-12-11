import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getPublishedTemplates } from "@/lib/content/public";
import { TemplateCard } from "@/components/templates/template-card";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Website templates | AnamSoft",
  description:
    "Browse ready-made website templates for salons, studios, local services, restaurants, portfolios and small shops. Launch faster with a design we already trust.",
  openGraph: {
    title: "Website templates | AnamSoft",
    description:
      "Ready-made website templates for small businesses — pick one and we tailor it to your brand.",
  },
};

export const dynamic = "force-dynamic";

export default async function TemplatesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const templates = await getPublishedTemplates();
  const categories = Array.from(new Set(templates.map((t) => t.category))).sort();
  const active = searchParams.category;
  const visible = active ? templates.filter((t) => t.category === active) : templates;

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-blush-200/60 via-purple-100/40 to-transparent blur-3xl" />

      <section className="section-shell relative pb-8 pt-16 text-center sm:pt-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
            Templates
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-[2.125rem] font-bold tracking-tight text-slate-900 sm:text-5xl">
            Start from a design that <span className="text-gradient">already works</span>
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            Every template below has been shipped on a real client project. Pick the one that
            fits your business and we will tailor the copy, colours and structure to your brand.
          </p>
        </Reveal>
      </section>

      {categories.length > 0 ? (
        <section className="section-shell">
          <Reveal>
            <div className="flex flex-wrap justify-center gap-2">
              <Link
                href="/templates"
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                  !active
                    ? "border-transparent bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blush-200 hover:text-blush-700",
                )}
              >
                All
              </Link>
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/templates?category=${encodeURIComponent(category)}`}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                    active === category
                      ? "border-transparent bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blush-200 hover:text-blush-700",
                  )}
                >
                  {category}
                </Link>
              ))}
            </div>
          </Reveal>
        </section>
      ) : null}

      <section className="section-shell py-14">
        {visible.length === 0 ? (
          <Reveal>
            <div className="card-surface mx-auto max-w-lg p-10 text-center">
              <h2 className="font-display text-xl font-semibold text-slate-900">
                No templates in this category yet
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Try another category, or tell us what you need and we will build it.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blush-600"
              >
                Request a custom build
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((template, index) => (
              <Reveal key={template.id} delay={index * 60}>
                <TemplateCard template={template} className="h-full" />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
