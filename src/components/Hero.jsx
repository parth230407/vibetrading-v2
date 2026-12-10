import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  ChartNoAxesCombined,
  Clock3,
  FileText,
  Sparkles,
} from 'lucide-react'

function WorkspacePreview() {
  return (
    <div className="workspace-wrap" id="workspace">
      <div className="workspace-glow" aria-hidden="true" />
      <section className="workspace-card" aria-label="Illustrative market research workspace">
        <div className="workspace-topbar">
          <div className="workspace-brand">
            <span className="workspace-brand-mark"><ChartNoAxesCombined size={15} aria-hidden="true" /></span>
            <span className="workspace-brand-copy">
              <strong>VibeTrading</strong>
              <small>Research desk</small>
            </span>
          </div>
          <span className="preview-badge"><span /> ILLUSTRATIVE DEMO</span>
        </div>

        <div className="workspace-body">
          <div className="workspace-heading-row">
            <div>
              <div className="workspace-kicker">RESEARCH DESK <span>/</span> SAMPLE WORKSPACE</div>
              <h2>Grid storage &amp; the energy transition</h2>
            </div>
            <span className="workspace-topic-tag">THEMATIC RESEARCH</span>
          </div>

          <div className="workspace-grid">
            <div className="workspace-primary">
              <section className="chart-panel" aria-label="Illustrative market chart">
                <div className="panel-heading chart-panel-heading">
                  <div>
                    <span className="panel-eyebrow">MARKET CONTEXT</span>
                    <h3>Illustrative market chart</h3>
                    <p>Example thematic index for interface demonstration</p>
                  </div>
                  <span className="chart-demo-tag">SIMULATED</span>
                </div>

                <div className="chart-legend">
                  <span className="legend-swatch" />
                  <span>Grid storage theme</span>
                  <span className="legend-period">SAMPLE SERIES</span>
                </div>

                <svg className="market-chart" viewBox="0 0 600 220" role="img" aria-label="Decorative sample trend line without live market values">
                  <defs>
                    <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#72a982" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#72a982" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <g className="chart-grid-lines">
                    <path d="M42 35H590 M42 80H590 M42 125H590 M42 170H590" />
                  </g>
                  <path className="chart-area" d="M42 156 C76 148 84 122 119 130 S166 145 198 116 S250 126 284 104 S336 115 370 83 S416 104 453 74 S508 81 540 52 S570 66 590 34 L590 190H42Z" />
                  <path className="chart-line" d="M42 156 C76 148 84 122 119 130 S166 145 198 116 S250 126 284 104 S336 115 370 83 S416 104 453 74 S508 81 540 52 S570 66 590 34" />
                  <circle className="chart-endpoint-halo" cx="590" cy="34" r="9" />
                  <circle className="chart-endpoint" cx="590" cy="34" r="4" />
                  <g className="chart-axis-labels">
                    <text x="42" y="208">WEEK 01</text>
                    <text x="150" y="208">WEEK 02</text>
                    <text x="260" y="208">WEEK 03</text>
                    <text x="370" y="208">WEEK 04</text>
                    <text x="480" y="208">WEEK 05</text>
                  </g>
                </svg>
                <div className="chart-footnote">Illustrative visualization. No real prices or forecast data.</div>
              </section>

              <section className="theme-panel" aria-label="Illustrative research themes">
                <div className="panel-heading theme-panel-heading">
                  <div>
                    <span className="panel-eyebrow">RESEARCH NOTES</span>
                    <h3>Questions worth exploring</h3>
                  </div>
                  <span className="notes-count">3 SAMPLE THEMES</span>
                </div>
                <div className="theme-chips">
                  <span>Grid flexibility</span>
                  <span>Battery economics</span>
                  <span>Policy landscape</span>
                </div>
              </section>
            </div>

            <aside className="workspace-aside" aria-label="Illustrative assistant and research activity">
              <section className="assistant-panel" aria-label="Fictional AI assistant conversation">
                <div className="assistant-heading">
                  <span className="assistant-icon"><Sparkles size={14} aria-hidden="true" /></span>
                  <span className="assistant-title"><strong>Vibe assistant</strong><small>Research companion</small></span>
                  <span className="assistant-demo">DEMO</span>
                </div>
                <div className="conversation-label">FICTIONAL EXCHANGE</div>
                <div className="user-message">What themes might shape grid storage?</div>
                <div className="assistant-response">
                  <span className="response-label"><Sparkles size={11} aria-hidden="true" /> ILLUSTRATIVE RESPONSE</span>
                  <p>A sample research synthesis could connect battery costs, grid flexibility, and policy incentives. Use these as starting points for source-based research.</p>
                </div>
                <div className="assistant-disclaimer">Example copy only. No AI is connected.</div>
              </section>

              <section className="activity-panel" aria-label="Illustrative research notes">
                <div className="activity-heading">
                  <div>
                    <span className="panel-eyebrow">ACTIVITY</span>
                    <h3>Research trail</h3>
                  </div>
                  <Clock3 size={15} aria-hidden="true" />
                </div>
                <div className="activity-item">
                  <span className="activity-icon"><FileText size={13} aria-hidden="true" /></span>
                  <span><strong>Battery supply chain</strong><small>Illustrative note</small></span>
                </div>
                <div className="activity-item">
                  <span className="activity-icon"><Bookmark size={13} aria-hidden="true" /></span>
                  <span><strong>Policy landscape</strong><small>Sample source list</small></span>
                </div>
                <div className="activity-disclaimer">All notes shown are fictional.</div>
              </section>
            </aside>
          </div>

          <div className="preview-disclaimer">
            Every chart, note, and assistant response is illustrative demonstration content.
          </div>
        </div>
      </section>
      <div className="workspace-caption">
        <span className="caption-line" />
        A first look at a more thoughtful research workflow
      </div>
    </div>
  )
}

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
