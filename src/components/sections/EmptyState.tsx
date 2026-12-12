import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  text?: string;
  action?: ReactNode;
  className?: string;
}

function EmptyState({ icon: Icon, title, text, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'bg-blueprint-light flex flex-col items-center border border-dashed border-ink-300 px-6 py-16 text-center',
        className,
      )}
    >
      <span className="flex size-14 items-center justify-center border border-copper-200 text-copper-700">
        <Icon aria-hidden className="size-7" strokeWidth={1.25} />
      </span>
      <h3 className="mt-6 text-xl font-semibold text-ink-950">{title}</h3>
      {text && <p className="mt-2 max-w-md text-ink-600">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default EmptyState;
