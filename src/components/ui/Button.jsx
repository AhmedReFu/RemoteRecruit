// Reusable button. `variant` switches the look, everything else is passed
// straight through so it works as a normal <button> or link styling base.
const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2'

const variants = {
  primary:
    'bg-brand text-white px-7 py-3 shadow-float hover:bg-brand-dark hover:-translate-y-0.5',
  outline:
    'border border-brand text-brand px-7 py-3 hover:bg-brand hover:text-white',
  ghost: 'text-white/90 px-5 py-2 hover:text-white',
  pill: 'bg-white/15 text-white px-6 py-2 border border-white/30 hover:bg-white hover:text-brand',
}

export default function Button({ variant = 'primary', className = '', children, ...rest }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
