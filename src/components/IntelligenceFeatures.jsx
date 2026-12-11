import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  BookOpen,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  NotebookPen,
  Search,
} from 'lucide-react'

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
  {
    number: '04',
    Icon: GraduationCap,
    title: 'Learning Companion',
    description: 'Explore trading concepts, understand terminology, and learn through simple guided explanations.',
    detail: 'LEARN THE LANGUAGE',
  },
  {
    number: '05',
    Icon: NotebookPen,
    title: 'Research Organizer',
    description: 'Keep research notes, organize ideas, and bring useful information together in one workspace.',
    detail: 'KEEP IDEAS TOGETHER',
  },
]

function IntelligenceFeatures() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const dragRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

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
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const updateActiveCard = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const cards = viewport.querySelectorAll('.feature-card')
    const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width / 2 - viewportCenter)
      if (distance < nearestDistance) {
        nearestIndex = index
        nearestDistance = distance
      }
    })

    setActiveIndex(nearestIndex)
  }, [])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = viewport?.querySelector('.feature-grid')
    const firstCard = track?.querySelector('.feature-card')
    if (!viewport || !track || !firstCard) return undefined

    const trackStyles = window.getComputedStyle(track)
    const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap) || 0
    const initialStep = firstCard.offsetWidth + gap

    viewport.scrollLeft = initialStep
    updateActiveCard()
    return undefined
  }, [updateActiveCard])

  const scrollToFeature = useCallback((index) => {
    const viewport = viewportRef.current
    const card = viewport?.querySelectorAll('.feature-card')[index]
    if (!viewport || !card) return

    const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2
    const cardRect = card.getBoundingClientRect()
    const offset = cardRect.left + cardRect.width / 2 - viewportCenter
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    viewport.scrollBy({ left: offset, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [])

  const handleScroll = useCallback(() => {
    updateActiveCard()
  }, [updateActiveCard])

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return

    const viewport = viewportRef.current
    if (!viewport) return

    event.preventDefault()
    viewport.focus({ preventScroll: true })
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
      moved: false,
    }
    viewport.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    const viewport = viewportRef.current
    if (!drag || !viewport || drag.pointerId !== event.pointerId) return

    const distance = event.clientX - drag.startX
    if (!drag.moved && Math.abs(distance) > 4) {
      drag.moved = true
      setIsDragging(true)
    }

    if (drag.moved) {
      event.preventDefault()
      viewport.scrollLeft = drag.startScrollLeft - distance
    }
  }

  const finishPointerDrag = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
    setIsDragging(false)
    updateActiveCard()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' && activeIndex > 0) {
      event.preventDefault()
      scrollToFeature(activeIndex - 1)
    }
    if (event.key === 'ArrowRight' && activeIndex < features.length - 1) {
      event.preventDefault()
      scrollToFeature(activeIndex + 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`features-section page-width${isVisible ? ' is-visible' : ''}`}
      id="features"
      aria-labelledby="features-title"
    >
      <div className="section-intro features-intro">
        <span className="section-eyebrow">INTELLIGENCE FEATURES</span>
        <h2 id="features-title">Designed for a more deliberate research habit.</h2>
        <p>These principles shape how a study could stay focused and easy to review.</p>
      </div>

      <div className="feature-carousel" role="region" aria-roledescription="carousel" aria-label="Intelligence features">
        <div className="feature-carousel-toolbar">
          <span className="feature-carousel-hint"><i /> DRAG, SWIPE OR SCROLL TO EXPLORE</span>
          <div className="feature-carousel-controls">
            <span className="feature-carousel-count" aria-live="polite" aria-atomic="true">
              {String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(features.length).padStart(2, '0')}
            </span>
            <button
              className="feature-carousel-button"
              type="button"
              aria-label="Show previous feature"
              aria-controls="feature-carousel-track"
              disabled={activeIndex === 0}
              onClick={() => scrollToFeature(activeIndex - 1)}
            >
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            <button
              className="feature-carousel-button"
              type="button"
              aria-label="Show next feature"
              aria-controls="feature-carousel-track"
              disabled={activeIndex === features.length - 1}
              onClick={() => scrollToFeature(activeIndex + 1)}
            >
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={viewportRef}
          className={`feature-carousel-viewport${isDragging ? ' is-dragging' : ''}`}
          id="feature-carousel-track"
          role="group"
          aria-label="Feature cards. Use arrow keys, drag, swipe, or horizontal scrolling to browse."
          tabIndex={0}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          onLostPointerCapture={finishPointerDrag}
        >
          <div className="feature-grid">
            {features.map(({ number, Icon, title, description, detail }, index) => (
              <article
                className={`feature-card${activeIndex === index ? ' is-active' : ''}`}
                key={number}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${features.length}: ${title}`}
              >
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
        </div>
      </div>
      <p className="concept-note">These are design principles for a concept product, not active software features.</p>
    </section>
  )
}

export default IntelligenceFeatures
