import { type ButtonHTMLAttributes, forwardRef } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-buzz-gold-bright/95 via-buzz-gold to-buzz-gold-muted text-buzz-bg font-semibold shadow-[0_0_40px_-10px_rgba(200,160,76,0.6),0_1px_0_rgba(255,255,255,0.18)_inset] hover:shadow-[0_0_56px_-6px_rgba(237,217,138,0.5),0_1px_0_rgba(255,255,255,0.22)_inset] hover:brightness-[1.06]',
  secondary:
    'glass-panel text-buzz-cream font-medium hover:bg-white/[0.07] border border-buzz-gold/25 hover:border-buzz-gold/40',
  ghost:
    'text-buzz-stone hover:text-buzz-cream border border-transparent hover:border-buzz-gold/20',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className = '', variant = 'primary', ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-[11px] text-sm tracking-wide transition-all duration-300 active:scale-[0.97] disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  ),
)

Button.displayName = 'Button'
