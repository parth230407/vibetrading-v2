import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  Clock3,
  FileText,
  ShieldAlert,
  Sparkles,
  Wallet,
} from 'lucide-react'
import './DemoTradingTerminal.css'

const demoAssets = {
  BTC: {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 63420,
    priceLabel: '$63,420.00',
    change: '+1.8%',
    volume: '$8.4B',
    range: '$61,980 — $64,120',
    unit: 'USD',
    series: [132, 119, 126, 108, 115, 101, 107, 93, 101, 82, 91, 73, 86, 66, 75, 58],
  },
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3280,
    priceLabel: '$3,280.00',
    change: '-0.6%',
    volume: '$3.1B',
    range: '$3,190 — $3,340',
    unit: 'USD',
    series: [70, 78, 64, 75, 58, 66, 53, 61, 45, 58, 43, 52, 37, 47, 31, 42],
  },
  NIFTY: {
    symbol: 'NIFTY',
    name: 'NIFTY 50',
    price: 22460,
    priceLabel: '22,460 pts',
    change: '+0.4%',
    volume: '1.7B units',
    range: '22,210 — 22,580 pts',
    unit: 'PTS',
    series: [112, 103, 97, 106, 91, 99, 85, 94, 78, 88, 73, 82, 67, 76, 58, 70],
  },
}

const sampleActivity = [
  { id: 'sample-1', asset: 'BTC', title: 'Example asset selected', detail: 'Research terminal preview', tag: 'DEMO' },
  { id: 'sample-2', asset: 'ETH', title: 'Order preview viewed', detail: 'No order submitted', tag: 'DEMO ONLY' },
  { id: 'sample-3', asset: 'NIFTY', title: 'Side control explored', detail: 'Interface interaction only', tag: 'SIMULATED' },
]

function formatOrderValue(value, unit) {
  const rounded = Number(value.toFixed(2))
  if (unit === 'PTS') return `${rounded.toLocaleString('en-US')} pts`
  return `$${rounded.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function DemoAssetChart({ asset }) {
  const values = asset.series
  const low = Math.min(...values) - 10
  const high = Math.max(...values) + 10
  const yFor = (value) => 220 - ((value - low) / (high - low)) * 152
  const candles = values.map((close, index) => {
    const offsets = [2, -3, 4, -2, 3, -4, 2, -3, 4, -2, 3, -3, 2, -4, 3, -1]
    const open = (index === 0 ? close + 8 : values[index - 1]) + offsets[index]
    const wick = 5 + ((index * 3) % 8)
    const x = 58 + index * 39
    return {
      close: yFor(close),
      high: yFor(Math.max(open, close) + wick),
      isUp: close >= open,
      low: yFor(Math.min(open, close) - wick),
      open: yFor(open),
      volume: 10 + ((index * 7) % 18),
      x,
    }
  })
  const linePath = values.map((value, index) => `${index === 0 ? 'M' : 'L'} ${58 + index * 39} ${yFor(value)}`).join(' ')
  const areaPath = `${linePath} L 643 238 L 58 238 Z`
  const clipId = `terminal-chart-clip-${asset.symbol.toLowerCase()}`
  const fillId = `terminal-chart-fill-${asset.symbol.toLowerCase()}`

  return (
    <svg
      className="terminal-chart-svg"
      viewBox="0 0 680 340"
      role="img"
      aria-label={`Fictional ${asset.symbol} price chart, simulated demo data`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9ef91" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#b9ef91" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="terminal-chart-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect className="terminal-chart-reveal" x="46" y="24" width="0" height="305" />
        </clipPath>
      </defs>

      {[40, 84, 128, 172, 216].map((y) => <line className="terminal-chart-grid" key={y} x1="46" y1={y} x2="650" y2={y} />)}
      {[58, 204, 350, 496, 642].map((x) => <line className="terminal-chart-grid terminal-chart-grid-vertical" key={x} x1={x} y1="24" x2={x} y2="270" />)}
      <text x="48" y="17" className="terminal-chart-label">ILLUSTRATIVE PRICE SERIES</text>
      <g clipPath={`url(#${clipId})`}>
        <path d={areaPath} fill={`url(#${fillId})`} className="terminal-chart-area" />
        <path d={linePath} className="terminal-chart-line" />
        {candles.map(({ close, high, isUp, low: candleLow, open, volume, x }, index) => (
          <g className={`terminal-candle${isUp ? ' is-up' : ' is-down'}`} key={`${asset.symbol}-${index}`} style={{ '--candle-index': index }}>
            <line x1={x} y1={high} x2={x} y2={candleLow} className="terminal-candle-wick" />
            <rect x={x - 7} y={Math.min(open, close)} width="14" height={Math.max(6, Math.abs(open - close))} rx="2" className="terminal-candle-body" />
            <rect x={x - 4} y={320 - volume * 1.45} width="8" height={volume * 1.45} rx="1.5" className="terminal-volume-bar" />
          </g>
        ))}
        <rect x="46" y="24" width="604" height="305" fill="url(#terminal-chart-sheen)" className="terminal-chart-sheen" />
      </g>
      <line x1="46" y1="252" x2="650" y2="252" className="terminal-volume-rule" />
      <text x="49" y="269" className="terminal-chart-volume-label">DEMO VOLUME</text>
      {[{ x: 58, text: '09:00' }, { x: 204, text: '11:00' }, { x: 350, text: '13:00' }, { x: 496, text: '15:00' }, { x: 642, text: '17:00' }].map(({ x, text }) => (
        <text className="terminal-chart-time" key={text} x={x} y="333">{text}</text>
      ))}
    </svg>
  )
}

function DemoTradingTerminal() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeSymbol, setActiveSymbol] = useState('BTC')
  const [side, setSide] = useState('buy')
  const [quantity, setQuantity] = useState('0.25')
  const [confirmation, setConfirmation] = useState(null)
  const [activity, setActivity] = useState(sampleActivity)
  const asset = demoAssets[activeSymbol]
  const numericQuantity = Math.max(0, Number(quantity) || 0)
  const orderValue = numericQuantity * asset.price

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
    }, { threshold: 0.12 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  function clearConfirmation() {
    setConfirmation(null)
  }

  function chooseAsset(symbol) {
    setActiveSymbol(symbol)
    clearConfirmation()
  }

  function previewDemoOrder() {
    if (numericQuantity <= 0) return
    const snapshot = {
      asset: asset.symbol,
      assetName: asset.name,
      side,
      quantity: numericQuantity,
      value: formatOrderValue(orderValue, asset.unit),
    }
    setConfirmation(snapshot)
    setActivity((current) => [
      {
        id: `${Date.now()}-${current.length}`,
        asset: asset.symbol,
        title: `${side === 'buy' ? 'Buy' : 'Sell'} preview opened`,
        detail: 'Demo summary viewed · nothing submitted',
        tag: 'DEMO ONLY',
      },
      ...current,
    ].slice(0, 4))
  }

  return (
    <section
      ref={sectionRef}
      className={`terminal-section${isVisible ? ' is-visible' : ''}`}
      id="demo-terminal"
      aria-labelledby="terminal-title"
    >
      <div className="page-width terminal-section-inner">
        <header className="section-intro terminal-intro">
          <span className="section-eyebrow">THE INTERFACE CONCEPT</span>
          <h2 id="terminal-title">A trading terminal, reimagined as a demo.</h2>
          <p>Explore a simulated order workflow and see how a focused research workspace could bring the pieces together.</p>
        </header>

        <div className="terminal-wrap">
          <div className="terminal-floating-panel terminal-float-top" aria-hidden="true">
            <span className="terminal-float-icon"><ShieldAlert size={16} /></span>
            <span><small>MODE</small><strong>SIMULATED ONLY</strong></span>
            <i />
          </div>
          <div className="terminal-floating-panel terminal-float-side" aria-hidden="true">
            <span className="terminal-float-icon"><FileText size={16} /></span>
            <span><small>ORDER FLOW</small><strong>Preview, never submit</strong></span>
          </div>

          <div className="terminal-workspace">
            <header className="terminal-topbar">
              <div className="terminal-brand">
                <span className="terminal-brand-icon"><Sparkles size={19} aria-hidden="true" /></span>
                <span><strong>VibeTrading Terminal</strong><small>Illustrative product workspace</small></span>
              </div>
              <div className="terminal-topbar-right">
                <span className="terminal-demo-badge"><i /> DEMO ENVIRONMENT</span>
                <span className="terminal-session-label"><Activity size={14} aria-hidden="true" /> SIMULATED SESSION</span>
              </div>
            </header>

            <div className="terminal-layout">
              <div className="terminal-market-column">
                <article className="terminal-asset-card">
                  <div className="terminal-asset-head">
                    <div className="terminal-asset-identity">
                      <span className={`terminal-asset-symbol terminal-symbol-${asset.symbol.toLowerCase()}`}>{asset.symbol.slice(0, 1)}</span>
                      <span><strong>{asset.name} <i>{asset.symbol}</i></strong><small>FICTIONAL ASSET · DEMO QUOTE</small></span>
                    </div>
                    <span className="terminal-asset-market-state"><i /> SIMULATED</span>
                  </div>
                  <div className="terminal-asset-price-row">
                    <div><small>ILLUSTRATIVE REFERENCE VALUE</small><strong>{asset.priceLabel}</strong></div>
                    <div className={`terminal-price-change${asset.change.startsWith('+') ? ' is-up' : ' is-down'}`}>
                      {asset.change.startsWith('+') ? <ArrowUpRight size={17} aria-hidden="true" /> : <ArrowDownRight size={17} aria-hidden="true" />}
                      <span><strong>{asset.change}</strong><small>DEMO MOVEMENT</small></span>
                    </div>
                  </div>
                  <div className="terminal-chart-panel">
                    <div className="terminal-chart-panel-head">
                      <div><strong>Price activity</strong><small>Fictional candlesticks · illustrative only</small></div>
                      <span className="terminal-timeframe">1D <i>DEMO</i></span>
                    </div>
                    <div className="terminal-chart-legend"><span><i className="is-positive" /> Sample rise</span><span><i className="is-negative" /> Sample pullback</span><span><i className="is-volume" /> Volume</span></div>
                    <DemoAssetChart key={asset.symbol} asset={asset} />
                    <div className="terminal-chart-foot"><span>ALL CHART MARKS ARE SIMULATED</span><span>NO LIVE OR HISTORICAL FEED</span></div>
                  </div>
                  <div className="terminal-asset-metrics">
                    <div><span>DEMO VOLUME</span><strong>{asset.volume}</strong><small>Illustrative units</small></div>
                    <div><span>SIMULATED RANGE</span><strong>{asset.range}</strong><small>Fictional context</small></div>
                    <div><span>MARKET STATUS</span><strong className="terminal-market-status"><i /> Demo view</strong><small>Not a live session</small></div>
                  </div>
                </article>

                <article className="terminal-activity-card">
                  <header className="terminal-panel-heading">
                    <div><span className="terminal-panel-icon"><Clock3 size={16} aria-hidden="true" /></span><span><strong>Recent demo activity</strong><small>Sample interface events · no executed orders</small></span></div>
                    <span className="terminal-activity-count">{activity.length.toString().padStart(2, '0')} EVENTS</span>
                  </header>
                  <div className="terminal-activity-list" aria-live="polite">
                    {activity.map((event) => (
                      <div className="terminal-activity-row" key={event.id}>
                        <span className="terminal-activity-mark"><ArrowLeftRight size={14} aria-hidden="true" /></span>
                        <span className="terminal-activity-text"><strong>{event.title}</strong><small>{event.detail}</small></span>
                        <span className="terminal-activity-asset">{event.asset}</span>
                        <span className="terminal-activity-tag">{event.tag}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <aside className="terminal-order-column" aria-label="Simulated order configuration">
                <article className="terminal-balance-card">
                  <div className="terminal-balance-top"><span className="terminal-balance-icon"><Wallet size={17} aria-hidden="true" /></span><span>DEMO BALANCE</span><span className="terminal-balance-pill">SIMULATED</span></div>
                  <strong>$25,000.00</strong>
                  <small>Fictional interface balance · no funds attached</small>
                  <div className="terminal-balance-line"><i /></div>
                  <span className="terminal-balance-caption">DEMO ACCOUNT · NOT REAL MONEY</span>
                </article>

                <article className="terminal-order-card">
                  <header className="terminal-order-heading">
                    <span className="terminal-order-step">01</span>
                    <span><small>SIMULATED ORDER TICKET</small><strong>Configure a preview</strong></span>
                    <CircleHelp size={17} aria-hidden="true" />
                  </header>

                  <div className="terminal-side-toggle" role="group" aria-label="Choose a demo order side">
                    <button className={side === 'buy' ? 'is-active is-buy' : ''} type="button" aria-pressed={side === 'buy'} onClick={() => { setSide('buy'); clearConfirmation() }}>
                      <ArrowDownRight size={17} aria-hidden="true" /> Buy
                    </button>
                    <button className={side === 'sell' ? 'is-active is-sell' : ''} type="button" aria-pressed={side === 'sell'} onClick={() => { setSide('sell'); clearConfirmation() }}>
                      <ArrowUpRight size={17} aria-hidden="true" /> Sell
                    </button>
                  </div>

                  <div className="terminal-order-form">
                    <label className="terminal-form-label" htmlFor="terminal-asset">Demo asset <span>SIMULATED</span></label>
                    <div className="terminal-select-wrap">
                      <select id="terminal-asset" value={activeSymbol} onChange={(event) => chooseAsset(event.target.value)}>
                        {Object.values(demoAssets).map((item) => <option value={item.symbol} key={item.symbol}>{item.symbol} · {item.name} · Demo</option>)}
                      </select>
                      <span className="terminal-select-arrow" aria-hidden="true">⌄</span>
                    </div>

                    <div className="terminal-quantity-label-row">
                      <label className="terminal-form-label" htmlFor="terminal-quantity">Illustrative quantity</label>
                      <span>DEMO UNITS</span>
                    </div>
                    <div className="terminal-quantity-input">
                      <input id="terminal-quantity" type="number" min="0.01" step="0.01" inputMode="decimal" value={quantity} onChange={(event) => { setQuantity(event.target.value); clearConfirmation() }} aria-describedby="terminal-quantity-help" />
                      <span>{activeSymbol === 'NIFTY' ? 'PTS' : activeSymbol}</span>
                    </div>
                    <small className="terminal-field-help" id="terminal-quantity-help">Adjusting this number only updates the demo calculation.</small>

                    <div className="terminal-value-row"><span>Simulated order value</span><strong>{formatOrderValue(orderValue, asset.unit)}</strong></div>
                    <div className="terminal-estimate-note"><Activity size={14} aria-hidden="true" /> Calculated from fictional reference values</div>

                    <div className="terminal-summary-card">
                      <div className="terminal-summary-head"><span>DEMO ORDER SUMMARY</span><span className={`terminal-summary-side ${side}`}>{side.toUpperCase()} PREVIEW</span></div>
                      <dl>
                        <div><dt>Asset</dt><dd>{asset.symbol} <small>SIMULATED</small></dd></div>
                        <div><dt>Quantity</dt><dd>{numericQuantity.toLocaleString('en-US', { maximumFractionDigits: 4 })} {activeSymbol === 'NIFTY' ? 'pts' : asset.symbol}</dd></div>
                        <div><dt>Illustrative value</dt><dd>{formatOrderValue(orderValue, asset.unit)}</dd></div>
                      </dl>
                      <p><ShieldAlert size={13} aria-hidden="true" /> Nothing is sent to an exchange or trading service.</p>
                    </div>

                    <button className="terminal-preview-button" type="button" onClick={previewDemoOrder} disabled={numericQuantity <= 0}>
                      <span>Preview Demo Order</span><ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                    <p className="terminal-no-submit-note">Preview only. No order is submitted or executed.</p>
                  </div>
                </article>

                {confirmation && (
                  <section className="terminal-confirmation" role="status" aria-live="polite">
                    <div className="terminal-confirmation-icon"><Check size={18} aria-hidden="true" /></div>
                    <div className="terminal-confirmation-content">
                      <span className="terminal-confirmation-tag">DEMO ONLY · PREVIEW READY</span>
                      <h3>{confirmation.side === 'buy' ? 'Buy' : 'Sell'} preview for {confirmation.asset}</h3>
                      <p>{confirmation.quantity.toLocaleString('en-US', { maximumFractionDigits: 4 })} {confirmation.asset === 'NIFTY' ? 'pts' : confirmation.asset} · Illustrative value {confirmation.value}</p>
                      <small>This is a local visual summary. Nothing was submitted or executed.</small>
                    </div>
                  </section>
                )}
              </aside>
            </div>

            <footer className="terminal-disclaimer"><ShieldAlert size={15} aria-hidden="true" /><span><strong>SIMULATED INTERFACE</strong> · All values and activity are fictional. No exchange, broker, wallet, payment system, or live market data is connected.</span></footer>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DemoTradingTerminal
