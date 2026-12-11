import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type TemplateCardData = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  thumbnailUrl: string | null;
  techStack: string[];
  priceFrom: number | null;
  currency: string;
  isFeatured: boolean;
};

const GRADIENTS = [
  "from-blush-200 via-blush-100 to-purple-100",
  "from-purple-200 via-blush-100 to-blush-200",
  "from-blush-100 via-rose-100 to-purple-200",
  "from-purple-100 via-blush-50 to-blush-300",
  "from-rose-100 via-blush-200 to-purple-100",
  "from-blush-300 via-blush-100 to-purple-200",
];

function gradientFor(seed: string) {
  let total = 0;
  for (let i = 0; i < seed.length; i += 1) total += seed.charCodeAt(i);
  return GRADIENTS[total % GRADIENTS.length];
}

export function TemplateCard({
  template,
  className,
}: {
  template: TemplateCardData;
  className?: string;
}) {
  const price =
    template.priceFrom != null
      ? new Intl.NumberFormat("en-IE", {
          style: "currency",
          currency: template.currency || "EUR",
          maximumFractionDigits: 0,
        }).format(template.priceFrom)
      : null;

  return (
    <Link
      href={`/templates/${template.slug}`}
      className={cn(
        "group card-surface gradient-border hover-lift shine block overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br",
          gradientFor(template.slug),
        )}
      >
        {template.thumbnailUrl ? (
          <Image
            src={template.thumbnailUrl}
            alt={`${template.title} template preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-blush-700 backdrop-blur">
                {template.category}
              </span>
              {template.isFeatured ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-blush-500 px-2.5 py-1 text-[11px] font-semibold text-white">
                  <Sparkles className="h-3 w-3" /> Featured
                </span>
              ) : null}
            </div>
            <div>
              <p className="font-display text-xl font-bold text-slate-900/90">
                {template.title}
              </p>
              <p className="mt-1 text-sm text-slate-600/80 line-clamp-2">
                {template.summary}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-base font-semibold text-slate-900">
              {template.title}
            </p>
            <p className="mt-0.5 text-xs uppercase tracking-wide text-slate-500">
              {template.category}
            </p>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blush-100 bg-blush-50 text-blush-600 transition-all duration-300 group-hover:border-transparent group-hover:bg-blush-500 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        {template.techStack.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {template.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
              >
                <Layers className="h-3 w-3" />
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        {price ? (
          <p className="text-sm text-slate-600">
            From{" "}
            <span className="font-semibold text-slate-900">{price}</span>
          </p>
        ) : null}
      </div>
    </Link>
  );
}
