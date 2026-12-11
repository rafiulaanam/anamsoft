import { EstimateWizard } from "@/components/estimate/estimate-wizard";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website estimate | AnamSoft",
  description:
    "Answer a few quick questions and get an instant rough price range for your website, followed by a tailored quote from AnamSoft.",
  openGraph: {
    title: "Website estimate | AnamSoft",
    description: "Get an instant rough website price range in about 2 minutes.",
  },
};

export default function EstimatePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-12">
        <section className="space-y-4">
          <Badge variant="outline" className="rounded-full px-3">
            Estimate
          </Badge>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Get a website estimate in 2 minutes
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Answer a few quick questions about your business and the pages you need. We&apos;ll instantly give you a
            rough range and follow up with a tailored quote from AnamSoft.
          </p>
        </section>

        <EstimateWizard />
      </div>
    </main>
  );
}
