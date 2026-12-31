import { Aska, type Pose } from './Aska'
import { BOOTH_ART } from './boothArt'

type Props = { open: boolean; tag: string; pose: Pose }

/** Booth tiga perempat: ilustrasi SVG + overlay HTML (bukaan, tirai, hitung mundur, blitz). */
export function Booth({ open, tag, pose }: Props) {
  return (
    <div className={`booth${open ? ' open' : ''}`} id="cab">
      <svg className="bsv" viewBox="0 0 520 620" aria-hidden="true" dangerouslySetInnerHTML={{ __html: BOOTH_ART }} />
      <span className="tag">{tag}</span>
      <div className="op">
        <div className="fl" />
        <div className="vf">
          <Aska pose={pose} />
        </div>
        <div className="cur l">
          <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
            <use href="#curp" />
          </svg>
        </div>
        <div className="cur r">
          <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
            <use href="#curp" />
          </svg>
        </div>
        <div className="rod" />
      </div>
    </div>
  )
}
