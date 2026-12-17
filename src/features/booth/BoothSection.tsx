import { useState } from 'react'
import { Booth } from '../../ui/Booth'
import { Strip, type Theme } from '../../ui/Strip'
import { useBoothDemo } from './useBoothDemo'

const THEMES: { id: Theme; label: string }[] = [
  { id: 'peach', label: 'Peach' },
  { id: 'mint', label: 'Mint' },
  { id: 'lilac', label: 'Lilac' },
]

export function BoothSection() {
  const d = useBoothDemo()
  const [theme, setTheme] = useState<Theme>('peach')
  const label = d.phase === 'running' ? 'Hold on...' : d.phase === 'done' ? 'Again →' : 'Insert coin →'
  return (
    <section id="booth">
      <h2>Try the booth</h2>
      <p className="lead" style={{ marginTop: '.4rem', marginBottom: '1.6rem' }}>
        The camera is off in this prototype. Press the button to see the curtain, countdown, flash, and the strip printing.
      </p>
      <div className="grid">
        <div>
          <Booth open={d.open} tag={d.tag} pose={d.pose} count={d.count} countKey={d.countKey} flashKey={d.flashKey} />
          <div className="ctl">
            <button className="btn sk" onClick={d.run} disabled={d.phase === 'running'}>
              {label}
            </button>
            <div role="radiogroup" aria-label="Frame color" style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className="chip"
                  role="radio"
                  aria-checked={theme === t.id}
                  onClick={() => setTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="slot" />
          <Strip theme={theme} shots={d.shots} printed={d.printed} />
        </div>
      </div>
    </section>
  )
}
