import { motion } from 'framer-motion'
import { Palette, Search, Sparkles, Workflow } from 'lucide-react'
import { services } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

const iconMap = {
  search: Search,
  sparkles: Sparkles,
  workflow: Workflow,
  palette: Palette,
} as const

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to hire — orchestrated in one motion."
          subtitle="Modular by nature, unified in practice. Engage us for a full-cycle partnership or plug specific capabilities into your existing team."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.06, duration: 0.55 }}
                className="glass-panel relative overflow-hidden rounded-2xl p-6 md:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-buzz-gold/10 blur-2xl"
                  aria-hidden
                />
                <div className="relative flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-buzz-gold/25 to-buzz-gold-muted/10 text-buzz-gold-bright ring-1 ring-buzz-gold/25">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-light text-buzz-cream md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-buzz-stone md:text-base">
                      {s.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
