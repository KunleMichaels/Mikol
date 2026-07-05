import { site } from '../config'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section className="block" id="contact">
      <div className="wrap">
        <Reveal className="contact">
          <h2>Have a problem worth solving?</h2>
          <p>
            Tell me what you're building and where it's stuck. I'll tell you
            honestly whether I'm the right person for it.
          </p>
          <a href={`mailto:${site.email}`} className="email">
            <span className="term-prompt">→</span> {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
