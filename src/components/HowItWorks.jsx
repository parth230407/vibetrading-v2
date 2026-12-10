import { ArrowRight, BookOpen, ChartNoAxesCombined, Search } from 'lucide-react'

const steps = [
  {
    number: '01',
    Icon: Search,
    title: 'Discover',
    description: 'Choose a subject, then write a question specific enough to guide what you look for.',
    prompt: 'Frame a question',
  },
  {
    number: '02',
    Icon: ChartNoAxesCombined,
    title: 'Explore',
    description: 'Review connected themes and assumptions, then note what still needs verification.',
    prompt: 'Check what connects',
  },
  {
    number: '03',
    Icon: BookOpen,
    title: 'Understand',
    description: 'Check original sources, then write your own summary of what you learned.',
    prompt: 'Summarize your notes',
  },
]

function HowItWorks() {
  return (
    <section className="process-section" id="how-it-works" aria-labelledby="process-title">
      <div className="page-width process-inner">
        <div className="section-intro process-intro">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h2 id="process-title">From a broad topic to a clearer picture.</h2>
          <p>A lightweight framework for exploring a topic without jumping to conclusions.</p>
        </div>

        <div className="process-grid">
          {steps.map(({ number, Icon, title, description, prompt }, index) => (
            <article className="process-step" key={number}>
              <div className="process-step-top">
                <span className="process-number">{number}</span>
                <span className="process-icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
                {index < steps.length - 1 && <ArrowRight className="process-arrow" size={18} aria-hidden="true" />}
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="process-prompt">{prompt}</span>
            </article>
          ))}
        </div>
        <p className="process-disclaimer">Illustrative workflow only. No automated research or market forecasts are running.</p>
      </div>
    </section>
  )
}

export default HowItWorks
