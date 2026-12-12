import { useSearchParams } from 'react-router';
import { FolderOpen, SearchX } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import EmptyState from '@/components/sections/EmptyState';
import ProjectList from '@/components/sections/projects/ProjectList';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { projectCategories, projectStatusLabels, projects } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import type { ProjectStatus } from '@/types/content';
import { visible } from '@/utils/content';
import { cn } from '@/utils/cn';

interface FilterOption {
  value: string;
  label: string;
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-ink-500">{label}</legend>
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
                  ? 'border-ink-950 bg-ink-950 text-white'
                  : 'border-ink-200 bg-white text-ink-700 hover:border-copper-500 hover:text-copper-700',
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

const ALL = 'all';

function Projects() {
  const { t, localize } = useLanguage();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? ALL;
  const status = params.get('status') ?? ALL;

  const all = visible(projects);
  // Featured projects first, otherwise keep configured order.
  const sorted = [...all].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const filtered = sorted.filter(
    (p) =>
      (category === ALL || p.category === category) &&
      (status === ALL || p.projectStatus === status),
  );

  const setFilter = (key: 'category' | 'status', value: string) => {
    const next = new URLSearchParams(params);
    if (value === ALL) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const categoryOptions: FilterOption[] = [
    { value: ALL, label: t('projects.filter.all') },
    ...projectCategories
      .filter((c) => all.some((p) => p.category === c.id))
      .map((c) => ({ value: c.id, label: localize(c.label) })),
  ];
  const statusOptions: FilterOption[] = [
    { value: ALL, label: t('projects.filter.all') },
    ...(Object.keys(projectStatusLabels) as ProjectStatus[])
      .filter((s) => all.some((p) => p.projectStatus === s))
      .map((s) => ({ value: s, label: localize(projectStatusLabels[s]) })),
  ];

  return (
    <>
      <Seo page="projects" />
      <PageBanner index="04" title={t('nav.projects')} subtitle={t('projects.banner')} />

      <Section tone="muted">
        {all.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title={t('projects.empty.title')}
            text={t('projects.empty.text')}
          />
        ) : (
          <>
            <div className="flex flex-col gap-6 border-b border-ink-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-6 sm:flex-row sm:gap-10">
                <FilterGroup
                  label={t('projects.filter.category')}
                  options={categoryOptions}
                  value={category}
                  onChange={(v) => setFilter('category', v)}
                />
                <FilterGroup
                  label={t('projects.filter.status')}
                  options={statusOptions}
                  value={status}
                  onChange={(v) => setFilter('status', v)}
                />
              </div>
              <p className="font-mono text-sm text-ink-500" aria-live="polite">
                {String(filtered.length).padStart(2, '0')} {t('projects.results')}
              </p>
            </div>

            <div className="mt-10">
              {filtered.length > 0 ? (
                <ProjectList key={`${category}-${status}`} projects={filtered} />
              ) : (
                <EmptyState
                  icon={SearchX}
                  title={t('projects.emptyFiltered')}
                  action={
                    <Button variant="outline" onClick={() => setParams({}, { replace: true })}>
                      {t('projects.clearFilters')}
                    </Button>
                  }
                />
              )}
            </div>
          </>
        )}
      </Section>

      <ContactCta />
    </>
  );
}

export default Projects;
