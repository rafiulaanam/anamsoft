import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const siteUrl = "https://anamsoft.com";

const staticPaths = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/services", priority: "0.9", changefreq: "monthly" },
  { path: "/templates", priority: "0.9", changefreq: "weekly" },
  { path: "/portfolio", priority: "0.8", changefreq: "weekly" },
  { path: "/pricing", priority: "0.9", changefreq: "monthly" },
  { path: "/process", priority: "0.7", changefreq: "monthly" },
  { path: "/faq", priority: "0.7", changefreq: "monthly" },
  { path: "/about", priority: "0.6", changefreq: "yearly" },
  { path: "/contact", priority: "0.8", changefreq: "monthly" },
  { path: "/estimate", priority: "0.8", changefreq: "monthly" },
  { path: "/website-audit", priority: "0.7", changefreq: "monthly" },
  { path: "/privacy", priority: "0.3", changefreq: "yearly" },
];

export const revalidate = 86400; // 24 hours

function urlEntry(path: string, lastmod: string, changefreq: string, priority: string) {
  return `<url><loc>${siteUrl}${path}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
}

export async function GET() {
  const lastmod = new Date().toISOString();

  const [templates, caseStudies, services] = await Promise.all([
    prisma.websiteTemplate
      .findMany({ where: { isPublished: true }, select: { slug: true } })
      .catch(() => []),
    prisma.caseStudy
      .findMany({ where: { isPublished: true }, select: { slug: true } })
      .catch(() => []),
    prisma.service
      .findMany({ where: { isActive: true }, select: { slug: true } })
      .catch(() => []),
  ]);

  const dynamicPaths = [
    ...templates.map((t) => ({
      path: `/templates/${t.slug}`,
      priority: "0.7",
      changefreq: "monthly",
    })),
    ...caseStudies.map((c) => ({
      path: `/case-studies/${c.slug}`,
      priority: "0.6",
      changefreq: "monthly",
    })),
    ...services.map((s) => ({
      path: `/services/${s.slug}`,
      priority: "0.7",
      changefreq: "monthly",
    })),
  ];

  const entries = [
    ...staticPaths.map((entry) =>
      urlEntry(entry.path, lastmod, entry.changefreq, entry.priority),
    ),
    ...dynamicPaths.map((entry) =>
      urlEntry(entry.path, lastmod, entry.changefreq, entry.priority),
    ),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${entries.join("\n    ")}
  </urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
