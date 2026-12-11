import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'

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
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="faq-section page-width" id="faq" aria-labelledby="faq-title">
      <div className="faq-intro">
        <span className="section-eyebrow">A FEW CLEAR ANSWERS</span>
        <h2 id="faq-title">Frequently asked questions</h2>
        <p>What this prototype shows, and what it does not.</p>
      </div>

      <div className="faq-list">
        {questions.map(({ question, answer }, index) => (
          <article className={`faq-item${openIndex === index ? ' is-open' : ''}`} key={question}>
            <h3 className="faq-question" id={`faq-question-${index}`}>
              <button
                className="faq-trigger"
                type="button"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span>{question}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Plus className="faq-plus" size={16} strokeWidth={1.8} />
                  <Minus className="faq-minus" size={16} strokeWidth={1.8} />
                </span>
              </button>
            </h3>
            <div
              className="faq-answer"
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              aria-hidden={openIndex !== index}
            >
              <div className="faq-answer-inner">
                <p>{answer}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FAQ
