import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChartNoAxesCombined,
  CircleDot,
  FileText,
  Layers3,
  Search,
} from 'lucide-react'

const researchSteps = [
  {
    Icon: Search,
    title: 'Frame a study',
    description: 'Define the question this research view is organized around.',
  },
  {
    Icon: BookOpen,
    title: 'Map the topic',
    description: 'Separate related themes from questions that still need answers.',
  },
  {
    Icon: Bookmark,
    title: 'Keep source notes',
    description: 'Record what a reference adds and what to verify next.',
  },
]

const candleCloses = [132, 124, 129, 116, 121, 110, 114, 103, 109, 96, 101, 91, 96, 84, 90, 78, 86, 74, 80, 68, 73, 62, 68, 57]
const candleOffsets = [0, 4, -5, 3, -3, 5, -4, 2, -4, 5, -3, 3, -5, 4, -3, 4, -3, 5, -2, 4, -4, 3, -2, 4]
const candleVolumes = [17, 25, 14, 21, 18, 29, 16, 24, 31, 19, 25, 35, 21, 30, 23, 34, 20, 27, 32, 24, 37, 26, 31, 39]

const candles = candleCloses.map((close, index) => {
  const open = (index === 0 ? close + 7 : candleCloses[index - 1]) + candleOffsets[index]
  const wick = 5 + (index % 4) * 2
  return {
    close,
    high: Math.max(30, Math.min(open, close) - wick),
    index,
    isUp: close < open,
    low: Math.max(open, close) + wick + (index % 3) * 2,
    open,
    volume: candleVolumes[index],
    x: 58 + index * 28,
  }
})

const metrics = [
  { label: 'DEMO VALUE', value: '$128.40', detail: 'Fictional sample series' },
  { label: 'ILLUSTRATIVE CHANGE', value: '+2.4%', detail: 'Example movement only' },
  { label: 'DEMO VOLUME', value: '0.84M', detail: 'Fictional volume context' },
]

const watchlist = [
  { name: 'Northstar Grid', code: 'FICTIONAL', value: '$41.20', change: '+0.8%', isUp: true },
  { name: 'Cedar Storage', code: 'FICTIONAL', value: '$86.10', change: '-0.3%', isUp: false },
  { name: 'Lumen Flex', code: 'FICTIONAL', value: '$23.70', change: '+1.1%', isUp: true },
]

function MarketCandlestickChart() {
  return (
    <svg
      className="product-candlestick-chart"
      viewBox="0 0 740 288"
      role="img"
      aria-label="Illustrative candlestick chart with fictional green and red candles and demo volume bars"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="product-chart-wash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a9d68c" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#a9d68c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="product-chart-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f7fbf4" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#f7fbf4" stopOpacity="0" />
        </linearGradient>
        <clipPath id="product-chart-reveal-clip">
          <rect className="product-chart-reveal-rect" x="45" y="22" width="0" height="224" />
        </clipPath>
      </defs>

      <rect x="46" y="25" width="674" height="154" rx="5" fill="url(#product-chart-wash)" />
      {[32, 68, 104, 140, 176].map((y) => (
        <g key={y}>
          <line x1="46" y1={y} x2="720" y2={y} className="product-chart-gridline" />
          <text x="5" y={y + 3} className="product-chart-axis-label">{(52 - (y - 32) / 9).toFixed(0)}.0</text>
        </g>
      ))}
      {[46, 214, 382, 550, 720].map((x) => (
        <line key={x} x1={x} y1="25" x2={x} y2="246" className="product-chart-gridline product-chart-gridline-vertical" />
      ))}

      <g clipPath="url(#product-chart-reveal-clip)">
        {candles.map(({ close, high, index, isUp, low, open, volume, x }) => {
          const bodyY = Math.min(open, close)
          const bodyHeight = Math.max(5, Math.abs(open - close))
          return (
            <g
              className={`product-candle${isUp ? ' is-up' : ' is-down'}`}
              key={index}
              style={{ '--candle-index': index }}
            >
              <line x1={x} y1={high} x2={x} y2={low} className="product-candle-wick" />
              <rect x={x - 5} y={bodyY} width="10" height={bodyHeight} rx="1.5" className="product-candle-body" />
              <rect x={x - 4} y={245 - volume} width="8" height={volume} rx="1" className="product-volume-bar" />
            </g>
          )
        })}
        <rect x="46" y="25" width="674" height="221" fill="url(#product-chart-sweep)" className="product-chart-shine" />
      </g>

      <line x1="46" y1="198" x2="720" y2="198" className="product-chart-volume-rule" />
      <text x="47" y="214" className="product-chart-volume-label">DEMO VOLUME</text>
      {[
        { x: 49, label: '09:00' },
        { x: 215, label: '11:00' },
        { x: 383, label: '13:00' },
        { x: 551, label: '15:00' },
        { x: 693, label: '17:00' },
      ].map(({ x, label }) => (
        <text className="product-chart-time-label" key={label} x={x} y="274">{label}</text>
      ))}
    </svg>
  )
}

function ResearchActivityChart() {
  return (
    <svg
      className="product-activity-chart"
      viewBox="0 0 250 100"
      role="img"
      aria-label="Illustrative line graph of fictional research activity across sample topics"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="product-activity-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#82b974" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#82b974" stopOpacity="0.015" />
        </linearGradient>
      </defs>
      {[18, 43, 68].map((y) => <line key={y} x1="8" y1={y} x2="242" y2={y} className="product-activity-gridline" />)}
      <path className="product-activity-area" d="M10 72 L48 58 L83 64 L119 38 L154 47 L191 24 L240 31 L240 78 L10 78 Z" />
      <path className="product-activity-line" d="M10 72 L48 58 L83 64 L119 38 L154 47 L191 24 L240 31" />
      {[
        { x: 10, label: 'A' },
        { x: 68, label: 'B' },
        { x: 126, label: 'C' },
        { x: 184, label: 'D' },
        { x: 240, label: 'E' },
      ].map(({ x, label }) => <text className="product-activity-axis-label" key={label} x={x} y="94">{label}</text>)}
    </svg>
  )
}

function ProductExperience() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`product-section page-width${isVisible ? ' is-visible' : ''}`}
      id="product-experience"
      aria-labelledby="product-title"
    >
      <div className="section-intro product-intro">
        <span className="section-eyebrow">THE PRODUCT EXPERIENCE</span>
        <h2 id="product-title">One study, organized around a single question.</h2>
        <p>
          A study brings its guiding question, related themes, open questions, and source notes
          into the same canvas.
        </p>
      </div>

      <div className="product-layout">
        <div className="product-points">
          <p className="product-points-intro">
            The example below follows a fictional energy topic from a starting question into themes and review notes.
          </p>
          <div className="product-step-list">
            {researchSteps.map(({ Icon, title, description }, index) => (
              <div className="product-step" key={title}>
                <span className="product-step-icon"><Icon size={16} aria-hidden="true" /></span>
                <span className="product-step-copy">
                  <small>0{index + 1}</small>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
                <ArrowRight className="product-step-arrow" size={15} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        <div className="product-visual-wrap" role="group" aria-label="Illustrative VibeTrading research dashboard">
          <div className="product-ambient-glow" aria-hidden="true" />
          <div className="product-floating-panel product-floating-top" aria-hidden="true">
            <span className="product-floating-icon"><CircleDot size={13} /></span>
            <span><small>STUDY SPACE</small><strong>Example workspace</strong></span>
            <i />
          </div>
          <div className="product-floating-panel product-floating-bottom" aria-hidden="true">
            <span className="product-floating-icon"><Bookmark size={13} /></span>
            <span><small>RESEARCH NOTE</small><strong>Saved for review - Demo</strong></span>
            <Check size={13} className="product-floating-check" />
          </div>

          <div className="product-workspace-frame">
            <header className="product-workspace-topbar">
              <div className="product-app-lockup">
                <span className="product-app-mark"><ChartNoAxesCombined size={15} aria-hidden="true" /></span>
                <span><strong>VibeTrading</strong><small>Research workspace</small></span>
              </div>
              <span className="product-demo-chip"><i /> ILLUSTRATIVE DEMO</span>
            </header>

            <div className="product-dashboard-content">
              <div className="product-dashboard-heading">
                <div><small>EXAMPLE STUDY / ENERGY SYSTEMS</small><h3>Grid storage overview</h3></div>
                <span className="product-study-status"><Layers3 size={12} aria-hidden="true" /> SAMPLE STUDY</span>
              </div>

              <div className="product-metrics" role="group" aria-label="Illustrative demo metrics">
                {metrics.map(({ label, value, detail }, index) => (
                  <article className="product-metric" key={label}>
                    <span className="product-metric-icon" aria-hidden="true">
                      {index === 0 ? <ChartNoAxesCombined size={13} /> : index === 1 ? <Activity size={13} /> : <CircleDot size={13} />}
                    </span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                    <span>{detail}</span>
                  </article>
                ))}
              </div>

              <div className="product-dashboard-grid">
                <article className="product-chart-panel">
                  <div className="product-panel-heading">
                    <span><small>FICTIONAL SERIES</small><strong>Illustrative market view</strong></span>
                    <span className="product-chart-period">DEMO | 1D</span>
                  </div>
                  <div className="product-chart-key"><i /> Sample series <span>All values illustrative</span></div>
                  <MarketCandlestickChart />
                </article>

                <div className="product-side-stack">
                  <article className="product-notes-panel">
                    <div className="product-mini-heading">
                      <span><FileText size={13} aria-hidden="true" /> Research notes</span>
                      <small>FICTIONAL</small>
                    </div>
                    <div className="product-note-entry">
                      <span className="product-note-marker" />
                      <p><strong>Sample observation</strong>Grid flexibility appears as a recurring theme in this fictional example.</p>
                    </div>
                    <div className="product-note-entry">
                      <span className="product-note-marker is-lime" />
                      <p><strong>Open question</strong>Which assumptions need review against an original source?</p>
                    </div>
                  </article>

                  <article className="product-activity-panel">
                    <div className="product-mini-heading">
                      <span><Activity size={13} aria-hidden="true" /> Topic activity</span>
                      <small>DEMO SERIES</small>
                    </div>
                    <div className="product-activity-caption">Illustrative research activity - not a forecast</div>
                    <ResearchActivityChart />
                  </article>

                  <article className="product-watchlist-panel">
                    <div className="product-mini-heading">
                      <span><Bookmark size={13} aria-hidden="true" /> Example watchlist</span>
                      <small>FICTIONAL ASSETS</small>
                    </div>
                    {watchlist.map(({ change, code, isUp, name, value }) => (
                      <div className="product-watch-row" key={name}>
                        <span className="product-watch-mark"><ChartNoAxesCombined size={11} aria-hidden="true" /></span>
                        <span className="product-watch-name"><strong>{name}</strong><small>{code}</small></span>
                        <span className="product-watch-value"><strong>{value}</strong><small className={isUp ? 'is-positive' : 'is-negative'}>{change} | DEMO</small></span>
                      </div>
                    ))}
                  </article>
                </div>
              </div>

              <div className="product-dashboard-disclaimer">FICTIONAL MARKET EXAMPLES | NO LIVE FEED, PREDICTIONS, OR TRADING</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductExperience
