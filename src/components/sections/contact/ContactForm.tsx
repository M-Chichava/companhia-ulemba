import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CircleAlert, CircleCheck, LoaderCircle, Send, Settings } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/form';
import type { TranslationKey } from '@/config/translations';
import { whatsappUrl } from '@/config/social';
import { contacts } from '@/data/contacts';
import { materialCategories } from '@/data/materials';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { isContactFormConfigured, submitContactForm } from '@/services/contact';
import { visible } from '@/utils/content';
import { cn } from '@/utils/cn';
import { fieldAria } from '@/utils/form';

/** Submissions faster than this after the form appears are treated as bots. */
const MIN_FILL_MS = 3000;
const OTHER = 'other';

function buildSchema(t: (key: TranslationKey) => string, hasServiceOptions: boolean) {
  return z
    .object({
      type: z.enum(['general', 'quote']),
      name: z.string().trim().min(2, t('validation.name')).max(100, t('validation.name')),
      email: z
        .string()
        .trim()
        .pipe(z.email(t('validation.email'))),
      phone: z
        .string()
        .trim()
        .refine((v) => v === '' || /^\+?[\d\s()-]{7,20}$/.test(v), t('validation.phone')),
      company: z.string().trim().max(120),
      service: z.string().trim().max(160),
      location: z.string().trim().max(160),
      message: z
        .string()
        .trim()
        .min(20, t('validation.message'))
        .max(3000, t('validation.messageMax')),
      consent: z.boolean().refine((v) => v, t('validation.consent')),
      /** Honeypot — real users never see or fill it. */
      website: z.string().max(0),
    })
    .superRefine((data, ctx) => {
      if (data.type === 'quote' && hasServiceOptions && !data.service) {
        ctx.addIssue({ code: 'custom', path: ['service'], message: t('validation.service') });
      }
    });
}

type FormValues = z.infer<ReturnType<typeof buildSchema>>;
type Status = 'idle' | 'success' | 'error';

function ContactForm({ initialType = 'general' }: { initialType?: 'general' | 'quote' }) {
  const { t, localize, language } = useLanguage();
  const configured = isContactFormConfigured();
  const whatsapp = whatsappUrl(t('common.whatsappMessage'));
  // Time the form became interactive, for the minimum-fill-time spam check.
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>('idle');

  const serviceOptions = visible(materialCategories).map((s) => ({
    value: localize(s.title),
    label: localize(s.title),
  }));
  const hasServiceOptions = serviceOptions.length > 0;
  const schema = useMemo(() => buildSchema(t, hasServiceOptions), [t, hasServiceOptions]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: initialType,
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      location: '',
      message: '',
      consent: false,
      website: '',
    },
  });

  const type = useWatch({ control, name: 'type' });
  const isQuote = type === 'quote';

  const onSubmit = async (values: FormValues) => {
    if (Date.now() - mountedAt.current < MIN_FILL_MS) {
      setError('root', { message: t('validation.tooFast') });
      return;
    }
    setStatus('idle');
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { website, consent, ...data } = values;
    const subject =
      values.type === 'quote'
        ? `Pedido de orçamento — ${values.name}`
        : `Contacto pelo website — ${values.name}`;
    try {
      await submitContactForm({
        ...data,
        type: values.type === 'quote' ? t('form.type.quote') : t('form.type.general'),
        language,
        _subject: subject,
        _replyto: values.email,
      });
      setStatus('success');
      reset();
      mountedAt.current = Date.now();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start border border-emerald-600/30 bg-emerald-50 p-8 dark:border-emerald-400/30 dark:bg-emerald-400/10"
      >
        <CircleCheck
          aria-hidden
          className="size-10 text-emerald-700 dark:text-emerald-400"
          strokeWidth={1.5}
        />
        <h3 className="mt-5 text-2xl font-semibold text-fg">{t('form.success.title')}</h3>
        <p className="mt-2 text-fg-2">{t('form.success.text')}</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          {t('form.success.again')}
        </Button>
      </div>
    );
  }

  const types = [
    { value: 'general', label: t('form.type.general') },
    { value: 'quote', label: t('form.type.quote') },
  ] as const;

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="space-y-6">
      {!configured && (
        <div
          role="note"
          className="flex gap-4 border border-dashed border-amber-500 bg-amber-50 p-5 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200"
        >
          <Settings aria-hidden className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{t('form.notConfigured.title')}</p>
            <p className="mt-1 text-sm">
              {t('form.notConfigured.text')}{' '}
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-2"
                >
                  WhatsApp<span className="sr-only"> {t('common.newTab')}</span>
                </a>
              )}
              {whatsapp && contacts.email && ' · '}
              {contacts.email && (
                <a
                  href={`mailto:${contacts.email}`}
                  className="font-semibold underline underline-offset-2"
                >
                  {contacts.email}
                </a>
              )}
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex gap-4 border border-red-600/30 bg-red-50 p-5 text-red-900 dark:bg-red-400/10 dark:text-red-200"
        >
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{t('form.error.title')}</p>
            <p className="mt-1 text-sm">{t('form.error.text')}</p>
          </div>
        </div>
      )}

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-fg-2">{t('form.type')}</legend>
        <div className="grid grid-cols-2 border border-line">
          {types.map((option) => (
            <label
              key={option.value}
              className={cn(
                'relative cursor-pointer px-4 py-3 text-center text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper-500',
                type === option.value
                  ? 'bg-fg text-surface'
                  : 'bg-surface text-fg-2 hover:text-accent',
              )}
            >
              <input type="radio" value={option.value} {...register('type')} className="sr-only" />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="cf-name" label={t('form.name')} error={errors.name?.message}>
          <Input
            {...fieldAria('cf-name', errors.name?.message)}
            autoComplete="name"
            {...register('name')}
          />
        </Field>
        <Field id="cf-email" label={t('form.email')} error={errors.email?.message}>
          <Input
            {...fieldAria('cf-email', errors.email?.message)}
            type="email"
            autoComplete="email"
            {...register('email')}
          />
        </Field>
        <Field id="cf-phone" label={t('form.phone')} optional error={errors.phone?.message}>
          <Input
            {...fieldAria('cf-phone', errors.phone?.message)}
            type="tel"
            autoComplete="tel"
            {...register('phone')}
          />
        </Field>
        <Field id="cf-company" label={t('form.company')} optional error={errors.company?.message}>
          <Input
            {...fieldAria('cf-company', errors.company?.message)}
            autoComplete="organization"
            {...register('company')}
          />
        </Field>
      </div>

      {isQuote && (
        <div className="grid gap-6 sm:grid-cols-2">
          <Field
            id="cf-service"
            label={t('form.service')}
            optional={!hasServiceOptions}
            error={errors.service?.message}
          >
            {hasServiceOptions ? (
              <Select
                {...fieldAria('cf-service', errors.service?.message)}
                {...register('service')}
              >
                <option value="">{t('form.service.placeholder')}</option>
                {serviceOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
                <option value={OTHER}>{t('form.service.other')}</option>
              </Select>
            ) : (
              <Input
                {...fieldAria('cf-service', errors.service?.message)}
                {...register('service')}
              />
            )}
          </Field>
          <Field
            id="cf-location"
            label={t('form.location')}
            optional
            error={errors.location?.message}
          >
            <Input
              {...fieldAria('cf-location', errors.location?.message)}
              {...register('location')}
            />
          </Field>
        </div>
      )}

      <Field
        id="cf-message"
        label={t('form.message')}
        error={errors.message?.message}
        hint={isQuote ? t('form.message.quoteHint') : undefined}
      >
        <Textarea
          {...fieldAria('cf-message', errors.message?.message, isQuote ? 'hint' : undefined)}
          rows={6}
          {...register('message')}
        />
      </Field>

      {/* Honeypot: hidden from users and assistive tech. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-fg-2">
          <input
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'cf-consent-error' : undefined}
            className="mt-0.5 size-4 shrink-0 accent-copper-600"
            {...register('consent')}
          />
          <span>
            {t('form.consent')}{' '}
            <Link
              to={ROUTES.privacy}
              target="_blank"
              rel="noopener"
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              {t('form.consentPrivacy')}
              <span className="sr-only"> {t('common.newTab')}</span>
            </Link>
          </span>
        </label>
        {errors.consent && (
          <p
            id="cf-consent-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400"
          >
            <CircleAlert aria-hidden className="size-4 shrink-0" />
            {errors.consent.message}
          </p>
        )}
      </div>

      {errors.root && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400"
        >
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {errors.root.message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={!configured || isSubmitting}
        className="w-full sm:w-auto"
      >
        <span className="inline-flex items-center gap-2">
          {isSubmitting ? (
            <LoaderCircle aria-hidden className="size-5 animate-spin" />
          ) : (
            <Send aria-hidden className="size-5" />
          )}
          {isSubmitting ? t('form.submitting') : isQuote ? t('form.submitQuote') : t('form.submit')}
        </span>
      </Button>
    </form>
  );
}

export default ContactForm;
