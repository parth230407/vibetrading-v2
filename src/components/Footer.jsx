import { ArrowUpRight, ChartNoAxesCombined } from 'lucide-react'

const footerLinks = [
  { href: '#top', label: 'Home' },
  { href: '#workspace', label: 'Workspace' },
  { href: '#research-agent', label: 'Research agent' },
  { href: '#product-experience', label: 'Product experience' },
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
]

function Footer() {
  return (
    <footer className="site-footer-full">
      <div className="footer-inner page-width">
        <div className="footer-main">
          <a className="footer-brand" href="#top" aria-label="VibeTrading home">
            <span className="footer-brand-mark"><ChartNoAxesCombined size={17} aria-hidden="true" /></span>
            <span>vibe<span>trading</span></span>
          </a>
          <p>Market research, thoughtfully presented.</p>
          <a className="footer-top-link" href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="footer-nav-heading">EXPLORE VIBETRADING</span>
          {footerLinks.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
        </nav>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>Copyright {new Date().getFullYear()} VibeTrading</span>
            <span>VibeTrading is a visual product concept.</span>
          </div>
          <span className="footer-disclaimer">All displayed data and assistant responses are illustrative.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
