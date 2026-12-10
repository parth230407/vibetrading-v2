import { ArrowUpRight, ChartNoAxesCombined, Sparkles } from 'lucide-react'

function AboutVibeTrading() {
  return (
    <section className="about-section page-width" id="about" aria-labelledby="about-title">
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

      <div className="vision-card" aria-label="VibeTrading product vision: curiosity, context, clarity">
        <div className="vision-card-top"><span>THE VIBETRADING VISION</span><span>01 / 03</span></div>
        <div className="vision-orbit orbit-outer" aria-hidden="true" />
        <div className="vision-orbit orbit-inner" aria-hidden="true" />
        <div className="vision-core"><ChartNoAxesCombined size={26} aria-hidden="true" /></div>
        <span className="vision-label vision-curiosity"><Sparkles size={13} /> Curiosity</span>
        <span className="vision-label vision-context">Context</span>
        <span className="vision-label vision-clarity">Clarity</span>
        <p>Questions connect. Understanding grows.</p>
        <div className="vision-card-foot">A PRODUCT CONCEPT, NOT A LIVE SERVICE</div>
      </div>
    </section>
  )
}

export default AboutVibeTrading
