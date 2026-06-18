// RemoteRecruit wordmark + the round "R" badge. `light` renders the white
// version used on the blue header/footer; default is the dark version.
export default function Logo({ light = false }) {
  const textTop = light ? 'text-white/90' : 'text-ink/80'
  const textBottom = light ? 'text-white' : 'text-ink'

  return (
    <a href="#top" className="flex items-center gap-2" aria-label="RemoteRecruit home">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-lg font-extrabold text-white">
        R
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-medium ${textTop}`}>Remote</span>
        <span className={`-mt-1 block text-lg font-extrabold ${textBottom}`}>Recruit</span>
      </span>
    </a>
  )
}
