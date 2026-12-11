import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CircleAlert,
  Gauge,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import './MarketInsights.css'

const markets = {
  BTC: {
    name: 'Bitcoin',
    category: 'DIGITAL ASSET · DEMO',
    price: '$63,420.00',
    movement: '+1.8%',
    volume: '$8.4B',
    risk: 72,
    riskLabel: 'Higher sample range',
    sparkline: [20, 26, 23, 35, 31, 41, 34, 48, 42, 57, 51, 65],
    summary: 'This fictional BTC example gives a rising sample series to examine. A useful research exercise is to separate the visible movement from any explanation for it, then check what information would be needed to support that explanation.',
    bullish: 'In a hypothetical upward scenario, interest in the example could remain steady while the sample series moves higher. This is a prompt for asking what evidence might support that path, not a forecast.',
    bearish: 'In a hypothetical downward scenario, changing sentiment or new uncertainty could coincide with a lower sample range. It is a reminder to consider what could challenge an initial view, not a prediction.',
  },
  ETH: {
    name: 'Ethereum',
    category: 'DIGITAL ASSET · DEMO',
    price: '$3,280.00',
    movement: '-0.6%',
    volume: '$3.1B',
    risk: 58,
    riskLabel: 'Mid sample range',
    sparkline: [56, 62, 49, 55, 43, 51, 39, 46, 36, 43, 31, 38],
    summary: 'This fictional ETH example moves in both directions across the sample window. Use it to practice comparing time ranges and noting uncertainty before drawing conclusions about a market story.',
    bullish: 'In a hypothetical upward scenario, the sample series could recover as interest in the example strengthens. Consider which assumptions that explanation relies on and what independent sources could help check them.',
    bearish: 'In a hypothetical downward scenario, the sample series could continue to soften if uncertainty increased. The exercise is to list possible causes and evidence that could disprove the idea, not to anticipate a real move.',
  },
  NIFTY: {
    name: 'NIFTY 50',
    category: 'INDEX EXAMPLE · DEMO',
    price: '22,460 pts',
    movement: '+0.4%',
    volume: '1.7B units',
    risk: 46,
    riskLabel: 'Mid sample range',
    sparkline: [31, 36, 34, 44, 40, 47, 43, 51, 45, 53, 49, 58],
    summary: 'This fictional NIFTY example offers a steady-looking sample path for practicing context checks. Compare the chosen window with the question being asked, and keep the illustrative values separate from real index information.',
    bullish: 'In a hypothetical upward scenario, the sample index could edge higher alongside supportive conditions in the fictional example. Explore which conditions matter and whether they are actually present in verified sources.',
    bearish: 'In a hypothetical downward scenario, a change in expectations could accompany a lower sample path. Listing alternate explanations is useful practice; this fictional case says nothing about future index performance.',
  },
}

const ranges = ['1D', '1W', '1M', '1Y']
const rangeLabels = {
  '1D': ['09:00', '11:00', '13:00', '15:00', '17:00'],
  '1W': ['MON', 'TUE', 'WED', 'THU', 'FRI'],
  '1M': ['WK 01', 'WK 02', 'WK 03', 'WK 04', 'NOW'],
  '1Y': ['JAN', 'APR', 'JUL', 'OCT', 'NOW'],
}

function makeIllustrativeSeries(symbol, range) {
  const marketSeed = { BTC: 2, ETH: 5, NIFTY: 8 }[symbol]
  const rangeSeed = ranges.indexOf(range) + 1
  return Array.from({ length: 36 }, (_, index) => {
    const wave = Math.sin(index * 0.62 + marketSeed) * 10
    const secondWave = Math.cos(index * 0.29 + rangeSeed * 0.9) * 7
    const texture = ((index * 7 + marketSeed * 3 + rangeSeed) % 9) - 4
    const drift = Math.sin(rangeSeed * 1.7 + marketSeed * 0.8) * 5
    return 54 + wave + secondWave + texture * 1.5 + drift
  })
}

function pointsFor(values) {
  const left = 58
  const right = 806
  const top = 30
  const bottom = 268
  const min = Math.min(...values) - 8
  const max = Math.max(...values) + 8
  const span = max - min || 1

  return values.map((value, index) => ({
    x: left + (index / (values.length - 1)) * (right - left),
    y: bottom - ((value - min) / span) * (bottom - top),
  }))
}

function makePath(points) {
  return points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ')
}

function MiniSparkline({ asset, symbol }) {
  const points = pointsFor(asset.sparkline, 120, 42).map(({ x, y }) => ({
    x: 4 + ((x - 58) / (806 - 58)) * 112,
    y: 4 + ((y - 30) / (268 - 30)) * 34,
  }))
  const path = makePath(points)
  const fill = `${path} L 116 40 L 4 40 Z`
  const fillId = `mi-spark-fill-${symbol.toLowerCase()}`

  return (
    <svg className="mi-market-sparkline" viewBox="0 0 120 44" aria-hidden="true">
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9ef91" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#b9ef91" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#${fillId})`} />
      <path d={path} className="mi-sparkline-path" />
    </svg>
  )
}

function TrendChart({ symbol, range }) {
  const values = makeIllustrativeSeries(symbol, range)
  const points = pointsFor(values)
  const linePath = makePath(points)
  const areaPath = `${linePath} L ${points.at(-1).x} 268 L ${points[0].x} 268 Z`
  const gradientId = `mi-trend-fill-${symbol.toLowerCase()}-${range.toLowerCase()}`
  const clipId = `mi-trend-clip-${symbol.toLowerCase()}-${range.toLowerCase()}`
  const xLabels = rangeLabels[range]
  const lastPoint = points.at(-1)

  return (
    <svg
      key={`${symbol}-${range}`}
      className="mi-trend-svg"
      viewBox="0 0 820 330"
      role="img"
      aria-label={`Fictional ${symbol} chart for ${range}, illustrative demo points only`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9ef91" stopOpacity="0.25" />
          <stop offset="70%" stopColor="#7bc57a" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#7bc57a" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect className="mi-trend-reveal" x="52" y="15" width="760" height="270" />
        </clipPath>
      </defs>

      {[48, 103, 158, 213, 268].map((y) => (
        <g key={y}>
          <line className="mi-chart-grid" x1="58" y1={y} x2="806" y2={y} />
          <text className="mi-chart-y-label" x="0" y={y + 3}>{`DEMO ${(100 - (y - 48) * 0.13).toFixed(0)}`}</text>
        </g>
      ))}
      {[58, 245, 432, 619, 806].map((x) => (
        <line key={x} className="mi-chart-grid mi-chart-grid-vertical" x1={x} y1="30" x2={x} y2="268" />
      ))}

      <g clipPath={`url(#${clipId})`}>
        <path d={areaPath} fill={`url(#${gradientId})`} className="mi-chart-area" />
        <path d={linePath} className="mi-chart-line" pathLength="1" />
      </g>
      <circle className="mi-chart-end-glow" cx={lastPoint.x} cy={lastPoint.y} r="9" />
      <circle className="mi-chart-end-point" cx={lastPoint.x} cy={lastPoint.y} r="4.5" />

      {xLabels.map((label, index) => (
        <text className="mi-chart-x-label" key={label} x={58 + (index / (xLabels.length - 1)) * (806 - 58)} y="307" textAnchor={index === 0 ? 'start' : index === xLabels.length - 1 ? 'end' : 'middle'}>{label}</text>
      ))}
      <text className="mi-chart-axis-caption" x="58" y="326">ILLUSTRATIVE INDEX LEVEL · SIMULATED</text>
    </svg>
  )
}

function MarketInsights() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeSymbol, setActiveSymbol] = useState('BTC')
  const [activeRange, setActiveRange] = useState('1D')
  const market = markets[activeSymbol]
  const isPositive = market.movement.startsWith('+')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.08 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="market-insights"
      className={`market-insights-section${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="market-insights-title"
    >
      <div className="page-width mi-section-inner">
        <header className="section-intro mi-section-intro">
          <span className="section-eyebrow">MARKET INSIGHTS &amp; ANALYSIS</span>
          <h2 id="market-insights-title">See the pieces. Keep the context.</h2>
          <p>Explore a fictional market snapshot, compare illustrative scenarios, and practice asking better research questions.</p>
        </header>

        <div className="mi-shell">
          <div className="mi-floating-note mi-floating-note-left" aria-hidden="true">
            <span className="mi-floating-note-icon"><Activity size={15} /></span>
            <span><small>DATA MODE</small><strong>SIMULATED ONLY</strong></span>
          </div>
          <div className="mi-floating-note mi-floating-note-right" aria-hidden="true">
            <span className="mi-floating-note-icon"><BarChart3 size={15} /></span>
            <span><small>CHART SERIES</small><strong>FICTIONAL POINTS</strong></span>
          </div>

          <div className="mi-dashboard">
            <header className="mi-dashboard-header">
              <div className="mi-dashboard-brand">
                <span className="mi-brand-icon"><BarChart3 size={18} aria-hidden="true" /></span>
                <span><strong>Market intelligence</strong><small>VibeTrading research view</small></span>
              </div>
              <div className="mi-dashboard-status"><i /> DEMO / SIMULATED</div>
            </header>

            <div className="mi-overview-heading">
              <div><span className="mi-overline">01 / MARKET OVERVIEW</span><h3>Illustrative market examples</h3></div>
              <span className="mi-small-disclaimer">Fictional values · no live feed</span>
            </div>

            <div className="mi-market-cards" role="group" aria-label="Select an illustrative market example">
              {Object.entries(markets).map(([symbol, item], index) => {
                const positive = item.movement.startsWith('+')
                return (
                  <button
                    className={`mi-market-card${activeSymbol === symbol ? ' is-selected' : ''}`}
                    type="button"
                    key={symbol}
                    aria-pressed={activeSymbol === symbol}
                    onClick={() => setActiveSymbol(symbol)}
                    style={{ '--mi-card-delay': `${index * 75}ms` }}
                  >
                    <span className="mi-market-card-top"><span className={`mi-asset-mark mi-asset-${symbol.toLowerCase()}`}>{symbol === 'BTC' ? '₿' : symbol === 'ETH' ? 'Ξ' : 'N'}</span><span className="mi-asset-label"><strong>{symbol}</strong><small>{item.category}</small></span><span className="mi-card-state">DEMO</span></span>
                    <span className="mi-market-card-data"><strong>{item.price}</strong><span className={`mi-market-movement${positive ? ' is-positive' : ' is-negative'}`}>{positive ? <ArrowUpRight size={15} aria-hidden="true" /> : <ArrowDownRight size={15} aria-hidden="true" />}{item.movement}</span></span>
                    <span className="mi-market-card-bottom"><span><small>SIMULATED VOLUME</small><b>{item.volume}</b></span><MiniSparkline asset={item} symbol={symbol} /></span>
                  </button>
                )
              })}
            </div>

            <div className="mi-primary-grid">
              <article className="mi-panel mi-chart-panel" aria-label="Illustrative market trend chart">
                <div className="mi-panel-heading mi-chart-heading">
                  <div><span className="mi-overline">02 / MARKET TREND</span><h3>Sample price movement</h3><p>Fictional historical points · no real market history</p></div>
                  <span className="mi-chart-symbol">{activeSymbol}<small>SIMULATED</small></span>
                </div>
                <div className="mi-chart-toolbar">
                  <span className="mi-chart-key"><i /> DEMO SERIES</span>
                  <div className="mi-range-picker" role="group" aria-label="Select illustrative chart time range">
                    {ranges.map((range) => (
                      <button type="button" key={range} className={activeRange === range ? 'is-active' : ''} aria-pressed={activeRange === range} onClick={() => setActiveRange(range)}>{range}</button>
                    ))}
                  </div>
                </div>
                <div className="mi-chart-canvas"><TrendChart key={`${activeSymbol}-${activeRange}`} symbol={activeSymbol} range={activeRange} /></div>
                <div className="mi-chart-disclaimer"><ShieldAlert size={13} aria-hidden="true" /><span>Illustrative chart points only · not live or actual past performance</span></div>
              </article>

              <aside className="mi-side-stack">
                <article className="mi-panel mi-selected-market-panel">
                  <header className="mi-panel-mini-heading"><span className="mi-mini-icon"><Activity size={15} aria-hidden="true" /></span><span><small>SELECTED EXAMPLE</small><strong>Market overview</strong></span><span className="mi-demo-pill">DEMO</span></header>
                  <div className="mi-selected-asset"><span>{market.name}</span><small>{activeSymbol} · SIMULATED</small></div>
                  <div className="mi-selected-price"><strong>{market.price}</strong><span className={`mi-market-movement${isPositive ? ' is-positive' : ' is-negative'}`}>{isPositive ? <ArrowUpRight size={15} aria-hidden="true" /> : <ArrowDownRight size={15} aria-hidden="true" />}{market.movement}</span></div>
                  <div className="mi-selected-metrics"><div><small>DEMO VOLUME</small><strong>{market.volume}</strong></div><div><small>FICTIONAL RISK METER</small><strong>{market.risk}/100</strong></div></div>
                  <p>These values are made-up examples to show how a summary could be organized.</p>
                </article>

                <article className="mi-summary-panel">
                  <div className="mi-summary-glow" aria-hidden="true" />
                  <header className="mi-summary-heading"><span className="mi-summary-icon"><Sparkles size={17} aria-hidden="true" /></span><span><small>05 / AI MARKET SUMMARY</small><strong>Research note</strong></span><span className="mi-scripted-badge">PREWRITTEN DEMO</span></header>
                  <div className="mi-summary-label"><i /> SIMULATED EXPLANATION</div>
                  <p>{market.summary}</p>
                  <footer><span className="mi-summary-mark">VT</span><span>Educational interface preview<br /><b>No AI model is connected</b></span></footer>
                </article>
              </aside>
            </div>

            <div className="mi-analysis-grid">
              <section className="mi-panel mi-scenarios-panel" aria-labelledby="mi-scenarios-title">
                <div className="mi-panel-heading mi-analysis-heading"><div><span className="mi-overline">03 / HYPOTHETICAL SCENARIOS</span><h3 id="mi-scenarios-title">Consider more than one path</h3></div><span className="mi-scenario-disclaimer">Neither path is certain</span></div>
                <div className="mi-scenario-cards">
                  <article className="mi-scenario-card mi-bull-card">
                    <header><span className="mi-scenario-icon"><ArrowUpRight size={17} aria-hidden="true" /></span><span><small>HYPOTHETICAL UPWARD PATH</small><strong>Bullish scenario</strong></span><span className="mi-scenario-tag">ILLUSTRATIVE</span></header>
                    <p>{market.bullish}</p>
                    <div className="mi-factor-list"><span>Possible factors</span><i>Example demand</i><i>Changing expectations</i></div>
                  </article>
                  <article className="mi-scenario-card mi-bear-card">
                    <header><span className="mi-scenario-icon"><ArrowDownRight size={17} aria-hidden="true" /></span><span><small>HYPOTHETICAL DOWNWARD PATH</small><strong>Bearish scenario</strong></span><span className="mi-scenario-tag">ILLUSTRATIVE</span></header>
                    <p>{market.bearish}</p>
                    <div className="mi-factor-list"><span>Possible factors</span><i>New uncertainty</i><i>Weaker sentiment</i></div>
                  </article>
                </div>
              </section>

              <section className="mi-panel mi-risk-panel" aria-labelledby="mi-risk-title">
                <div className="mi-panel-heading mi-risk-heading"><span className="mi-risk-main-icon"><Gauge size={17} aria-hidden="true" /></span><div><span className="mi-overline">04 / RISK ANALYSIS</span><h3 id="mi-risk-title">Risk &amp; uncertainty</h3></div></div>
                <div className="mi-risk-meter-head"><span>Fictional demo range</span><strong>{market.risk}<small>/ 100</small></strong></div>
                <div className="mi-risk-meter" role="meter" aria-label={`Illustrative risk meter for ${activeSymbol}`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={market.risk} aria-valuetext={`${market.risk} out of 100, ${market.riskLabel}`}><span style={{ '--mi-meter-value': `${market.risk}%` }} /></div>
                <div className="mi-risk-meter-labels"><span>LOWER DEMO RANGE</span><strong>{market.riskLabel.toUpperCase()}</strong><span>HIGHER DEMO RANGE</span></div>
                <p className="mi-risk-copy">Volatility means values can move around. A risk score here is fictional and cannot measure what might happen in a real market.</p>
                <div className="mi-risk-factors">
                  <article><span><CircleAlert size={14} aria-hidden="true" /></span><div><strong>Short sample window</strong><small>A brief view can miss important context.</small></div></article>
                  <article><span><Activity size={14} aria-hidden="true" /></span><div><strong>Values can vary</strong><small>Market conditions are not steady or certain.</small></div></article>
                  <article><span><ShieldAlert size={14} aria-hidden="true" /></span><div><strong>Source checks matter</strong><small>This fictional panel does not verify information.</small></div></article>
                </div>
              </section>
            </div>

            <footer className="mi-dashboard-disclaimer"><ShieldAlert size={14} aria-hidden="true" /><span><strong>DEMO / SIMULATED ENVIRONMENT</strong> · All prices, movements, chart points, scenarios, and summaries are fictional educational examples. No live data, connected AI, financial advice, or trading functionality.</span></footer>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MarketInsights
