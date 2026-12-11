import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  CircleHelp,
  FileSearch,
  Landmark,
  MessageCircleMore,
  Plus,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import './MarketResearchAgent.css'

const marketExamples = {
  BTC: {
    symbol: 'BTC',
    name: 'Bitcoin example',
    value: '$63,420',
    change: '+1.8%',
    volume: '8.4B',
    overview: 'A fictional digital-asset example for organizing a first-pass research question.',
    trend: 'The sample series moves within a made-up range. Compare the time window and source definitions before interpreting any change.',
    bullish: 'In this hypothetical upward path, the sample series moves beyond its fictional range. A research question could ask what evidence supports that scenario. This is not a forecast.',
    bearish: 'In this hypothetical downward path, the sample series slips below its fictional range. A research question could examine liquidity and event context. This is not a prediction.',
    risks: ['Demo values can look more certain than they are.', 'A single sample window hides broader context.', 'This interface does not verify external sources.'],
    series: [132, 120, 126, 109, 114, 101, 107, 92, 99, 84, 92, 77, 82, 66],
  },
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum example',
    value: '$3,280',
    change: '-0.6%',
    volume: '3.1B',
    overview: 'A fictional network-token example, included to demonstrate how the research view changes by selection.',
    trend: 'The demo line alternates across a hypothetical range. Ask how the chosen period and comparison point affect the story.',
    bullish: 'In this hypothetical upward path, the sample series rises through its made-up range. Explore what evidence would be needed to assess that assumption. This is not a forecast.',
    bearish: 'In this hypothetical downward path, the sample series falls beneath its fictional range. Consider which uncertainties a careful study should record. This is not a prediction.',
    risks: ['The displayed movement is entirely simulated.', 'Network themes need context from original sources.', 'No current conditions are being assessed.'],
    series: [116, 124, 108, 119, 103, 110, 96, 104, 91, 101, 89, 96, 78, 85],
  },
  NIFTY: {
    symbol: 'NIFTY',
    name: 'NIFTY example',
    value: '22,460',
    change: '+0.4%',
    volume: '1.7B',
    overview: 'A fictional index example for exploring how an organized market-research workspace might look.',
    trend: 'This illustrative line shows a made-up sequence of rises and pullbacks. It does not represent an index reading or a live session.',
    bullish: 'In this hypothetical upward path, the fictional series moves toward a higher sample range. The scenario is a prompt to investigate assumptions, not a target.',
    bearish: 'In this hypothetical downward path, the fictional series returns to a lower sample range. The scenario is a study aid, not an expected outcome.',
    risks: ['The index-style values are not live or historical data.', 'Broad indexes can hide differences between constituents.', 'Illustrative scenarios cannot capture real-world events.'],
    series: [138, 127, 120, 126, 108, 115, 102, 109, 96, 91, 99, 82, 88, 72],
  },
}

const initialMessages = [
  {
    id: 'intro',
    role: 'assistant',
    market: 'BTC',
    label: 'SCRIPTED DEMO GUIDE',
    text: 'This is a simulated research assistant. Select an example to update the panels, or ask a question for a predefined educational reply.',
  },
  {
    id: 'sample-question',
    role: 'user',
    market: 'BTC',
    text: 'How should I organize a first pass through a market topic?',
  },
  {
    id: 'sample-response',
    role: 'assistant',
    market: 'BTC',
    label: 'PREWRITTEN DEMO RESPONSE',
    text: 'Start with one focused question. Keep observations separate from assumptions, then list what still needs checking against original sources. This is a learning example, not live market analysis.',
  },
]

function getScriptedReply(question, market) {
  const prompt = question.toLowerCase()

  if (/\b(buy|sell|trade|invest|prediction|predict|price target)\b/.test(prompt)) {
    return 'This demo cannot tell you what to buy or sell, estimate a target, or predict an outcome. It can help you frame a research question and list assumptions to verify. All displayed examples are simulated.'
  }
  if (/\b(bull|upward|upside)\b/.test(prompt)) return market.bullish
  if (/\b(bear|downward|downside)\b/.test(prompt)) return market.bearish
  if (/\b(risk|uncertain|caveat)\b/.test(prompt)) return market.risks.join(' ')
  if (/\b(trend|chart|movement|range)\b/.test(prompt)) return market.trend

  return `For the simulated ${market.symbol} example, begin with a narrow question, separate observations from assumptions, and note what needs verification from original sources. This scripted reply does not describe current market conditions.`
}

function MarketChart({ market }) {
  const closes = market.series
  const minimum = Math.min(...closes) - 10
  const maximum = Math.max(...closes) + 10
  const toY = (value) => 230 - ((value - minimum) / (maximum - minimum)) * 160
  const candles = closes.map((close, index) => {
    const offsets = [0, 5, -4, 3, -2, 4, -3, 2, -4, 3, -2, 4, -3, 2]
    const open = (index === 0 ? close + 8 : closes[index - 1]) + offsets[index]
    const wick = 5 + (index % 4) * 2
    return {
      close: toY(close),
      high: toY(Math.max(open, close) + wick),
      index,
      isUp: close >= open,
      low: toY(Math.min(open, close) - wick - (index % 3)),
      open: toY(open),
      volume: 10 + ((index * 11) % 19),
      x: 60 + index * 48,
    }
  })
  const linePath = closes.map((close, index) => `${index === 0 ? 'M' : 'L'} ${60 + index * 48} ${toY(close)}`).join(' ')
  const fillPath = `${linePath} L ${60 + (closes.length - 1) * 48} 247 L 60 247 Z`
  const clipId = `agent-chart-clip-${market.symbol.toLowerCase()}`
  const fillId = `agent-chart-fill-${market.symbol.toLowerCase()}`

  return (
    <svg
      className="agent-market-chart"
      viewBox="0 0 760 370"
      role="img"
      aria-label={`Illustrative simulated candlestick chart for the ${market.symbol} example`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9ef91" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#b9ef91" stopOpacity="0.01" />
        </linearGradient>
        <linearGradient id="agent-chart-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect className="agent-chart-reveal" x="48" y="28" width="0" height="318" />
        </clipPath>
      </defs>

      {[48, 93, 138, 183, 228].map((y) => <line className="agent-chart-grid" key={y} x1="48" y1={y} x2="716" y2={y} />)}
      {[60, 220, 380, 540, 700].map((x) => <line className="agent-chart-grid agent-chart-grid-vertical" key={x} x1={x} y1="28" x2={x} y2="340" />)}
      <text x="51" y="20" className="agent-chart-small-label">SIMULATED SERIES</text>
      <text x="716" y="52" textAnchor="end" className="agent-chart-scale-label">HIGHER</text>
      <text x="716" y="240" textAnchor="end" className="agent-chart-scale-label">LOWER</text>
      <g clipPath={`url(#${clipId})`}>
        <path d={fillPath} fill={`url(#${fillId})`} className="agent-chart-area" />
        <path d={linePath} className="agent-chart-line" />
        {candles.map(({ close, high, index, isUp, low, open, volume, x }) => (
          <g className={`agent-candle${isUp ? ' is-up' : ' is-down'}`} key={`${market.symbol}-${index}`} style={{ '--candle-index': index }}>
            <line x1={x} y1={high} x2={x} y2={low} className="agent-candle-wick" />
            <rect x={x - 9} y={Math.min(open, close)} width="18" height={Math.max(7, Math.abs(open - close))} rx="2" className="agent-candle-body" />
            <rect x={x - 6} y={329 - volume * 1.65} width="12" height={volume * 1.65} rx="2" className="agent-volume-bar" />
          </g>
        ))}
        <rect x="48" y="28" width="668" height="318" fill="url(#agent-chart-sheen)" className="agent-chart-sheen" />
      </g>
      <line x1="48" y1="266" x2="716" y2="266" className="agent-chart-volume-rule" />
      <text x="51" y="283" className="agent-chart-volume-label">DEMO VOLUME</text>
      {[{ x: 60, label: '09:00' }, { x: 220, label: '11:00' }, { x: 380, label: '13:00' }, { x: 540, label: '15:00' }, { x: 700, label: '17:00' }].map(({ x, label }) => (
        <text className="agent-chart-time" key={label} x={x} y="360">{label}</text>
      ))}
    </svg>
  )
}

function IntelligenceAvatar() {
  return (
    <div className="agent-intelligence-avatar" aria-hidden="true">
      <span className="agent-avatar-orbit agent-avatar-orbit-one" />
      <span className="agent-avatar-orbit agent-avatar-orbit-two" />
      <span className="agent-avatar-core"><BrainCircuit size={34} strokeWidth={1.45} /></span>
      <i className="agent-avatar-spark agent-avatar-spark-one" />
      <i className="agent-avatar-spark agent-avatar-spark-two" />
    </div>
  )
}

function MarketResearchAgent() {
  const sectionRef = useRef(null)
  const conversationRef = useRef(null)
  const responseTimer = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeSymbol, setActiveSymbol] = useState('BTC')
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const activeMarket = marketExamples[activeSymbol]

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
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => window.clearTimeout(responseTimer.current), [])

  useEffect(() => {
    const conversation = conversationRef.current
    if (!conversation) return
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    conversation.scrollTo({
      top: conversation.scrollHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }, [messages, isProcessing])

  function handleMarketSelect(symbol) {
    setActiveSymbol(symbol)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const question = draft.trim()
    if (!question || isProcessing) return

    const selectedMarket = marketExamples[activeSymbol]
    const messageId = `${Date.now()}-${messages.length}`
    setMessages((current) => [...current, {
      id: `user-${messageId}`,
      role: 'user',
      market: selectedMarket.symbol,
      text: question,
    }])
    setDraft('')
    setIsProcessing(true)

    responseTimer.current = window.setTimeout(() => {
      setMessages((current) => [...current, {
        id: `assistant-${messageId}`,
        role: 'assistant',
        market: selectedMarket.symbol,
        label: 'PREWRITTEN DEMO RESPONSE',
        text: getScriptedReply(question, selectedMarket),
      }])
      setIsProcessing(false)
    }, 850)
  }

  return (
    <section
      ref={sectionRef}
      className={`agent-section${isVisible ? ' is-visible' : ''}`}
      id="research-agent"
      aria-labelledby="agent-title"
    >
      <div className="page-width agent-section-inner">
        <div className="section-intro agent-intro">
          <span className="section-eyebrow">THE VIBETRADING RESEARCH AGENT</span>
          <h2 id="agent-title">A research desk for your next market question.</h2>
          <p>Explore an interactive product concept pairing an educational assistant with a detailed, simulated market workspace.</p>
        </div>

        <div className="agent-workspace-wrap">
          <div className="agent-floating-panel agent-floating-panel-top" aria-hidden="true">
            <span className="agent-floating-icon"><FileSearch size={15} /></span>
            <span><small>RESEARCH MODE</small><strong>Curiosity, organized</strong></span>
            <i />
          </div>
          <div className="agent-floating-panel agent-floating-panel-bottom" aria-hidden="true">
            <span className="agent-floating-icon"><ShieldAlert size={15} /></span>
            <span><small>SIMULATION NOTICE</small><strong>Illustrative only</strong></span>
            <Check size={13} className="agent-floating-check" />
          </div>
          <div className="agent-floating-panel agent-floating-panel-side" aria-hidden="true">
            <span className="agent-floating-icon"><Activity size={15} /></span>
            <span><small>MARKET VIEW</small><strong>DEMO SERIES · 01</strong></span>
          </div>

          <div className="agent-workspace">
            <header className="agent-workspace-header">
              <div className="agent-brand-lockup">
                <span className="agent-brand-mark"><Sparkles size={18} aria-hidden="true" /></span>
                <span><strong>VibeTrading Research Studio</strong><small>Interactive product concept</small></span>
              </div>
              <span className="agent-connection-badge"><i /> DEMO ENVIRONMENT · NO LIVE CONNECTIONS</span>
            </header>

            <div className="agent-market-toolbar">
              <div className="agent-market-select-group">
                <span className="agent-toolbar-label">CHOOSE A SIMULATED EXAMPLE</span>
                <div className="agent-market-options" role="group" aria-label="Select a simulated market example">
                  {Object.values(marketExamples).map((market) => (
                    <button
                      className={`agent-market-option${activeSymbol === market.symbol ? ' is-selected' : ''}`}
                      key={market.symbol}
                      type="button"
                      aria-pressed={activeSymbol === market.symbol}
                      onClick={() => handleMarketSelect(market.symbol)}
                    >
                      <strong>{market.symbol}</strong><span>SIMULATED</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="agent-simulation-note"><CircleHelp size={15} aria-hidden="true" /><span><strong>SIMULATED DATA</strong><small>Every value and scenario is illustrative.</small></span></div>
            </div>

            <div className="agent-workspace-grid">
              <section className="agent-chat-panel" aria-label="Scripted assistant conversation demo">
                <header className="agent-chat-header">
                  <div className="agent-chat-agent-lockup">
                    <IntelligenceAvatar />
                    <span className="agent-chat-heading"><strong>Research assistant</strong><small>Educational conversation · scripted demo</small></span>
                  </div>
                  <span className="agent-scripted-badge"><i /> SCRIPTED PREVIEW</span>
                </header>

                <div className="agent-conversation" ref={conversationRef} aria-live="polite" aria-label="Demo conversation history">
                  <div className="agent-conversation-date"><span /> A SAMPLE RESEARCH SESSION <span className="agent-conversation-time">TODAY · DEMO</span></div>
                  {messages.map((message) => (
                    <div className={`agent-message-row is-${message.role}`} key={message.id}>
                      {message.role === 'assistant' && <span className="agent-message-avatar"><Sparkles size={14} aria-hidden="true" /></span>}
                      <article className={`agent-message is-${message.role}`}>
                        {message.role === 'assistant' && <span className="agent-message-label">{message.label} <i /> {message.market} · SIMULATED</span>}
                        <p>{message.text}</p>
                      </article>
                    </div>
                  ))}
                  <div className="agent-chat-method-card">
                    <div className="agent-method-heading">
                      <span className="agent-method-icon"><FileSearch size={16} aria-hidden="true" /></span>
                      <span><strong>A useful first-pass rhythm</strong><small>Illustrative research method</small></span>
                      <span className="agent-method-stamp">3 STEPS</span>
                    </div>
                    <div className="agent-method-steps">
                      <span><b>01</b> Frame one question</span>
                      <span><b>02</b> Separate assumptions</span>
                      <span><b>03</b> Check original sources</span>
                    </div>
                  </div>
                  {isProcessing && (
                    <div className="agent-message-row is-assistant agent-processing" role="status" aria-live="polite">
                      <span className="agent-message-avatar"><Sparkles size={14} aria-hidden="true" /></span>
                      <div className="agent-processing-card">
                        <span className="agent-processing-orb"><span className="agent-processing-dots"><i /><i /><i /></span></span>
                        <span><strong>Preparing a scripted reply</strong><small>Demo interface only · no AI model is processing.</small></span>
                      </div>
                    </div>
                  )}
                  <div className="agent-conversation-end" />
                </div>

                <div className="agent-suggestions" aria-label="Suggested demo questions">
                  <div className="agent-suggestions-heading"><span>TRY A QUESTION</span><small>Tap to add to the message box</small></div>
                  <div className="agent-suggestion-list">
                    {['What assumptions shape this trend?', 'What risks should I note?', 'Compare both scenarios'].map((question) => (
                      <button type="button" key={question} onClick={() => setDraft(question)} disabled={isProcessing}>{question}<ArrowUpRight size={13} aria-hidden="true" /></button>
                    ))}
                  </div>
                </div>

                <form className="agent-chat-form" onSubmit={handleSubmit}>
                  <div className="agent-input-row">
                    <span className="agent-input-sparkle"><MessageCircleMore size={18} aria-hidden="true" /></span>
                    <input
                      id="agent-question"
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder={`Ask about the simulated ${activeMarket.symbol} example...`}
                      maxLength={220}
                      disabled={isProcessing}
                    />
                    <button type="submit" aria-label="Send demo question" disabled={!draft.trim() || isProcessing}>
                      <span>Send</span><Send size={16} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="agent-form-footnote"><span>Prewritten educational replies · no connected AI</span><span>{draft.length}/220</span></div>
                </form>
              </section>

              <aside className="agent-analysis-column" aria-label="Simulated market intelligence dashboard">
                <div className="agent-dashboard-heading">
                  <div><span className="agent-dashboard-kicker">MARKET INTELLIGENCE</span><h2>Research snapshot</h2><p>Illustrative context for the selected example</p></div>
                  <span className="agent-dashboard-status"><i /> DEMO</span>
                </div>

                <article className="agent-overview-card">
                  <header className="agent-panel-heading">
                    <span><Landmark size={17} aria-hidden="true" /> Market Overview</span>
                    <small>SIMULATED VALUES</small>
                  </header>
                  <div className="agent-overview-topline"><span>{activeMarket.name}<b>{activeMarket.symbol}</b></span><small>ILLUSTRATIVE VALUE ONLY</small></div>
                  <div className="agent-overview-metrics">
                    <div className="agent-overview-price"><span>DEMO REFERENCE VALUE</span><strong>{activeMarket.value}</strong><small>FICTIONAL EXAMPLE</small></div>
                    <div className="agent-overview-metric"><span><i className="agent-metric-dot is-lime" /> SIMULATED MOVEMENT</span><strong className={activeMarket.change.startsWith('+') ? 'is-positive' : 'is-negative'}>{activeMarket.change}</strong><small>NOT A LIVE RETURN</small></div>
                    <div className="agent-overview-metric"><span><i className="agent-metric-dot is-mint" /> SAMPLE VOLUME</span><strong>{activeMarket.volume}</strong><small>ILLUSTRATIVE UNITS</small></div>
                  </div>
                  <p><span className="agent-overview-mark"><Check size={13} aria-hidden="true" /></span>{activeMarket.overview}</p>
                </article>

                <article className="agent-chart-card">
                  <header className="agent-panel-heading">
                    <span><Activity size={17} aria-hidden="true" /> Market activity</span>
                    <small>FICTIONAL SERIES</small>
                  </header>
                  <div className="agent-chart-intro"><strong>{activeMarket.symbol}<span> / SIMULATED</span></strong><div className="agent-chart-legend"><span><i className="is-up" /> Up example</span><span><i className="is-down" /> Down example</span><span><i className="is-volume" /> Demo volume</span></div></div>
                  <MarketChart key={activeMarket.symbol} market={activeMarket} />
                  <div className="agent-chart-caption"><span>SIMULATED SERIES · NOT LIVE OR HISTORICAL</span><span>VISUAL EXAMPLE ONLY</span></div>
                </article>

                <article className="agent-research-card">
                  <header className="agent-panel-heading">
                    <span><FileSearch size={17} aria-hidden="true" /> Research analysis</span>
                    <small>EDUCATIONAL DEMO</small>
                  </header>

                  <section className="agent-analysis-block agent-trend-block">
                    <div className="agent-analysis-title"><span className="agent-analysis-icon"><Activity size={15} aria-hidden="true" /></span><h3>Trend Analysis</h3><small>SIMULATED</small></div>
                    <div className="agent-trend-meter" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                    <p>{activeMarket.trend}</p>
                  </section>

                  <div className="agent-scenario-grid">
                    <section className="agent-scenario-card is-upside">
                      <div className="agent-scenario-heading"><span className="agent-scenario-icon"><ArrowUpRight size={15} aria-hidden="true" /></span><h3>Bullish Scenario</h3></div>
                      <span className="agent-scenario-tag">HYPOTHETICAL UPWARD PATH</span>
                      <p>{activeMarket.bullish}</p>
                    </section>
                    <section className="agent-scenario-card is-downside">
                      <div className="agent-scenario-heading"><span className="agent-scenario-icon"><ArrowDownRight size={15} aria-hidden="true" /></span><h3>Bearish Scenario</h3></div>
                      <span className="agent-scenario-tag">HYPOTHETICAL DOWNWARD PATH</span>
                      <p>{activeMarket.bearish}</p>
                    </section>
                  </div>

                  <section className="agent-analysis-block agent-risk-block">
                    <div className="agent-analysis-title"><span className="agent-analysis-icon is-risk"><AlertTriangle size={15} aria-hidden="true" /></span><h3>Risk Factors</h3><small>REVIEW PROMPTS</small></div>
                    <ul>{activeMarket.risks.map((risk) => <li key={risk}><Plus size={10} aria-hidden="true" />{risk}</li>)}</ul>
                  </section>
                </article>
              </aside>
            </div>

            <footer className="agent-workspace-disclaimer"><span className="agent-disclaimer-symbol"><ShieldAlert size={15} aria-hidden="true" /></span><span><strong>DEMO ENVIRONMENT</strong> · All values, charts, and analysis are simulated. No live data, connected AI, trading, or financial advice.</span></footer>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MarketResearchAgent
