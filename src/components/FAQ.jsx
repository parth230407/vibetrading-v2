import { ChevronDown } from 'lucide-react'

const questions = [
  {
    question: 'Is the market data in this demo real?',
    answer: 'No. The chart, trend line, topics, and notes are fictional examples created to show the interface. Nothing is connected to a live market-data feed.',
  },
  {
    question: 'Is an AI assistant connected?',
    answer: 'No. The assistant exchange is prewritten demonstration text. No AI model, API, or external service is connected.',
  },
  {
    question: 'Can I place trades or get market predictions?',
    answer: 'No. This prototype has no trading controls, order execution, predictions, or investment-advice features.',
  },
  {
    question: 'Do the workspace controls and notes work?',
    answer: 'No. The chart, assistant, notes, and interface controls are visual examples only. They do not process questions, save research, or update data.',
  },
  {
    question: 'Is VibeTrading a finished product?',
    answer: 'No. This page presents an early visual direction. It is not a released product or a working research service.',
  },
]

function FAQ() {
  return (
    <section className="faq-section page-width" id="faq" aria-labelledby="faq-title">
      <div className="faq-intro">
        <span className="section-eyebrow">A FEW CLEAR ANSWERS</span>
        <h2 id="faq-title">Frequently asked questions</h2>
        <p>What this prototype shows, and what it does not.</p>
      </div>

      <div className="faq-list">
        {questions.map(({ question, answer }, index) => (
          <details className="faq-item" key={question} open={index === 0}>
            <summary>
              <span>{question}</span>
              <ChevronDown size={17} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default FAQ
