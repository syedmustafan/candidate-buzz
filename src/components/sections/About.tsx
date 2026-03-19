import { motion } from 'framer-motion'
import { Award, Shield, Zap } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'

const pillars = [
  {
    icon: Shield,
    title: 'Trust by design',
    body: 'Transparent scoring, human review gates, and audit-ready workflows for regulated and high-stakes hiring.',
  },
  {
    icon: Zap,
    title: 'Velocity with taste',
    body: 'Automation that removes drag — never personality. Candidates feel respected; hiring managers feel clarity.',
  },
  {
    icon: Award,
    title: 'Outcomes over optics',
    body: 'We optimize for retention and ramp, not vanity funnel metrics. Your next chapter deserves both speed and signal.',
  },
]

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-buzz-gold/25 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About us"
          title="We exist to make hiring feel inevitable — not improvised."
          subtitle="Candidate Buzz is a talent partner for companies that treat people as their moat. From seed-stage disruptors to global enterprises, we bring editorial rigor to every search, interview, and offer."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass-panel group rounded-2xl p-6 transition hover:border-buzz-gold/35"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-buzz-gold/10 text-buzz-gold-bright ring-1 ring-buzz-gold/20 transition group-hover:bg-buzz-gold/15">
                <item.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl font-light text-buzz-cream">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-buzz-stone">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
