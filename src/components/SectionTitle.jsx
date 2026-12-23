// "OUR SERVICES" eyebrow (always Latin, as in the brand mockup) + localized title.
export default function SectionTitle({ eyebrow, title, align = 'center', as: Tag = 'h2', className = '' }) {
  return (
    <div className={`section-title section-title--${align} ${className}`}>
      {eyebrow && <p className='eyebrow'>{eyebrow}</p>}
      <Tag className='section-title__h'>{title}</Tag>
    </div>
  )
}
