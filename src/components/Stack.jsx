import { stack } from '../config'

export default function Stack() {
  return (
    <section className="block" id="stack">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">02</span>
          <span className="sec-title">Stack</span>
        </div>
        <p className="sec-sub">
          Tools I reach for by default. Pragmatic about the rest — the right
          choice is the one your team can maintain.
        </p>
        <div className="stack-row">
          {stack.map((item) => (
            <span className="chip" key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
