import { Link } from 'react-router-dom'

const variants = {
  primary:
    'border border-forest bg-forest text-canvas hover:border-forest/90 hover:bg-forest/90',
  secondary:
    'border border-forest/25 bg-transparent text-forest hover:border-forest hover:bg-forest/5',
  light:
    'border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-forest',
  contrast:
    'border border-canvas bg-canvas text-forest hover:border-white hover:bg-white',
}

function Button({
  to,
  href,
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
