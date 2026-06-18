import Reveal from '../ui/Reveal'
import Badge from '../ui/Badge'

// Shared layout for the three alternating feature blocks. Text on one side,
// illustration on the other - flip with `reverse`.
export default function FeatureRow({ badge, title, text, illustration, reverse = false }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <Reveal className={reverse ? 'md:order-2' : ''}>
        <Badge>{badge}</Badge>
        <h2 className="mt-5 max-w-md text-2xl font-bold leading-snug sm:text-3xl">{title}</h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed sm:text-base">{text}</p>
      </Reveal>

      <Reveal delay={120} className={reverse ? 'md:order-1' : ''}>
        {illustration}
      </Reveal>
    </div>
  )
}
