import { Aska, type Pose } from './Aska'

export type Theme = 'peach' | 'mint' | 'lilac'

type Props = { theme: Theme; shots: (Pose | null)[]; printed: boolean }

/** Strip foto 4 bingkai. `printed` memicu animasi cetak keluar dari slot. */
export function Strip({ theme, shots, printed }: Props) {
  return (
    <div className="out">
      <div className={`strip${printed ? ' printed' : ''}`} data-t={theme}>
        {shots.map((p, i) => (
          <div key={i} className={`shot${p ? '' : ' e'}`}>
            {p && <Aska pose={p} view="bust" />}
          </div>
        ))}
        <div className="cap">kaframe ♥ 4 poses</div>
      </div>
    </div>
  )
}
