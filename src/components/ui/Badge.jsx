// Little pale-blue label that sits above each feature heading.
export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-block rounded-full bg-badge px-4 py-1.5 text-sm font-medium text-brand ${className}`}
    >
      {children}
    </span>
  )
}
