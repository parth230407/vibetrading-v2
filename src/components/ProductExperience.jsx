import { ArrowRight, BookOpen, Bookmark, FileText, Search } from 'lucide-react'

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

function ProductExperience() {
  return (
    <section className="product-section page-width" id="product-experience" aria-labelledby="product-title">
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

        <div className="research-canvas" aria-label="Illustrative organized research example">
          <div className="canvas-topbar">
            <div className="canvas-window-mark"><span /><span /><span /></div>
            <span className="canvas-workspace-name">Research canvas</span>
            <span className="canvas-demo-label">ILLUSTRATIVE EXAMPLE</span>
          </div>

          <div className="canvas-content">
            <div className="canvas-meta-row">
              <span className="canvas-kicker">SAMPLE STUDY / ENERGY SYSTEMS</span>
              <span className="canvas-status"><i /> DEMO CONTENT</span>
            </div>
            <h3>Grid storage and the next energy system</h3>
            <p className="canvas-description">A fictional topic, organized as a research canvas.</p>

            <div className="canvas-question">
              <span className="canvas-question-mark"><Search size={14} aria-hidden="true" /></span>
              <span>
                <small>STARTING QUESTION</small>
                <strong>What constraints and opportunities might shape grid storage adoption?</strong>
              </span>
            </div>

            <div className="canvas-columns">
              <div className="canvas-column">
                <div className="canvas-column-heading">
                  <span className="canvas-column-icon theme-icon"><BookOpen size={13} aria-hidden="true" /></span>
                  <strong>Connected themes</strong>
                </div>
                <div className="canvas-theme">Grid flexibility <ArrowRight size={12} aria-hidden="true" /></div>
                <div className="canvas-theme">Battery economics <ArrowRight size={12} aria-hidden="true" /></div>
                <div className="canvas-theme">Policy landscape <ArrowRight size={12} aria-hidden="true" /></div>
              </div>

              <div className="canvas-column">
                <div className="canvas-column-heading">
                  <span className="canvas-column-icon notes-icon"><FileText size={13} aria-hidden="true" /></span>
                  <strong>Research trail</strong>
                </div>
                <div className="canvas-note-card">
                  <small>OPEN QUESTION</small>
                  <span>Where might flexibility matter most?</span>
                </div>
                <div className="canvas-note-card">
                  <small>PLACEHOLDER SOURCE NOTE</small>
                  <span>Summary to review against an original source</span>
                </div>
              </div>
            </div>
            <div className="canvas-disclaimer">Fictional question and placeholder notes. No source research is loaded.</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductExperience
