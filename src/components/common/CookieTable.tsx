import type { CookieItem } from '@/data/legal';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

/**
 * Name, provider, type, purpose and duration of each cookie in a category.
 * `compact` (cookie dialog) keeps only name, purpose and duration.
 */
function CookieTable({ items, compact = false }: { items: CookieItem[]; compact?: boolean }) {
  const { t, localize } = useLanguage();
  const cell = 'px-4 py-3';

  return (
    <div className="overflow-x-auto border border-line">
      <table
        className={cn('w-full text-left text-sm', compact ? 'min-w-[28rem]' : 'min-w-[40rem]')}
      >
        <thead className="bg-surface-2 font-mono text-[11px] tracking-wider text-fg-subtle uppercase">
          <tr>
            <th scope="col" className={cn(cell, 'font-medium')}>
              {t('consent.col.name')}
            </th>
            {!compact && (
              <>
                <th scope="col" className={cn(cell, 'font-medium')}>
                  {t('consent.col.provider')}
                </th>
                <th scope="col" className={cn(cell, 'font-medium')}>
                  {t('consent.col.kind')}
                </th>
              </>
            )}
            <th scope="col" className={cn(cell, 'font-medium')}>
              {t('consent.col.purpose')}
            </th>
            <th scope="col" className={cn(cell, 'font-medium')}>
              {t('consent.col.duration')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line align-top">
          {items.map((item) => (
            <tr key={item.name}>
              <th
                scope="row"
                className={cn(cell, 'font-mono text-xs font-medium whitespace-nowrap text-fg')}
              >
                {item.name}
              </th>
              {!compact && (
                <>
                  <td className={cn(cell, 'whitespace-nowrap')}>{item.provider}</td>
                  <td className={cell}>{t(`consent.kind.${item.kind}`)}</td>
                </>
              )}
              <td className={cell}>{localize(item.purpose)}</td>
              <td className={cell}>{localize(item.duration)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CookieTable;
