// Design Hub monogram, redrawn as SVG from the brand logo (two interlocking
// "D H" halves: green top / right, blue bottom / left).
export function LogoMark({ mono, className, title }) {
  const green = mono ? 'currentColor' : '#3cc095'
  const blue = mono ? 'currentColor' : '#389db7'
  const top =
    'M8 0C90 2 160 40 211 107C262 40 330 2 414 0Q422 0 422 8V76Q422 84 414 85C320 90 253 160 253 255V336H169V255C169 160 100 90 8 85Q0 84 0 76V8Q0 0 8 0Z'
  return (
    <svg
      viewBox='0 0 422 760'
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={top} fill={green} />
      <path d={top} fill={blue} transform='rotate(180 211 380)' />
      <path d='M8 168C45 170 82 200 84 240L85 505C85 550 50 586 8 591Q0 591 0 583V176Q0 168 8 168Z' fill={blue} />
      <path d='M414 168Q422 168 422 176V583Q422 591 414 591C372 586 337 550 337 505V252C337 208 370 172 414 168Z' fill={green} />
    </svg>
  )
}

export default function Logo({ mono = false, className = '' }) {
  return (
    <span className={`logo ${mono ? 'logo--mono' : ''} ${className}`} dir='ltr'>
      <LogoMark mono={mono} className='logo__mark' />
      <span className='logo__text'>
        <span className='logo__name'>DESIGN HUB</span>
        <span className='logo__sub'>Interior · Exterior · Architecture</span>
      </span>
    </span>
  )
}
