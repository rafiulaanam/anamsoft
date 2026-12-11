"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth/guard";
import {
  TemplateCreateSchema,
  TemplateUpdateSchema,
  type TemplateFormState,
} from "@/lib/validators/templates";

const UNAUTHORIZED: TemplateFormState = {
  status: "error",
  message: "You do not have permission to manage templates.",
};

async function requireAdmin() {
  return isAdmin();
}

function optionalString(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function stringList(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return [];
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseFormData(formData: FormData) {
  return {
    title: (formData.get("title") as string) ?? "",
    slug: (formData.get("slug") as string) ?? "",
    category: (formData.get("category") as string) ?? "",
    summary: (formData.get("summary") as string) ?? "",
    description: (formData.get("description") as string) ?? "",
    thumbnailUrl: optionalString(formData.get("thumbnailUrl")) ?? "",
    previewImages: stringList(formData.get("previewImages")),
    demoUrl: optionalString(formData.get("demoUrl")) ?? "",
    liveUrl: optionalString(formData.get("liveUrl")) ?? "",
    features: stringList(formData.get("features")),
    techStack: stringList(formData.get("techStack")),
    priceFrom: optionalString(formData.get("priceFrom")),
    currency: (formData.get("currency") as string) ?? "EUR",
    isFeatured: formData.get("isFeatured") !== null,
    isPublished: formData.get("isPublished") !== null,
    sortOrder: optionalString(formData.get("sortOrder")),
  };
}

function mapFieldErrors(error: unknown) {
  if (!error || typeof error !== "object" || !("flatten" in error)) return undefined;
  const flat = (error as { flatten: () => { fieldErrors?: Record<string, string[]> } }).flatten();
  const fieldErrors: Record<string, string> = {};
  Object.entries(flat.fieldErrors || {}).forEach(([key, messages]) => {
    if (messages && messages.length > 0) fieldErrors[key] = messages[0];
  });
  return fieldErrors;
}

function toPayload(input: Record<string, unknown>) {
  const priceFrom =
    input.priceFrom === undefined || input.priceFrom === "" ? null : Number(input.priceFrom);

  return {
    title: input.title as string,
    slug: input.slug as string,
    category: input.category as string,
    summary: input.summary as string,
    description: input.description as string,
    thumbnailUrl: (input.thumbnailUrl as string) || null,
    previewImages: (input.previewImages as string[]) ?? [],
    demoUrl: (input.demoUrl as string) || null,
    liveUrl: (input.liveUrl as string) || null,
    features: (input.features as string[]) ?? [],
    techStack: (input.techStack as string[]) ?? [],
    priceFrom,
    currency: (input.currency as string) || "EUR",
    isFeatured: Boolean(input.isFeatured),
    isPublished: Boolean(input.isPublished),
    sortOrder:
      input.sortOrder === undefined || input.sortOrder === "" ? 0 : Number(input.sortOrder),
  };
}

function revalidateTemplates(id?: string) {
  revalidatePath("/admin/templates");
  revalidatePath("/templates");
  revalidatePath("/");
  if (id) revalidatePath(`/admin/templates/${id}`);
}

export async function createTemplate(
  _prevState: TemplateFormState,
  formData: FormData,
): Promise<TemplateFormState> {
  if (!(await requireAdmin())) return UNAUTHORIZED;

  const parsed = TemplateCreateSchema.safeParse(parseFormData(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors: mapFieldErrors(parsed.error),
    };
  }

  try {
    const created = await prisma.websiteTemplate.create({
      data: toPayload(parsed.data as unknown as Record<string, unknown>),
    });
    revalidateTemplates(created.id);
    return { status: "success", message: "Template created" };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return {
        status: "error",
        message: "That slug is already used by another template.",
        fieldErrors: { slug: "Slug must be unique" },
      };
    }
    console.error("Failed to create template", error);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
}

export async function updateTemplate(
  id: string,
  _prevState: TemplateFormState,
  formData: FormData,
): Promise<TemplateFormState> {
  if (!(await requireAdmin())) return UNAUTHORIZED;

  const parsed = TemplateUpdateSchema.safeParse(parseFormData(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors: mapFieldErrors(parsed.error),
    };
  }

  try {
    await prisma.websiteTemplate.update({
      where: { id },
      data: toPayload(parsed.data as unknown as Record<string, unknown>),
    });
    revalidateTemplates(id);
    return { status: "success", message: "Template updated" };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return {
        status: "error",
        message: "That slug is already used by another template.",
        fieldErrors: { slug: "Slug must be unique" },
      };
    }
    console.error("Failed to update template", error);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
}

export async function toggleTemplatePublished(id: string, isPublished: boolean) {
  if (!(await requireAdmin())) return;
  await prisma.websiteTemplate.update({ where: { id }, data: { isPublished } });
  revalidateTemplates(id);
}

export async function toggleTemplateFeatured(id: string, isFeatured: boolean) {
  if (!(await requireAdmin())) return;
  await prisma.websiteTemplate.update({ where: { id }, data: { isFeatured } });
  revalidateTemplates(id);
}

export async function moveTemplate(id: string, direction: "up" | "down") {
  if (!(await requireAdmin())) return;
  const template = await prisma.websiteTemplate.findUnique({ where: { id } });
  if (!template) return;

  const neighbour = await prisma.websiteTemplate.findFirst({
    where:
      direction === "up"
        ? { sortOrder: { lt: template.sortOrder } }
        : { sortOrder: { gt: template.sortOrder } },
    orderBy: { sortOrder: direction === "up" ? "desc" : "asc" },
  });

  if (!neighbour) return;

  await prisma.websiteTemplate.update({
    where: { id: template.id },
    data: { sortOrder: neighbour.sortOrder },
  });
  await prisma.websiteTemplate.update({
    where: { id: neighbour.id },
    data: { sortOrder: template.sortOrder },
  });

  revalidateTemplates(template.id);
}

export async function deleteTemplate(id: string) {
  if (!(await requireAdmin())) return;
  await prisma.websiteTemplate.delete({ where: { id } });
  revalidateTemplates(id);
}
