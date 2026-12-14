import { cn } from '@/utils/cn';

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterGroupProps {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

/** A row of toggle buttons (aria-pressed) for filtering a list. */
function FilterGroup({ label, options, value, onChange }: FilterGroupProps) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-fg-subtle">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={active}
              className={cn(
                'border px-4 py-2 text-sm font-medium transition-colors duration-200',
                active
                  ? 'border-fg bg-fg text-surface'
                  : 'border-line bg-surface text-fg-2 hover:border-copper-500 hover:text-accent',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default FilterGroup;
