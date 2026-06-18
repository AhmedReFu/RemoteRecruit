import { FaPlay } from 'react-icons/fa6'
import FeatureRow from './FeatureRow'

const tags = ['Python Dev', 'Javascript', 'Front End', 'Back End', 'iOS Development', '+12']

function ProfileMock() {
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="rounded-3xl bg-white p-5 shadow-card">
        {/* completed banner */}
        <div className="rounded-2xl bg-gradient-to-r from-brand to-brand-dark p-4 text-white">
          <p className="text-sm font-bold">102 Jobs Completed!</p>
          <div className="mt-3 flex items-center gap-3">
            <img
              src="/avatars/avatar-3.svg"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              className="h-10 w-10 rounded-full ring-2 ring-white/60"
            />
            <span className="text-sm font-medium">Dylan</span>
            <span className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-white/25">
              <FaPlay className="text-xs" />
            </span>
          </div>
        </div>

        {/* skill tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-badge px-3 py-1 text-xs font-medium text-brand"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* floating feedback card */}
      <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-float">
        <img
          src="/avatars/avatar-4.svg"
          alt=""
          width="40"
          height="40"
          loading="lazy"
          className="h-10 w-10 rounded-full"
        />
        <div>
          <p className="text-xs text-body">Post Client Feedback</p>
          <p className="text-sm font-bold text-ink">Best Developer Ever!</p>
        </div>
      </div>
    </div>
  )
}

export default function ShowcaseTalents() {
  return (
    <FeatureRow
      badge="Custom Profile"
      title="Showcase Your Talents"
      text="Personalize your profile with everything that makes you unique. Add an introductory video and other media for a personal touch that stands out to employers and candidates."
      illustration={<ProfileMock />}
    />
  )
}
