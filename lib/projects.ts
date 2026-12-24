import { cms } from '@/lib/cms'

export type Project = {
  id: string
  name: string
  shortName: string
  tagline: string
  description: string
  tech: string[]
  year: string
  image: string
  imageFit: 'cover' | 'contain'
  liveUrl: string
  sourceUrl?: string
  accent: string
}

export async function getProjects(): Promise<Project[]> {
  const entries = await cms.getEntries('projects')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .map(({ slug, data }) => ({
      id: slug,
      name: data.title,
      shortName: data.shortName,
      tagline: data.tagline,
      description: data.description,
      tech: data.tech,
      year: data.year,
      image: data.image,
      imageFit: data.imageFit,
      liveUrl: data.liveUrl,
      sourceUrl: data.sourceUrl,
      accent: data.accent,
    }))
}
