import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import Reveal from './Reveal';
import type { Tone } from './Section';

interface SectionHeadingProps {
  /** Technical index shown before the eyebrow, e.g. "01". */
  index?: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  id?: string;
  tone?: Tone;
  align?: 'left' | 'center';
  className?: string;
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  tone = 'light',
  align = 'left',
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark';

  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p
        className={cn(
          'eyebrow flex items-center gap-3',
          align === 'center' && 'justify-center',
          dark ? 'text-copper-300' : 'text-copper-700',
        )}
      >
        {index && <span className={dark ? 'text-ink-400' : 'text-ink-400'}>{index}</span>}
        <span aria-hidden className="h-px w-10 bg-current" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl',
          dark ? 'text-white' : 'text-ink-950',
        )}
      >
        {title}
      </h2>
      {description && (
        <div className={cn('mt-5 text-lg leading-relaxed', dark ? 'text-ink-300' : 'text-ink-600')}>
          {description}
        </div>
      )}
    </Reveal>
  );
}

export default SectionHeading;
