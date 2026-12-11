import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, Euro } from "lucide-react";
import { prisma } from "@/lib/db";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = await prisma.service.findUnique({ where: { slug: params.slug } });

  if (!service || !service.isActive) {
    return { title: "Service not found | AnamSoft" };
  }

  return {
    title: service.metaTitle || `${service.title} | AnamSoft`,
    description: service.metaDescription || service.shortDescription,
    openGraph: {
      title: service.metaTitle || `${service.title} | AnamSoft`,
      description: service.metaDescription || service.shortDescription,
      images: service.ogImageUrl ? [{ url: service.ogImageUrl }] : undefined,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
    include: {
      packages: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!service || !service.isActive) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: { "@type": "Organization", name: "AnamSoft" },
    ...(service.startingPrice
      ? {
          offers: {
            "@type": "Offer",
            price: service.startingPrice,
            priceCurrency: service.currency || "EUR",
          },
        }
      : {}),
  };

  return (
    <main className="relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="pointer-events-none absolute -top-32 right-1/4 h-72 w-[30rem] rounded-full bg-gradient-to-br from-blush-200/60 to-purple-100/40 blur-3xl" />

      <section className="section-shell relative pb-16 pt-16 sm:pt-20">
        <Reveal>
          <Link
            href="/services"
            className="text-sm font-medium text-blush-600 transition-colors hover:text-blush-700"
          >
            ← All services
          </Link>
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <Reveal delay={60}>
              <h1 className="font-display text-[2.125rem] font-bold tracking-tight text-slate-900 sm:text-5xl">
                {service.title}
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-lg text-slate-600">{service.shortDescription}</p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 text-base leading-relaxed text-slate-600">{service.description}</p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                {service.startingPrice ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-blush-100 bg-blush-50 px-4 py-2 text-sm font-semibold text-blush-700">
                    <Euro className="h-4 w-4" />
                    From {service.startingPrice} {service.currency}
                  </span>
                ) : null}
                {service.deliveryDaysMin ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
                    <Clock className="h-4 w-4" />
                    {service.deliveryDaysMin}–{service.deliveryDaysMax ?? service.deliveryDaysMin}{" "}
                    days
                  </span>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={300}>
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-blush-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blush-600"
              >
                Get a fixed quote
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={140} direction="right">
            <div className="card-surface gradient-border overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-blush-200 via-blush-100 to-purple-100">
                {service.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-end p-6">
                    <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-blush-700 backdrop-blur">
                      {service.title}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {service.packages.length > 0 ? (
          <div className="mt-16">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Packages for this service
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {service.packages.map((pkg, index) => (
                <Reveal key={pkg.id} delay={index * 80}>
                  <div
                    className={
                      pkg.isRecommended
                        ? "card-surface gradient-border hover-lift flex h-full flex-col p-6"
                        : "card-surface hover-lift flex h-full flex-col p-6"
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        {pkg.title}
                      </h3>
                      {pkg.badge ? (
                        <span className="rounded-full bg-blush-500 px-2.5 py-1 text-[11px] font-semibold text-white">
                          {pkg.badge}
                        </span>
                      ) : null}
                    </div>

                    {pkg.priceFrom ? (
                      <p className="mt-3 font-display text-2xl font-bold text-slate-900">
                        {pkg.priceFrom}{" "}
                        <span className="text-sm font-medium text-slate-500">
                          {pkg.currency} {pkg.ctaLabel ? "from" : ""}
                        </span>
                      </p>
                    ) : null}

                    {pkg.description ? (
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{pkg.description}</p>
                    ) : null}

                    {pkg.features.length > 0 ? (
                      <ul className="mt-5 space-y-2">
                        {pkg.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-slate-600"
                          >
                            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blush-50 text-blush-600">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <Link
                      href={pkg.ctaHref || "/contact"}
                      className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-blush-200 px-5 py-2.5 text-sm font-semibold text-blush-700 transition-all duration-300 hover:bg-blush-500 hover:text-white"
                    >
                      {pkg.ctaLabel || "Enquire"}
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </main>
  );
}
