import { motion } from 'framer-motion'
import { ClipboardCheck, Rocket, Target, Users } from 'lucide-react'
import { steps } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

const iconMap = {
  target: Target,
  users: Users,
  'clipboard-check': ClipboardCheck,
  rocket: Rocket,
} as const

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-buzz-surface/40 via-transparent to-buzz-surface/30" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="A hiring flow your team will actually follow."
          subtitle="Crystal stages, crisp handoffs, and a single source of truth — from kickoff to signed offer."
        />

        <div className="relative grid gap-8 md:grid-cols-2">
          <div
            className="pointer-events-none absolute left-[calc(50%-1px)] top-12 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-buzz-gold/40 via-buzz-gold/10 to-transparent md:block"
            aria-hidden
          />

          {steps.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: i * 0.05 }}
                className="glass-panel flex gap-5 rounded-2xl p-6 md:p-7"
              >
                <div className="flex flex-col items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-buzz-bg text-xs font-bold text-buzz-gold ring-1 ring-buzz-gold/30">
                    {s.step}
                  </span>
                </div>
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-buzz-gold/10 px-2.5 py-1 text-buzz-gold-bright ring-1 ring-buzz-gold/20">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-light text-buzz-cream">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-buzz-stone">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
