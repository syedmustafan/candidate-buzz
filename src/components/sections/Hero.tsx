import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-28 pb-20 md:pt-36 md:pb-32"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-1/4 top-0 h-[560px] w-[560px] rounded-full bg-buzz-gold/12 blur-[130px]" />
        <div className="absolute -right-1/4 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-900/28 blur-[110px]" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-r from-buzz-gold-muted/18 via-transparent to-buzz-gold/8 blur-3xl" />
        <div
          className="animate-shimmer absolute inset-0 opacity-35"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.65 }}
            className="glass-panel mx-auto mb-10 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-buzz-gold-bright" />
            <span className="text-[11px] font-medium tracking-wide text-buzz-stone">
              Talent acquisition, elevated by AI — grounded in human judgment
            </span>
          </motion.div>

          {/* Headline — Cormorant Garamond shines at large sizes */}
          <h1 className="font-display text-[2.6rem] font-light leading-[1.06] tracking-[-0.015em] text-buzz-cream sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Find the{' '}
            <span className="text-gradient-gold italic">right talent.</span>
            <br className="hidden sm:block" />{' '}
            <span className="text-buzz-cream/90">Faster.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-[15px] leading-relaxed text-buzz-stone md:text-lg">
            Candidate Buzz pairs elite recruiters with intelligent automation —
            so you hire exceptional people without the noise, delay, or
            compromise.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button
              className="group w-full min-w-[200px] sm:w-auto"
              onClick={() =>
                document
                  .getElementById('talent')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Hire talent
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
            <Button
              variant="secondary"
              className="w-full min-w-[200px] sm:w-auto"
              onClick={() =>
                document
                  .getElementById('cta')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Get started
            </Button>
          </div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.9 }}
            className="mt-16 grid grid-cols-2 gap-6 border-t border-buzz-gold/10 pt-10 md:grid-cols-4"
          >
            {[
              { label: 'Avg. time-to-hire', value: '−38%' },
              { label: 'Offer acceptance', value: '+22%' },
              { label: 'Pipeline quality', value: '4.9 / 5' },
              { label: 'Enterprise teams', value: '120+' },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="font-display text-3xl font-light text-buzz-gold-bright md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-wider text-buzz-stone/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
      >
        <div className="h-14 w-[1px] bg-gradient-to-b from-buzz-gold/50 to-transparent" />
      </motion.div>
    </section>
  )
}
