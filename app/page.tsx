import Link from 'next/link'
import WorkCard from '@/components/WorkCard'
import ScrollToWorkButton from '@/components/ScrollToWorkButton'
import { PROJECTS } from '@/lib/content'

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-display">I make invisible things visible.</h1>
          <p className="hero-lead">
            I&rsquo;m Megan Riel-Mehan — a visualization scientist and full-stack engineer. I build tools
            that let people interact with complex data in a meaningful way, from cell biology
            to political accountability to community resources.
          </p>
          <div className="hero-cta">
            <ScrollToWorkButton />
            <Link href="/notebook" className="link-arrow">Notebook →</Link>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Research tools and civic tech</h2>
            <Link href="/work" className="link-arrow">All projects →</Link>
          </div>
          <div className="work-grid">
            {PROJECTS.filter((p) => p.featured).map((p) => (
              <WorkCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Currently */}
      <section className="section now">
        <div className="container now-grid">
          <div className="now-item">
            <p className="now-label">Currently</p>
            <h3>Allen Institute for Cell Science</h3>
            <p>Visualization scientist and software engineer — building web tools for interactive cell biology research.</p>
          </div>
          <div className="now-item">
            <p className="now-label">Also</p>
            <h3>Town Hall Project</h3>
            <p>Lead developer — tracking lawmaker accountability to constituents since 2017.</p>
          </div>
          <div className="now-item">
            <p className="now-label">Background</p>
            <h3>PhD Chemistry, UCSF</h3>
            <p>Fine art background, UC Berkeley — chemistry, computation, and paint.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
