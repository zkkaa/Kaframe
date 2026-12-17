import { DEFS_INNER } from './svgDefs'

/** Dipasang sekali di root. Menyediakan filter sketsa dan symbol yang dipakai lewat <use href="#...">. */
export function SvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: 'absolute' }}
      dangerouslySetInnerHTML={{ __html: DEFS_INNER }}
    />
  )
}
