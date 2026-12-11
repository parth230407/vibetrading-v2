import {
  ArrowUpRight,
  Bookmark,
  ChartNoAxesCombined,
  Clock3,
  FileText,
  Sparkles,
} from 'lucide-react'
import MarketChart from './MarketChart.jsx'
import './MarketDashboard.css'

function MarketOverview() {
  return (
    <section className="md-overview-panel" aria-label="Illustrative market overview">
      <div className="md-overview-price">
        <div className="md-overview-label-row">
          <span className="md-panel-eyebrow">ILLUSTRATIVE MARKET OVERVIEW</span>
          <span className="md-data-pill"><i /> DEMO DATA</span>
        </div>
        <h3>Grid storage theme index</h3>
        <div className="md-price-line">
          <strong>1,284.60</strong>
          <span>pts</span>
          <span className="md-change"><ArrowUpRight size={12} aria-hidden="true" /> +2.46%</span>
        </div>
        <small>Fictional index level and sample movement</small>
      </div>

      <div className="md-overview-metrics">
        <div className="md-metric-card">
          <span>Sample volume</span>
          <strong>2.4M</strong>
          <small>illustrative units</small>
        </div>
        <div className="md-metric-card">
          <span>Sample range</span>
          <strong>1,248 - 1,295</strong>
          <small>illustrative points</small>
        </div>
      </div>
    </section>
  )
}

function MarketChartPanel() {
  return (
    <section className="md-panel md-chart-panel" aria-label="Illustrative candlestick market chart">
      <div className="md-panel-heading">
        <div>
          <span className="md-panel-eyebrow">SAMPLE SERIES / FICTIONAL VALUES</span>
          <h3>Market activity</h3>
        </div>
        <span className="md-chart-period"><Clock3 size={13} aria-hidden="true" /> DEMO SESSION</span>
      </div>

      <div className="md-chart-legend" aria-label="Chart legend">
        <span><i className="md-legend-up" /> Sample up candle</span>
        <span><i className="md-legend-down" /> Sample down candle</span>
      </div>
      <MarketChart />
      <p className="md-chart-caption">Illustrative candlesticks and volume bars. No live prices or forecasts.</p>
    </section>
  )
}

function AssistantPanel() {
  return (
    <section className="md-assistant-panel" aria-label="Fictional AI research assistant preview">
      <div className="md-assistant-heading">
        <span className="md-assistant-icon"><Sparkles size={16} aria-hidden="true" /></span>
        <span className="md-assistant-title">
          <strong>Research assistant</strong>
          <small>Fictional interface preview</small>
        </span>
        <span className="md-assistant-demo">DEMO</span>
      </div>

      <div className="md-chat-label">EXAMPLE QUESTION</div>
      <div className="md-user-message">What could be useful to compare across grid storage themes?</div>
      <div className="md-research-summary">
        <span className="md-summary-label"><Sparkles size={11} aria-hidden="true" /> SAMPLE RESPONSE</span>
        <p>A fictional summary might compare storage duration, grid flexibility, and project economics. Each is a prompt to verify with original sources.</p>
      </div>
      <div className="md-typing-preview" aria-label="Decorative typing indicator, not AI processing">
        <span className="md-typing-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>Decorative preview indicator</span>
      </div>
      <div className="md-assistant-disclaimer">Prewritten example. No AI is connected.</div>
    </section>
  )
}

const researchNotes = [
  { icon: FileText, text: 'Compare duration assumptions' },
  { icon: Bookmark, text: 'Save source checks for later' },
]

function ResearchInsightsPanel() {
  return (
    <section className="md-panel md-insights-panel" aria-label="Illustrative research insights">
      <div className="md-panel-heading">
        <div>
          <span className="md-panel-eyebrow">ILLUSTRATIVE OBSERVATIONS</span>
          <h3>Research notes</h3>
        </div>
        <span className="md-insights-icon"><ChartNoAxesCombined size={15} aria-hidden="true" /></span>
      </div>

      <p className="md-highlight-observation">Use case can shape how storage duration is evaluated.</p>
      <div className="md-observation-list">
        {researchNotes.map(({ icon: Icon, text }) => (
          <div className="md-observation" key={text}>
            <span className="md-observation-icon"><Icon size={13} aria-hidden="true" /></span>
            <p>{text}</p>
            <ArrowUpRight size={13} aria-hidden="true" />
          </div>
        ))}
      </div>
      <p className="md-insights-disclaimer">Fictional notes for the interface preview.</p>
    </section>
  )
}

function WorkspacePreview() {
  return (
    <div className="workspace-wrap" id="workspace">
      <div className="workspace-glow" aria-hidden="true" />
      <div className="md-dashboard-entrance">
        <div className="md-dashboard-float">
          <section className="md-dashboard" aria-label="Illustrative VibeTrading dashboard preview">
            <header className="md-dashboard-topbar">
              <div className="md-dashboard-brand">
                <span className="md-brand-mark"><ChartNoAxesCombined size={16} aria-hidden="true" /></span>
                <span className="md-brand-copy"><strong>VibeTrading</strong><small>Market research workspace</small></span>
              </div>
              <span className="md-preview-pill"><i /> VISUAL DEMO</span>
            </header>

            <div className="md-dashboard-body">
              <div className="md-dashboard-title-row">
                <div>
                  <span className="md-dashboard-eyebrow">RESEARCH DESK <b>/</b> SAMPLE WORKSPACE</span>
                  <h2>Energy transition overview</h2>
                </div>
                <span className="md-dashboard-tag">THEMATIC RESEARCH</span>
              </div>

              <MarketOverview />

              <div className="md-dashboard-grid">
                <MarketChartPanel />
                <div className="md-dashboard-aside">
                  <AssistantPanel />
                  <ResearchInsightsPanel />
                </div>
              </div>
              <div className="md-disclaimer">All figures, chart marks, notes, and assistant content are illustrative demonstrations.</div>
            </div>
          </section>
        </div>
      </div>
      <div className="workspace-caption">
        <span className="caption-line" />
        A fictional research workspace preview
      </div>
    </div>
  )
}

export default WorkspacePreview
