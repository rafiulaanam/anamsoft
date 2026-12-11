import AuditForm from "@/components/audit/audit-form";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free website audit | AnamSoft",
  description:
    "Get a free 5-minute audit of your website. We check mobile experience, clarity, conversion path, speed and SEO quick wins, then email you practical suggestions.",
  openGraph: {
    title: "Free website audit | AnamSoft",
    description: "A free 5-minute review of your site with 3–5 practical improvements.",
  },
};

export default function WebsiteAuditPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-12 space-y-12">
        <section className="space-y-4">
          <Badge variant="outline" className="rounded-full px-3">
            Free audit
          </Badge>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Get a free 5-minute audit of your website</h1>
          <p className="text-muted-foreground max-w-3xl">
            We&apos;ll check your site for mobile experience, clarity, and conversion flow, then email you 3–5 practical
            suggestions. Built for small businesses, studios, local services and growing teams.
          </p>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• Mobile experience and conversion path</li>
            <li>• How easy it is to understand services and prices</li>
            <li>• Basic speed and SEO quick wins</li>
          </ul>
        </section>

        <AuditForm />
      </div>
    </main>
  );
}
