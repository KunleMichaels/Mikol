import { useEffect, useState } from 'react'
import { bootLines } from '../config'

export default function Terminal() {
  const [shown, setShown] = useState(() =>
    // respect reduced motion: show everything immediately
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? bootLines.map((_, i) => i)
      : []
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timers = bootLines.map((line, i) =>
      setTimeout(() => setShown((s) => [...s, i]), line.d)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="terminal">
      <div className="term-bar">
        <span className="tdot" />
        <span className="tdot" />
        <span className="tdot" />
        <span className="tlabel">mikol@consultancy ~ %</span>
      </div>
      <div className="term-body">
        {bootLines.map((line, i) => (
          <div
            key={i}
            className={`term-line${shown.includes(i) ? ' show' : ''}`}
            dangerouslySetInnerHTML={{ __html: line.html }}
          />
        ))}
      </div>
    </div>
  )
}
