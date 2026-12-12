import { useEffect, useState } from 'react';
import { contacts } from '@/data/contacts';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';
import { isOpenAt } from '@/utils/opening-hours';

/** Live "Open now / Closed now" badge based on data/contacts.ts opening hours. */
function OpenStatusBadge({
  tone = 'light',
  className,
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const { t } = useLanguage();
  const hours = contacts.openingHours;
  const [open, setOpen] = useState(() => (hours ? isOpenAt(hours, new Date()) : false));

  useEffect(() => {
    if (!hours) return;
    const id = window.setInterval(() => setOpen(isOpenAt(hours, new Date())), 60_000);
    return () => window.clearInterval(id);
  }, [hours]);

  if (!hours) return null;

  return (
    <span
      role="status"
      className={cn(
        'inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider uppercase',
        open
          ? tone === 'dark'
            ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
            : 'border-emerald-600/30 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300'
          : tone === 'dark'
            ? 'border-red-400/40 bg-red-400/10 text-red-300'
            : 'border-red-600/30 bg-red-50 text-red-800 dark:border-red-400/40 dark:bg-red-400/10 dark:text-red-300',
        className,
      )}
    >
      <span aria-hidden className="relative flex size-2">
        {open && (
          <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />
        )}
        <span
          className={cn('relative size-2 rounded-full', open ? 'bg-emerald-500' : 'bg-red-500')}
        />
      </span>
      {open ? t('hours.open') : t('hours.closed')}
    </span>
  );
}

export default OpenStatusBadge;
