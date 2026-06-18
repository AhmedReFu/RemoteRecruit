import { FaCircleCheck } from 'react-icons/fa6'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { plans } from '../../data/pricing'

function PlanCard({ plan }) {
  const { name, tier, price, period, features, highlighted } = plan

  return (
    <div
      className={`flex flex-col gap-6 rounded-3xl border p-7 transition-shadow duration-200 sm:flex-row sm:items-center ${
        highlighted ? 'border-brand bg-white shadow-card' : 'border-slate-100 bg-white shadow-sm'
      }`}
    >
      {/* price / tier block */}
      <div className="shrink-0 sm:w-40">
        {tier === 'Premium' && (
          <span className="mb-2 inline-block rounded-full bg-badge px-3 py-1 text-xs font-semibold text-brand">
            Premium
          </span>
        )}
        {price ? (
          <>
            <p className="text-3xl font-extrabold text-ink">{price}</p>
            <p className="text-xs text-body">{period}</p>
          </>
        ) : (
          <div className="rounded-2xl bg-badge px-5 py-6 text-center">
            <p className="text-2xl font-extrabold text-ink">{name}</p>
            <p className="text-xs text-body">{tier}</p>
          </div>
        )}
      </div>

      {/* features + cta */}
      <div className="flex-1">
        <ul className="space-y-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-ink">
              <FaCircleCheck className="shrink-0 text-brand" />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          variant={highlighted ? 'primary' : 'outline'}
          className="mt-5 w-full"
        >
          Get Started
        </Button>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <section className="container-px py-20">
      <Reveal>
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Help Is One Click Away</h2>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 120}>
            <PlanCard plan={plan} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
