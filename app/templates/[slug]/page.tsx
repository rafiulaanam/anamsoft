import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Layers, Monitor, Sparkles } from "lucide-react";
import { prisma } from "@/lib/db";
import { getPublishedTemplates } from "@/lib/content/public";
import { TemplateCard } from "@/components/templates/template-card";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";

export const dynamic = "force-dynamic";

type Template = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  thumbnailUrl: string | null;
  previewImages: string[];
  demoUrl: string | null;
  liveUrl: string | null;
  features: string[];
  techStack: string[];
  priceFrom: number | null;
  currency: string;
  isFeatured: boolean;
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const template = await prisma.websiteTemplate.findUnique({
    where: { slug: params.slug },
  });

  if (!template || !template.isPublished) {
    return { title: "Template not found | AnamSoft" };
  }

  return {
    title: `${template.title} — ${template.category} website template | AnamSoft`,
    description: template.summary,
    openGraph: {
      title: `${template.title} — website template`,
      description: template.summary,
      images: template.thumbnailUrl ? [{ url: template.thumbnailUrl }] : undefined,
    },
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const template = (await prisma.websiteTemplate.findUnique({
    where: { slug: params.slug },
  })) as Template | null;

  if (!template || !template.isPublished) notFound();

  const all = await getPublishedTemplates();
  const related = all.filter((t) => t.slug !== template.slug).slice(0, 3);

  const price =
    template.priceFrom != null
      ? new Intl.NumberFormat("en-IE", {
          style: "currency",
          currency: template.currency || "EUR",
          maximumFractionDigits: 0,
        }).format(template.priceFrom)
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: template.title,
    description: template.summary,
    category: template.category,
    brand: { "@type": "Brand", name: "AnamSoft" },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            price,
            priceCurrency: template.currency || "EUR",
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <main className="relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-gradient-to-br from-blush-200/60 to-purple-100/40 blur-3xl" />

      <section className="section-shell relative pb-10 pt-16 sm:pt-20">
        <Reveal>
          <Link
            href="/templates"
            className="text-sm font-medium text-blush-600 transition-colors hover:text-blush-700"
          >
            ← All templates
          </Link>
        </Reveal>

        <div className="mt-6 grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal delay={60}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blush-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blush-700">
                  {template.category}
                </span>
                {template.isFeatured ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3 w-3" /> Featured template
                  </span>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="mt-5 font-display text-[2.125rem] font-bold tracking-tight text-slate-900 sm:text-5xl">
                {template.title}
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-4 max-w-xl text-lg text-slate-600">{template.summary}</p>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">
                {template.description}
              </p>
            </Reveal>

            {template.features.length > 0 ? (
              <Reveal delay={300}>
                <div className="mt-8">
                  <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-500">
                    What&apos;s included
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {template.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-50 text-blush-600">
                          <Check className="h-3 w-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}

            {template.techStack.length > 0 ? (
              <Reveal delay={340}>
                <div className="mt-8">
                  <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Built with
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {template.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        <Layers className="h-3 w-3" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>

          <Reveal delay={140} direction="right">
            <div className="card-surface gradient-border overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-blush-200 via-blush-100 to-purple-100">
                {template.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={template.thumbnailUrl}
                    alt={`${template.title} preview`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-blush-700 backdrop-blur">
                      <Monitor className="h-3.5 w-3.5" /> Live preview
                    </span>
                    <div>
                      <p className="font-display text-2xl font-bold text-slate-900/90">
                        {template.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-600/80">{template.category}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4 p-6">
                {price ? (
                  <p className="text-sm text-slate-600">
                    Customisation from{" "}
                    <span className="font-display text-2xl font-bold text-slate-900">{price}</span>
                  </p>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row">
                  {template.demoUrl ? (
                    <a
                      href={template.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-blush-200 hover:text-blush-700"
                    >
                      View live demo
                    </a>
                  ) : null}
                  <Link
                    href="/contact?template=1"
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-blush-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blush-600"
                  >
                    Use this template
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                <p className="text-xs text-slate-500">
                  We tailor the copy, colours and structure to your business before launch.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-shell py-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-slate-900">More templates</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <TemplateCard template={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
