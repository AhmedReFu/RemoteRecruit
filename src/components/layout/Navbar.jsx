import { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import Logo from '../ui/Logo'
import Button from '../ui/Button'

// Transparent header that sits on top of the blue hero. Collapses into a
// simple toggle menu on small screens.
export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-30">
      <nav className="container-px flex items-center justify-between py-6">
        <Logo light />

        {/* desktop actions */}
        <div className="hidden items-center gap-4 sm:flex">
          <Button variant="ghost">Sign In</Button>
          <Button variant="pill">Sign Up</Button>
        </div>

        {/* mobile toggle */}
        <button
          type="button"
          className="text-2xl text-white sm:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </nav>

      {/* mobile dropdown */}
      {open && (
        <div className="container-px sm:hidden">
          <div className="flex flex-col gap-3 rounded-2xl bg-white/10 p-5 backdrop-blur">
            <Button variant="ghost" className="justify-start">
              Sign In
            </Button>
            <Button variant="pill">Sign Up</Button>
          </div>
        </div>
      )}
    </header>
  )
}
