import { BookOpen, ChartNoAxesCombined, Search } from 'lucide-react'

const features = [
  {
    number: '01',
    Icon: Search,
    title: 'A focused scope',
    description: 'Turn a broad subject into a research prompt with a clear boundary.',
    detail: 'SET THE QUESTION',
  },
  {
    number: '02',
    Icon: ChartNoAxesCombined,
    title: 'Evidence kept distinct',
    description: 'Separate source observations from open questions and personal takeaways.',
    detail: 'KEEP CLAIMS IN CONTEXT',
  },
  {
    number: '03',
    Icon: BookOpen,
    title: 'Work worth revisiting',
    description: 'Keep a concise study trail ready when a new question brings you back to a topic.',
    detail: 'RETURN WITH CONTEXT',
  },
]

function IntelligenceFeatures() {
  return (
    <section className="features-section page-width" id="features" aria-labelledby="features-title">
      <div className="section-intro features-intro">
        <span className="section-eyebrow">INTELLIGENCE FEATURES</span>
        <h2 id="features-title">Designed for a more deliberate research habit.</h2>
        <p>These principles shape how a study could stay focused and easy to review.</p>
      </div>

      <div className="feature-grid">
        {features.map(({ number, Icon, title, description, detail }) => (
          <article className="feature-card" key={number}>
            <div className="feature-card-top">
              <span className="feature-icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
              <span className="feature-number">{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="feature-detail"><span />{detail}</div>
          </article>
        ))}
      </div>
      <p className="concept-note">These are design principles for a concept product, not active software features.</p>
    </section>
  )
}

export default IntelligenceFeatures
