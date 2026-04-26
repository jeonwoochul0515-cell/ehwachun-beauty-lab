import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '../data/content'

const links = [
  { href: '#about', label: 'Brand' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#team', label: 'Team' },
  { href: '#location', label: 'Visit' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory-50/85 backdrop-blur-md border-b border-cocoa/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-cocoa text-ivory-50 font-display text-base">
            E
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg text-cocoa">{BRAND.name}</span>
            <span className="text-[10px] tracking-widest2 text-cocoa-light uppercase">
              {BRAND.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="underline-grow text-[13px] tracking-wide text-cocoa-soft hover:text-cocoa"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${BRAND.phone}`}
            className="text-[12px] tracking-wide text-cocoa-soft hover:text-cocoa"
          >
            {BRAND.phone}
          </a>
          <a href="#location" className="btn-primary !py-2.5 !px-5 !text-[12px]">
            예약 / 문의
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`h-px w-6 bg-cocoa transition ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-cocoa transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-px w-6 bg-cocoa transition ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
          open ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        } bg-ivory-50/95 backdrop-blur-md`}
      >
        <div className="container-x py-6 flex flex-col gap-4 border-t border-cocoa/5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl text-cocoa"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${BRAND.phone}`}
            className="mt-2 text-[12px] tracking-widest2 uppercase text-cocoa-light"
          >
            {BRAND.phone}
          </a>
        </div>
      </div>
    </motion.header>
  )
}
