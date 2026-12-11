import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedTemplates } from "@/lib/content/public";
import { TemplateCard } from "@/components/templates/template-card";
import { Reveal } from "@/components/motion/reveal";

export async function TemplatesShowcase({
  limit,
  title = "Ready-made websites you can launch fast",
  eyebrow = "Templates",
  description = "Battle-tested designs for the industries we work in most. Pick a starting point, then we tailor it to your brand and content.",
}: {
  limit?: number;
  title?: string;
  eyebrow?: string;
  description?: string;
}) {
  const templates = await getPublishedTemplates();
  const visible = limit ? templates.slice(0, limit) : templates;

  if (!visible.length) return null;

  return (
    <section className="section-shell py-20" id="templates">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{description}</p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((template, index) => (
          <Reveal key={template.id} delay={index * 70}>
            <TemplateCard template={template} className="h-full" />
          </Reveal>
        ))}
      </div>

      {limit && templates.length > limit ? (
        <Reveal delay={120}>
          <div className="mt-10 flex justify-center">
            <Link
              href="/templates"
              className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blush-600"
            >
              Browse all {templates.length} templates
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      ) : null}
    </section>
  );
}
