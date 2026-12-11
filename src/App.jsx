import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductExperience from './components/ProductExperience.jsx'
import MarketResearchAgent from './components/MarketResearchAgent.jsx'
import DemoTradingTerminal from './components/DemoTradingTerminal.jsx'
import MarketInsights from './components/MarketInsights.jsx'
import IntelligenceFeatures from './components/IntelligenceFeatures.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import AboutVibeTrading from './components/AboutVibeTrading.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import './App.css'
import './components/Sections.css'

function App() {
  function handleApproachNavigation(event) {
    const link = event.target.closest?.('a[href="#approach"]')
    if (!link) return

    event.preventDefault()
    window.history.pushState(null, '', '#how-it-works')
    document.getElementById('how-it-works')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <div className="site-shell" onClick={handleApproachNavigation}>
      <Navbar />
      <main>
        <Hero />
        <ProductExperience />
        <MarketResearchAgent />
        <DemoTradingTerminal />
        <MarketInsights />
        <IntelligenceFeatures />
        <HowItWorks />
        <AboutVibeTrading />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
