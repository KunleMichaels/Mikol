import { services } from '../config'
import Reveal from './Reveal'

export default function Services() {
  return (
    <section className="block" id="services">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">01</span>
          <span className="sec-title">Services</span>
        </div>
        <p className="sec-sub">
          Engaged as an extension of your team or as an independent hand on a
          defined problem. Scoped tightly, delivered in production.
        </p>
        <div className="grid">
          {services.map((s) => (
            <Reveal className="card" key={s.tag}>
              <div className="ic">// {s.tag}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
