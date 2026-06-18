import { FaCircleCheck, FaPaypal } from 'react-icons/fa6'
import FeatureRow from './FeatureRow'

const perks = [
  'Up to 25 active job posts',
  'Premium Placement & Visibility',
  'Messaging anyone, unlimited',
  'Unlimited invites',
  'View all applicants',
  'Unlimited invites to jobseekers',
]

function MembershipCard() {
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="rounded-3xl bg-white p-6 shadow-card">
        <p className="text-xs text-body">Your Membership Tier</p>
        <p className="text-2xl font-extrabold text-brand">Premium</p>

        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Features
        </p>
        <ul className="mt-3 space-y-3">
          {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-3 text-sm text-ink">
              <FaCircleCheck className="shrink-0 text-brand" />
              {perk}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-100 p-3 shadow-sm">
          <FaPaypal className="text-2xl text-[#003087]" />
          <div>
            <p className="text-xs text-body">Upcoming Payment in&hellip;</p>
            <p className="text-sm font-bold text-ink">14 Days - $79.99</p>
          </div>
        </div>
      </div>

      <span className="absolute -right-3 top-8 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-lg font-extrabold text-white shadow-float">
        R
      </span>
    </div>
  )
}

export default function FeeFree() {
  return (
    <FeatureRow
      reverse
      badge="Actually Fee Free"
      title="Fee-Free Forever"
      text="We don't charge you fees and we don't put up paywalls. We're the bridge that connects job opportunities with the best candidates, with no middleman involved."
      illustration={<MembershipCard />}
    />
  )
}
