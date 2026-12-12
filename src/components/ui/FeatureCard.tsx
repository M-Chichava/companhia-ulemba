import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Tone } from './Section';

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  /** Technical index, e.g. "01". */
  index?: string;
  tone?: Tone;
  footer?: ReactNode;
  className?: string;
}

/** Square-edged card with corner brackets and a copper scan line on hover. */
function FeatureCard({
  title,
  description,
  icon: Icon,
  index,
  tone = 'light',
  footer,
  className,
}: FeatureCardProps) {
  const dark = tone === 'dark';

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden border p-7 transition-colors duration-300',
        dark
          ? 'border-white/10 bg-ink-900/60 backdrop-blur-sm hover:border-copper-500/50'
          : 'border-ink-200 bg-white hover:border-copper-300',
        className,
      )}
    >
      <span aria-hidden className="corner-frame pointer-events-none absolute inset-0" />
      {/* Top scan line */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-copper-300 via-copper-500 to-transparent transition-transform duration-700 group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        {Icon && (
          <span
            className={cn(
              'flex size-12 items-center justify-center border transition-colors duration-300',
              dark
                ? 'border-copper-500/40 text-copper-300 group-hover:bg-copper-500/10'
                : 'border-copper-200 text-copper-700 group-hover:bg-copper-50',
            )}
          >
            <Icon aria-hidden className="size-6" strokeWidth={1.5} />
          </span>
        )}
        {index && (
          <span className={cn('font-mono text-xs', dark ? 'text-ink-500' : 'text-ink-300')}>
            {index}
          </span>
        )}
      </div>

      <h3 className={cn('mt-5 text-xl font-semibold', dark ? 'text-white' : 'text-ink-950')}>
        {title}
      </h3>
      <p className={cn('mt-3 leading-relaxed', dark ? 'text-ink-300' : 'text-ink-600')}>
        {description}
      </p>
      {footer && <div className="mt-auto pt-6">{footer}</div>}
    </article>
  );
}

export default FeatureCard;
