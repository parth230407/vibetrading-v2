import { ArrowUpRight, ChartNoAxesCombined } from 'lucide-react'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar page-width" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="VibeTrading home">
          <span className="brand-mark" aria-hidden="true">
            <ChartNoAxesCombined size={19} strokeWidth={2.1} />
          </span>
          <span>vibe<span className="brand-light">trading</span></span>
        </a>

        <div className="nav-links">
          <a href="#overview">Overview</a>
          <a href="#workspace">Workspace</a>
          <a href="#research-agent">Research agent</a>
          <a href="#approach">Our approach</a>
        </div>

        <a className="nav-cta" href="#workspace">
          Get early access <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}

export default Navbar
