function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
