import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Button } from '../ui/Button'

export function CTASection() {
  return (
    <section id="cta" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-buzz-gold/25 bg-gradient-to-br from-buzz-surface via-buzz-bg to-buzz-surface p-10 md:p-14 lg:p-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-buzz-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-amber-950/40 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-gradient-to-r from-buzz-gold/60 to-buzz-gold/20" />
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-buzz-gold/90">
                  Let&apos;s build your next team
                </p>
              </div>
              <h2 className="mt-5 font-display text-4xl font-light leading-[1.08] tracking-[-0.01em] text-buzz-cream md:text-5xl lg:text-6xl">
                Ready to meet candidates who{' '}
                <span className="text-gradient-gold italic">raise the bar?</span>
              </h2>
              <p className="mt-4 max-w-xl text-buzz-stone">
                Book a strategy session with our partners. We&apos;ll map your
                hiring roadmap and show you exactly how Candidate Buzz plugs in —
                no generic deck, no fluff.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end lg:flex-col lg:items-stretch">
              <Button
                className="w-full sm:w-auto lg:w-full"
                onClick={() => {
                  window.location.href =
                    'mailto:hello@candidatebuzz.com?subject=Candidate%20Buzz%20%E2%80%94%20Strategy%20call'
                }}
              >
                <Calendar className="h-4 w-4" />
                Book a strategy call
              </Button>
              <Button
                variant="secondary"
                className="w-full sm:w-auto lg:w-full"
                onClick={() =>
                  document
                    .getElementById('services')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explore services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
