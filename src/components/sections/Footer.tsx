import { Linkedin, Mail, Twitter } from 'lucide-react'
import { navLinks } from '../../data/content'

const footerCols = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Careers', href: '#cta' },
      { label: 'Press', href: '#cta' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Talent pool', href: '#talent' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-buzz-gold/10 bg-buzz-bg pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-buzz-gold-bright/28 to-buzz-gold/18 ring-1 ring-buzz-gold/30">
                <span className="font-display text-[17px] font-light text-buzz-gold-bright">
                  C
                </span>
              </span>
              <span className="font-display text-[1.3rem] font-light tracking-[-0.01em] text-buzz-cream">
                Candidate Buzz
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-buzz-stone">
              Premium talent acquisition for companies that hire with precision,
              empathy, and pace.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-buzz-gold/20 text-buzz-stone transition hover:border-buzz-gold/40 hover:text-buzz-cream"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-buzz-gold/20 text-buzz-stone transition hover:border-buzz-gold/40 hover:text-buzz-cream"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@candidatebuzz.com"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-buzz-gold/20 text-buzz-stone transition hover:border-buzz-gold/40 hover:text-buzz-cream"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {footerCols.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-buzz-gold/80">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-buzz-stone transition hover:text-buzz-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-buzz-gold/10 pt-8 text-sm text-buzz-stone md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Candidate Buzz. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="transition hover:text-buzz-cream"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
