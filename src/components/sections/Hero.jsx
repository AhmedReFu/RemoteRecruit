import Navbar from '../layout/Navbar'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-gradient">
      {/* soft decorative blobs to echo the figma background */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -right-16 -top-10 h-64 w-64 rounded-full bg-white/5" />

      <Navbar />

      <div className="container-px relative z-10 pb-40 pt-10 text-center sm:pb-48">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
          RemoteRecruit&rsquo;s Difference
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
          RemoteRecruit is connecting the world with an easy-to-use platform that lets full-time,
          part-time, and freelance workers showcase their talents to businesses that need them. With
          no paywalls, no fees, and no barriers, there&rsquo;s nothing but you, your talents, and the
          next step in your career.
        </p>
      </div>

      {/* curved divider into the white content below */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M0,96 C360,160 1080,32 1440,96 L1440,160 L0,160 Z"
        />
      </svg>
    </section>
  )
}
