import { steps } from '../config'
import Reveal from './Reveal'

export default function Approach() {
  return (
    <section className="block" id="approach">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">03</span>
          <span className="sec-title">How I work</span>
        </div>
        <p className="sec-sub">
          Consulting only earns its keep if it lands in production. The process
          is built to get there without drama.
        </p>
        <div className="steps">
          {steps.map((step) => (
            <Reveal className="step" key={step.n}>
              <div className="n">{step.n}</div>
              <div>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
