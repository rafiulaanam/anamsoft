import type { Prisma } from "@prisma/client";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { TemplatesTable, type TemplateRow } from "./_components/templates-table";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const PAGE_SIZE = 10;

export default async function AdminTemplatesPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string; status?: string; page?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const category = searchParams.category ?? "all";
  const status = searchParams.status ?? "all";
  const page = Math.max(Number(searchParams.page ?? 1), 1);

  const where: Prisma.WebsiteTemplateWhereInput = {};
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { slug: { contains: q, mode: "insensitive" } },
      { category: { contains: q, mode: "insensitive" } },
    ];
  }
  if (category !== "all") where.category = category;
  if (status === "published") where.isPublished = true;
  if (status === "draft") where.isPublished = false;

  const [total, rows, categoryRows] = await Promise.all([
    prisma.websiteTemplate.count({ where }),
    prisma.websiteTemplate.findMany({
      where,
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.websiteTemplate.findMany({
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    }),
  ]);

  const data: TemplateRow[] = rows.map((row) => ({
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    summary: row.summary,
    priceFrom: row.priceFrom,
    currency: row.currency,
    techStack: row.techStack,
    isFeatured: row.isFeatured,
    isPublished: row.isPublished,
    sortOrder: row.sortOrder,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Templates</h1>
          <p className="text-sm text-muted-foreground">
            Showcase ready-made websites on the public gallery and convert them into projects.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/templates/new">New template</Link>
        </Button>
      </div>

      <TemplatesTable
        rows={data}
        total={total}
        page={page}
        pageSize={PAGE_SIZE}
        query={q}
        status={status}
        category={category}
        categories={categoryRows.map((row) => row.category)}
      />
    </div>
  );
}
