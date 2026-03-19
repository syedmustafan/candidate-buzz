import { motion } from 'framer-motion'
import { MapPin, TrendingUp } from 'lucide-react'
import { featuredCandidates } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function FeaturedCandidates() {
  return (
    <section id="talent" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured talent"
          title="A live slice of the Candidate Buzz pool."
          subtitle="Anonymized profiles illustrate the depth we surface — every introduction is vetted, interviewed, and aligned to your bar."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCandidates.map((c, i) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-panel flex flex-col rounded-2xl p-5 transition-shadow duration-300 hover:shadow-[0_24px_80px_-40px_rgba(212,168,83,0.2)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-semibold text-buzz-bg ring-1 ring-white/10"
                  style={{
                    background: `linear-gradient(145deg, hsl(${c.avatarHue} 55% 58%), hsl(${c.avatarHue + 12} 45% 38%))`,
                  }}
                  aria-hidden
                >
                  {c.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300/90 ring-1 ring-emerald-400/20">
                  <TrendingUp className="h-3 w-3" />
                  {c.matchScore}% match
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-light text-buzz-cream">
                {c.name}
              </h3>
              <p className="text-sm text-buzz-gold/90">{c.role}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-buzz-stone">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-buzz-gold/50" />
                {c.location}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-buzz-bg/80 px-2 py-0.5 text-[11px] text-buzz-stone ring-1 ring-buzz-gold/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex border-t border-buzz-gold/10 pt-4 text-xs text-buzz-stone">
                <span className="flex-1">
                  <span className="block text-[10px] uppercase tracking-wider text-buzz-gold/60">
                    Experience
                  </span>
                  {c.experience}
                </span>
                <span className="flex-1 text-right">
                  <span className="block text-[10px] uppercase tracking-wider text-buzz-gold/60">
                    Start
                  </span>
                  {c.availability}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
