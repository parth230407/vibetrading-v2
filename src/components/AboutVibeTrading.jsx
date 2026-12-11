import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChartNoAxesCombined,
  CircleDot,
  FileText,
  Layers3,
  Sparkles,
} from 'lucide-react'

function AboutVibeTrading() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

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

  return (
    <section
      ref={sectionRef}
      className={`about-section page-width${isVisible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-copy">
        <span className="section-eyebrow">ABOUT VIBETRADING</span>
        <h2 id="about-title">A research companion that keeps curiosity in the lead.</h2>
        <p>
          VibeTrading is a product concept for guided market research. It could help people
          approach unfamiliar topics with curiosity, gather context, and make sense of what they read.
        </p>
        <p>
          The vision is a research companion where structure supports independent thinking instead
          of replacing it. This page is a static visual prototype, not a functioning service.
        </p>
        <a className="about-link" href="#product-experience">
          See the research experience <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="vision-card" role="group" aria-label="Illustrative VibeTrading research workspace concept">
        <div className="vision-ambient vision-ambient-one" aria-hidden="true" />
        <div className="vision-ambient vision-ambient-two" aria-hidden="true" />
        <div className="vision-card-top">
          <span>THE VIBETRADING VISION</span>
          <span className="vision-preview-label"><span /> STATIC PREVIEW</span>
        </div>

        <div className="vision-workspace-wrap">
          <article className="vision-workspace" aria-label="Static illustrative research workspace">
            <header className="vision-workspace-header">
              <div className="vision-brand-lockup">
                <span className="vision-brand-icon"><ChartNoAxesCombined size={17} aria-hidden="true" /></span>
                <span><strong>Research workspace</strong><small>VibeTrading concept</small></span>
              </div>
              <span className="vision-demo-tag">DEMO VIEW</span>
            </header>

            <div className="vision-workspace-body">
              <div className="vision-rail" aria-hidden="true">
                <span className="is-selected"><Layers3 size={15} aria-hidden="true" /></span>
                <span><BookOpen size={15} aria-hidden="true" /></span>
                <span><FileText size={15} aria-hidden="true" /></span>
              </div>

              <div className="vision-research-content">
                <div className="vision-topic-kicker">COLLECTION / ENERGY SYSTEMS</div>
                <div className="vision-topic-heading">
                  <h3>Grid storage overview</h3>
                  <span>ILLUSTRATIVE</span>
                </div>

                <div className="vision-map" role="img" aria-label="Illustrative topic map connecting grid, storage, and flexibility">
                  <div className="vision-map-grid" aria-hidden="true" />
                  <svg className="vision-map-lines" viewBox="0 0 360 132" fill="none" aria-hidden="true">
                    <path d="M75 66H151M209 66H286M180 79V105" />
                    <path d="M75 66C111 66 116 25 151 25M209 25C244 25 250 66 286 66" />
                  </svg>
                  <span className="vision-map-node vision-node-grid"><CircleDot size={13} aria-hidden="true" /> Grid</span>
                  <span className="vision-map-node vision-node-storage"><Sparkles size={13} aria-hidden="true" /> Storage</span>
                  <span className="vision-map-node vision-node-flex">Flexibility</span>
                  <span className="vision-map-caption">SAMPLE TOPIC CONNECTIONS</span>
                </div>

                <div className="vision-workspace-footer">
                  <span><Check size={12} aria-hidden="true" /> Notes grouped by theme</span>
                  <span>VISUAL CONCEPT ONLY</span>
                </div>
              </div>
            </div>
          </article>

          <div className="vision-float-card vision-note-card" aria-label="Illustrative research note">
            <span className="vision-float-icon"><FileText size={14} aria-hidden="true" /></span>
            <span className="vision-float-copy"><small>SAMPLE NOTE</small><strong>Check source context</strong><em>Keep the original reference close.</em></span>
            <span className="vision-note-dot" aria-hidden="true" />
          </div>

          <div className="vision-float-card vision-threads-card" aria-label="Illustrative research organization panel">
            <div className="vision-threads-top"><span>RESEARCH THREADS</span><span>DEMO</span></div>
            <div className="vision-thread-row"><i /> Source context <Check size={11} aria-hidden="true" /></div>
            <div className="vision-thread-row"><i /> Open questions <span className="vision-thread-pending" /></div>
          </div>
        </div>

        <div className="vision-card-foot">ILLUSTRATIVE INTERFACE | NOT A LIVE SERVICE</div>
      </div>
    </section>
  )
}

export default AboutVibeTrading
