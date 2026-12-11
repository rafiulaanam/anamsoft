import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function main() {
  const projects = await prisma.project.findMany({
    where: { OR: [{ slug: null }, { slug: "" }] },
    select: { id: true, name: true },
  });

  if (!projects.length) {
    console.log("No projects with missing slug found.");
    return;
  }

  const existingSlugs = new Set<string>();
  const current = await prisma.project.findMany({ select: { slug: true } });
  current.forEach((p) => {
    if (p.slug) existingSlugs.add(p.slug);
  });

  for (const project of projects) {
    const base = slugify(project.name || "project");
    let candidate = base || "project";
    let suffix = 1;
    while (existingSlugs.has(candidate)) {
      candidate = `${base || "project"}-${suffix++}`;
    }
    existingSlugs.add(candidate);

    await prisma.project.update({
      where: { id: project.id },
      data: { slug: candidate },
    });
    console.log(`Updated project ${project.id} -> slug "${candidate}"`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
