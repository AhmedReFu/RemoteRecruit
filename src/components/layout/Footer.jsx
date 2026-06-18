import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaVimeoV,
  FaLinkedinIn,
  FaSnapchat,
} from 'react-icons/fa6'
import Logo from '../ui/Logo'

const socials = [
  { Icon: FaFacebookF, label: 'Facebook', href: '#' },
  { Icon: FaInstagram, label: 'Instagram', href: '#' },
  { Icon: FaXTwitter, label: 'X', href: '#' },
  { Icon: FaVimeoV, label: 'Vimeo', href: '#' },
  { Icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { Icon: FaSnapchat, label: 'Snapchat', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-gradient text-white">
      <div className="container-px flex flex-col items-center gap-8 py-12 sm:flex-row sm:justify-between">
        <Logo light />

        <ul className="flex items-center gap-4">
          {socials.map(({ Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-sm transition-colors duration-200 hover:bg-white hover:text-brand"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center pb-10">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-lg font-extrabold">
          R
        </span>
      </div>
    </footer>
  )
}
