import { PROJECTS } from '@/lib/content'
import WorkGrid from './WorkGrid'

// Featured projects lead; each group keeps PROJECTS' reverse-chronological order.
const SORTED = [
  ...PROJECTS.filter((p) => p.featured),
  ...PROJECTS.filter((p) => !p.featured),
]

export default function WorkPage() {
  return <WorkGrid projects={SORTED} />
}
