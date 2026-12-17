import type { CSSProperties } from 'react'
import { Aska, type Pose } from '../../ui/Aska'

const POSES: [Pose, string, string][] = [
  ['idle', 'Waiting', '#FFE0CC'],
  ['blink', 'Blinking', '#CFEFE0'],
  ['wave', 'Waving', '#D3E6FA'],
  ['surprised', 'Surprised', '#E4D9FA'],
]

export function Meet() {
  return (
    <section id="meet">
      <h2>Meet Aska</h2>
      <p className="lead" style={{ marginTop: '.4rem', marginBottom: 0 }}>
        Your booth keeper. He blinks while he waits, waves when you walk in, and gets surprised by every flash.
      </p>
      <div className="poses">
        {POSES.map(([pose, label, bg]) => (
          <figure key={pose}>
            <div className="pan sk" style={{ '--p': bg } as CSSProperties}>
              <Aska pose={pose} />
            </div>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
