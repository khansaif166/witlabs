import { defineCollection, z } from 'astro:content';
import { verticalKeys } from '../data/verticals';

const insights = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    publishDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('WitLabs Team'),
    category: z.enum([
      'SEO', 'Digital Marketing', 'Web Design',
      'Business Growth', 'Automation', 'Case Study',
    ]),
    readTime: z.number(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    seoTitle: z.string().max(60).optional(),
    seoDescription: z.string().max(160).optional(),
    seo_title: z.string().max(60).optional(),
    seo_description: z.string().max(160).optional(),
    keywords: z.array(z.string()).optional(),
    ogImage: z.string().optional(),
    ogImageWidth: z.number().optional(),
    ogImageHeight: z.number().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

// Keys must match the `caseStudyService` values in src/data/services.ts
export const serviceKeys = ['website-design', 'seo', 'digital-marketing', 'lms-app'] as const;

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    client: z.string(),
    title: z.string(),
    description: z.string().max(160),
    industry: z.string(),
    location: z.string(),
    url: z.string().url().optional(),
    image: z.string().optional(),
    services: z.array(z.enum(serviceKeys)).min(1),
    // Industry categories (see src/data/verticals.ts)
    verticals: z.array(z.enum(verticalKeys)).default([]),
    projectType: z.string(),
    summary: z.string(),
    challenge: z.string(),
    approach: z.array(z.string()),
    scope: z.array(z.string()),
    // Real, verifiable outcomes only. Leave empty until you have the numbers;
    // the results block is hidden when this list is empty.
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    testimonial: z.object({ quote: z.string(), author: z.string() }).optional(),
    order: z.number().default(99),
    draft: z.boolean().default(false),
    seoTitle: z.string().max(60).optional(),
    publishDate: z.date(),
    updatedDate: z.date().optional(),
  }),
});

export const collections = { insights, 'case-studies': caseStudies };
