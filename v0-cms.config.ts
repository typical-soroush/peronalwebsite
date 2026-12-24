import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      body: false,
      titleField: 'title',
      sortBy: 'year',
      sortOrder: 'desc',
      schema: z.object({
        title: z.string().min(1),
        shortName: z.string().min(1),
        tagline: fields.textarea(),
        description: fields.textarea(),
        tech: z.array(z.string()).default([]),
        year: z.string().min(4),
        image: fields.image(),
        imageFit: z.enum(['cover', 'contain']).default('cover'),
        liveUrl: fields.url(),
        sourceUrl: fields.url().optional(),
        accent: fields.color(),
        status: z.enum(['draft', 'published']).default('draft'),
      }),
    }),
  },
})
