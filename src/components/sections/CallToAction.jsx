import { FaArrowRight } from 'react-icons/fa6'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'

// Simplified "Let's Find Work" dashboard preview for the CTA band.
function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-card">
      <div className="flex">
        {/* sidebar */}
        <div className="hidden w-1/4 bg-brand-dark p-4 text-white sm:block">
          <p className="text-[10px] opacity-70">Welcome Max</p>
          <p className="text-sm font-bold">Let&rsquo;s Find Work</p>
          <ul className="mt-5 space-y-2 text-[11px]">
            {['Find Work', 'Messages', 'Saved Jobs', 'Settings'].map((item, i) => (
              <li
                key={item}
                className={`rounded-md px-2 py-1.5 ${i === 0 ? 'bg-white/20' : 'opacity-70'}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* main panel */}
        <div className="flex-1 p-4">
          <div className="h-6 w-1/2 rounded bg-slate-100" />
          <div className="mt-4 space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-slate-100 p-3">
                <div className="h-2 w-1/3 rounded bg-slate-200" />
                <div className="mt-2 h-2 w-3/4 rounded bg-slate-100" />
                <div className="mt-1.5 h-2 w-2/3 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CallToAction() {
  return (
    <section className="bg-gradient-to-br from-[#eef2ff] to-[#e6ecff]">
      <div className="container-px grid items-center gap-12 py-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <DashboardMock />
        </Reveal>

        <Reveal delay={120}>
          <p className="text-sm font-semibold text-brand">Are you ready?</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            Help is only a few clicks away!
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed sm:text-base">
            Click below to get set up super quickly and find help now!
          </p>
          <Button className="mt-8">
            Get Started <FaArrowRight />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
