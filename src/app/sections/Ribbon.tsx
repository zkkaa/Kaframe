const TEXT = 'say cheese ✦ 4 poses ✦ free ✦ no sign-up ✦ photos stay on your device ✦ '

export function Ribbon() {
  return (
    <div className="rib" aria-hidden="true">
      <span>{TEXT.repeat(8)}</span>
    </div>
  )
}
