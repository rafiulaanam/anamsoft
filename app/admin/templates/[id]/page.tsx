import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { TemplateForm } from "../_components/template-form";
import { updateTemplate } from "../_actions/templates";

export const metadata: Metadata = { title: "Edit template | Admin" };
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function EditTemplatePage({
  params,
}: {
  params: { id: string };
}) {
  const template = await prisma.websiteTemplate.findUnique({ where: { id: params.id } });
  if (!template) notFound();

  const action = updateTemplate.bind(null, template.id);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/templates" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to templates
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">{template.title}</h1>
        <p className="text-sm text-muted-foreground">/{template.slug}</p>
      </div>

      <TemplateForm
        mode="edit"
        action={action}
        initialValues={{
          title: template.title,
          slug: template.slug,
          category: template.category,
          summary: template.summary,
          description: template.description,
          thumbnailUrl: template.thumbnailUrl ?? "",
          previewImages: template.previewImages.join("\n"),
          demoUrl: template.demoUrl ?? "",
          liveUrl: template.liveUrl ?? "",
          features: template.features.join("\n"),
          techStack: template.techStack.join("\n"),
          priceFrom: template.priceFrom != null ? String(template.priceFrom) : "",
          currency: template.currency,
          isFeatured: template.isFeatured,
          isPublished: template.isPublished,
          sortOrder: String(template.sortOrder),
        }}
      />
    </div>
  );
}
