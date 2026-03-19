import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../../data/content'
import { Button } from '../ui/Button'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-buzz-gold/10 bg-buzz-bg/75 py-3 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-buzz-gold-bright/28 to-buzz-gold/18 ring-1 ring-buzz-gold/30 shadow-[0_0_16px_-4px_rgba(200,160,76,0.35)] transition group-hover:ring-buzz-gold/55 group-hover:shadow-[0_0_22px_-4px_rgba(237,217,138,0.3)]">
            <span className="font-display text-[17px] font-light text-buzz-gold-bright">C</span>
          </span>
          <span className="font-display text-[1.3rem] font-light tracking-[-0.01em] text-buzz-cream">
            Candidate Buzz
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] tracking-wide text-buzz-stone transition-colors duration-200 hover:text-buzz-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            className="!px-4 !py-2 text-sm"
            onClick={() =>
              document
                .getElementById('cta')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Talk to us
          </Button>
          <Button
            className="!px-5 !py-2.5 text-sm"
            onClick={() =>
              document
                .getElementById('cta')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Get started
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-buzz-gold/20 text-buzz-cream transition hover:border-buzz-gold/35 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-buzz-gold/10 bg-buzz-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="rounded-lg px-3 py-3 text-[15px] tracking-wide text-buzz-cream"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-4 flex flex-col gap-2 border-t border-buzz-gold/10 pt-4">
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => {
                    setOpen(false)
                    document
                      .getElementById('cta')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Hire talent
                </Button>
                <Button
                  className="w-full"
                  onClick={() => {
                    setOpen(false)
                    document
                      .getElementById('cta')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Get started
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
