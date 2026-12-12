import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-violet-600 text-white shadow-glow hover:bg-violet-700 active:bg-violet-800 disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none',
  secondary:
    'bg-white text-navy-900 border border-slate-300 hover:bg-slate-50 active:bg-slate-100 disabled:text-slate-500',
  ghost: 'text-slate-700 hover:bg-slate-100 active:bg-slate-200',
  dark: 'bg-navy-900 text-white hover:bg-navy-800 active:bg-navy-950',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800',
  success: 'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800',
  soft: 'bg-violet-50 text-violet-700 hover:bg-violet-100 active:bg-violet-200',
  outlineLight: 'border border-white/25 text-white hover:bg-white/10 active:bg-white/15',
}

const sizes = {
  sm: 'h-10 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-[15px] gap-2',
  icon: 'h-10 w-10',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  href,
  type = 'button',
  loading = false,
  disabled,
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed ${
    variants[variant] || variants.primary
  } ${sizes[size] || sizes.md} ${className}`

  const content = (
    <>
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }
  return (
    <button type={type} className={classes} disabled={disabled || loading} {...props}>
      {content}
    </button>
  )
}
