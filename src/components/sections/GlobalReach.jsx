import { FaMagnifyingGlass } from 'react-icons/fa6'
import FeatureRow from './FeatureRow'

// Floating "candidate found" card that overlaps the job board mock.
function PersonCard({ role, name, avatar, accent }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-float">
      <img
        src={avatar}
        alt=""
        width="44"
        height="44"
        loading="lazy"
        className="h-11 w-11 rounded-full"
      />
      <div>
        <p className="text-xs font-semibold" style={{ color: accent }}>
          {role}
        </p>
        <p className="text-sm font-bold text-ink">{name}</p>
      </div>
    </div>
  )
}

function JobBoardMock() {
  return (
    <div className="relative mx-auto max-w-sm">
      {/* the dashboard card */}
      <div className="rounded-3xl bg-white p-5 shadow-card">
        <p className="text-sm font-bold text-ink">Let&rsquo;s Find Work</p>
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-slate-400">
          <FaMagnifyingGlass className="text-xs" />
          <span className="text-xs">Search roles, skills, people&hellip;</span>
        </div>
        <div className="mt-4 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-slate-100 p-3">
              <div className="h-2 w-1/3 rounded bg-slate-200" />
              <div className="mt-2 h-2 w-2/3 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>

      {/* accent badge */}
      <span className="absolute -right-3 top-6 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-lg font-extrabold text-white shadow-float">
        R
      </span>

      {/* overlapping people cards */}
      <div className="absolute -left-4 bottom-16 w-52">
        <PersonCard
          role="Python Developer"
          name="Felonious Gru"
          avatar="/avatars/avatar-1.svg"
          accent="#2f6fed"
        />
      </div>
      <div className="absolute -bottom-6 right-2 w-52">
        <PersonCard
          role="Front End Wizard"
          name="Mel Muselphiem"
          avatar="/avatars/avatar-2.svg"
          accent="#f59e0b"
        />
      </div>
    </div>
  )
}

export default function GlobalReach() {
  return (
    <FeatureRow
      badge="Global Reach"
      title="The First Fully Global Job Board, Anywhere, Ever"
      text="RemoteRecruit connects candidates with opportunities around the world. With today's remote-first workforce, you need to be able to find the best jobs and the best people for them, wherever they may be."
      illustration={<JobBoardMock />}
    />
  )
}
