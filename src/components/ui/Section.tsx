import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import Container from './Container';

export type Tone = 'light' | 'muted' | 'dark';

const tones: Record<Tone, string> = {
  light: 'bg-white text-ink-800',
  muted: 'bg-ink-50 text-ink-800 bg-blueprint-light',
  dark: 'bg-ink-950 text-ink-200',
};

interface SectionProps {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  /** Accessible name, usually the id of the section heading. */
  labelledBy?: string;
}

function Section({ children, tone = 'light', id, className, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative overflow-hidden py-20 sm:py-28', tones[tone], className)}
    >
      {tone === 'dark' && <div aria-hidden className="bg-blueprint absolute inset-0 opacity-60" />}
      <Container className="relative">{children}</Container>
    </section>
  );
}

export default Section;
