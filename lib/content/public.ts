import { cache } from "react";
import { prisma } from "@/lib/db";

const DEFAULT_SITE_CONFIG = {
  heroTitle: "Websites that win you customers",
  heroSubtitle:
    "AnamSoft builds fast, modern websites for small businesses, studios and local services — so you look credible online and turn visitors into enquiries.",
  email: "hello@anamsoft.com",
  whatsapp: "+370 611 04553",
  heroPrimaryCtaLabel: "Get a 2-minute estimate",
  heroPrimaryCtaLink: "#estimate",
  heroSecondaryCtaLabel: "Book a 20-min consultation",
  heroSecondaryCtaLink: "#consultation",
};

const SITE_CONFIG_ID = "site_config_default";

export const getSiteConfig = cache(async () => {
  const config = await prisma.siteConfig.findUnique({ where: { id: SITE_CONFIG_ID } });
  if (config) return config;

  return prisma.siteConfig.upsert({
    where: { id: SITE_CONFIG_ID },
    update: {},
    create: { id: SITE_CONFIG_ID, ...DEFAULT_SITE_CONFIG },
  });
});

export const getPublishedServices = cache(async () => {
  return prisma.service.findMany({
    where: { isActive: true },
    orderBy: [
      { sortOrder: "asc" },
      { updatedAt: "desc" },
    ],
  });
});

export const getPublishedPortfolioItems = cache(async () => {
  return prisma.portfolioItem.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
  });
});

export const getPublishedTestimonials = cache(async () => {
  return prisma.testimonial.findMany({
    where: { isPublished: true },
    orderBy: [
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
    take: 6,
  });
});

export const getPublishedFaqs = cache(async () => {
  return prisma.faq.findMany({
    where: { isPublished: true },
    orderBy: [
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
  });
});

export const getPublishedTemplates = cache(async () => {
  return prisma.websiteTemplate.findMany({
    where: { isPublished: true },
    orderBy: [
      { isFeatured: "desc" },
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
  });
});

export const getPublishedCaseStudies = cache(async () => {
  return prisma.caseStudy.findMany({
    where: { isPublished: true },
    orderBy: [
      { order: "asc" },
      { createdAt: "desc" },
    ],
  });
});
