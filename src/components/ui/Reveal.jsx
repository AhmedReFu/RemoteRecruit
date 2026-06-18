import useScrollReveal from '../../hooks/useScrollReveal'

// Thin wrapper so sections can opt into the scroll animation without
// repeating the hook everywhere. `delay` staggers items in a group.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useScrollReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
