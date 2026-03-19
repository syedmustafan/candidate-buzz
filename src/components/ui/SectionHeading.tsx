import { motion } from 'framer-motion'

type Props = {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: Props) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const eyebrowAlign =
    align === 'center' ? 'justify-center' : 'justify-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 max-w-3xl md:mb-16 ${alignClass}`}
    >
      <div className={`mb-4 flex items-center gap-3 ${eyebrowAlign}`}>
        <span className="h-px w-7 bg-gradient-to-r from-buzz-gold/70 to-buzz-gold/20" />
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-buzz-gold/90">
          {eyebrow}
        </p>
        <span className="h-px w-7 bg-gradient-to-l from-buzz-gold/70 to-buzz-gold/20" />
      </div>
      <h2 className="font-display text-4xl font-light leading-[1.1] tracking-[-0.01em] text-buzz-cream md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-buzz-stone md:text-[17px]">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}
