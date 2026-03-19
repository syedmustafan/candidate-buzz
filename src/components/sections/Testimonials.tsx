import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]

  const prev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () =>
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))

  return (
    <section id="testimonials" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="absolute inset-x-0 top-1/2 h-[280px] -translate-y-1/2 bg-buzz-gold/[0.04] blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by teams who refuse to hire on autopilot."
        />

        <div className="mx-auto max-w-3xl">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-8 md:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-buzz-gold/10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <p className="relative font-display text-2xl font-light italic leading-relaxed text-buzz-cream md:text-3xl">
                  “{t.quote}”
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-buzz-gold/30 to-transparent" />
                  <div className="text-right">
                    <p className="font-medium text-buzz-cream">{t.author}</p>
                    <p className="text-sm text-buzz-stone">
                      {t.title}, {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between gap-4">
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index
                        ? 'w-8 bg-buzz-gold'
                        : 'w-1.5 bg-buzz-gold/25 hover:bg-buzz-gold/45'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-buzz-gold/25 text-buzz-cream transition hover:bg-buzz-gold/10"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-buzz-gold/25 text-buzz-cream transition hover:bg-buzz-gold/10"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
