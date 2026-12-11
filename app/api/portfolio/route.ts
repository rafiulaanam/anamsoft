import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdmin, unauthorizedResponse } from "@/lib/auth/guard";

const CACHE_HEADERS = {
  "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
};

export async function GET(req: NextRequest) {
  try {
    const wantsAll = req.nextUrl.searchParams.get("scope") === "all";
    const includeDrafts = wantsAll ? await isAdmin() : false;

    const items = await prisma.portfolioItem.findMany({
      where: includeDrafts ? {} : { isPublished: true },
      orderBy: { createdAt: "desc" },
    });

    const headers = includeDrafts ? undefined : CACHE_HEADERS;
    return NextResponse.json({ data: items }, { headers });
  } catch (error) {
    console.error("Error fetching portfolio items", error);
    return NextResponse.json({ error: "Failed to fetch portfolio" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return unauthorizedResponse();

  try {
    const body = await req.json();
    const { title, slug, type, description, imageUrl, demoUrl, isDemo, isPublished } = body ?? {};

    if (!title || !slug || !type || !description) {
      return NextResponse.json({ error: "title, slug, type, and description are required" }, { status: 400 });
    }

    const item = await prisma.portfolioItem.create({
      data: {
        title,
        slug,
        type,
        description,
        imageUrl: imageUrl ?? null,
        demoUrl: demoUrl ?? null,
        isDemo: typeof isDemo === "boolean" ? isDemo : true,
        isPublished: typeof isPublished === "boolean" ? isPublished : false,
      },
    });

    revalidateTag("portfolio");

    return NextResponse.json({ data: item }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating portfolio item", error);
    if (error?.code === "P2002") {
      return NextResponse.json({ error: "Slug must be unique" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create portfolio item" }, { status: 500 });
  }
}
