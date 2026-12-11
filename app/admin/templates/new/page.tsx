import type { Metadata } from "next";
import Link from "next/link";
import { TemplateForm } from "../_components/template-form";
import { createTemplate } from "../_actions/templates";

export const metadata: Metadata = { title: "New template | Admin" };
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default function NewTemplatePage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/templates" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to templates
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">New template</h1>
        <p className="text-sm text-muted-foreground">
          Templates appear on the public gallery once published.
        </p>
      </div>

      <TemplateForm mode="create" action={createTemplate} />
    </div>
  );
}
