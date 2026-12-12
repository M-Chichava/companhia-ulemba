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
        'bg-blueprint-light flex flex-col items-center border border-dashed border-line-strong px-6 py-16 text-center',
        className,
      )}
    >
      <span className="flex size-14 items-center justify-center border border-accent-line text-accent">
        <Icon aria-hidden className="size-7" strokeWidth={1.25} />
      </span>
      <h3 className="mt-6 text-xl font-semibold text-fg">{title}</h3>
      {text && <p className="mt-2 max-w-md text-fg-muted">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default EmptyState;
