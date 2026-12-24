import { XpDesktop } from '@/components/xp-desktop'
import { getProjects } from '@/lib/projects'

export default async function Page() {
  const projects = await getProjects()
  return <XpDesktop projects={projects} />
}
