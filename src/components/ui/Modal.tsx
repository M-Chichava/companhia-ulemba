import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Accessible title, shown in the header. */
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Native <dialog> modal: focus trapping, Esc to close and backdrop come from the browser. */
function Modal({ open, onClose, title, children, className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="modal-title"
      className={cn(
        'm-auto max-h-[90vh] w-[min(64rem,calc(100%-2rem))] overflow-hidden border border-line bg-band p-0 text-fg-2 backdrop:bg-band/80 backdrop:backdrop-blur-sm',
        className,
      )}
    >
      {open && (
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
            <h2 id="modal-title" className="text-xl font-semibold text-fg">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 p-2 text-fg-muted transition-colors hover:text-accent"
            >
              <X aria-hidden className="size-5" />
              <span className="sr-only">{t('common.close')}</span>
            </button>
          </div>
          <div className="overflow-y-auto">{children}</div>
        </div>
      )}
    </dialog>
  );
}

export default Modal;
