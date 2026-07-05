import { site } from '../config'
import Terminal from './Terminal'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="eyebrow">
          <span className="pulse" />
          AVAILABLE FOR CONTRACT &amp; CONSULTING — LONDON / REMOTE
        </div>
        <h1>
          {site.tagline.lead} <span className="accent">{site.tagline.accent}</span>
        </h1>
        <p className="lede">{site.lede}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">Start a project →</a>
          <a href="#services" className="btn btn-ghost">What I do</a>
        </div>
        <Terminal />
      </div>
    </header>
  )
}
