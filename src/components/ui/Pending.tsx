import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

/** Clearly identified placeholder for information the client has not provided yet. */
function Pending({ label, className }: { label?: string; className?: string }) {
  const { t } = useLanguage();

  return (
    <span
      className={cn(
        'inline-flex items-center border border-dashed border-current px-2 py-0.5 font-mono text-xs tracking-wide opacity-70',
        className,
      )}
    >
      [{label ?? t('common.pending')}]
    </span>
  );
}

export default Pending;
