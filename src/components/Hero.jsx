import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import WorkspacePreview from './WorkspacePreview.jsx'

function Hero() {
  return (
    <section className="hero page-width" id="top">
      <div className="hero-copy" id="overview">
        <div className="eyebrow">
          <span className="eyebrow-mark"><Sparkles size={13} aria-hidden="true" /></span>
          VIBETRADING
        </div>
        <h1>Market intelligence,<br />meet <span>artificial intelligence.</span></h1>
        <p className="hero-description">
          Bring your market questions into focus with a calmer, clearer space for research and discovery.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#workspace">
            Explore the workspace <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#approach">
            See how it works <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-footnote" id="approach">
          <span className="footnote-dot" />
          A visual concept for smarter market research
        </div>
      </div>

      <WorkspacePreview />
    </section>
  )
}

export default Hero
