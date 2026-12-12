import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'outline' | 'outlineLight' | 'text';
type Size = 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  /** Trailing icon. */
  icon?: LucideIcon;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps &
  (
    | { to: string; href?: never }
    | { href: string; to?: never; newTab?: boolean }
    | ({ to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden font-display font-semibold tracking-wide transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-copper-400 text-ink-950 hover:bg-copper-300',
  outline: 'border border-ink-300 text-ink-900 hover:border-copper-600 hover:text-copper-700',
  outlineLight: 'border border-white/25 text-white hover:border-copper-400 hover:text-copper-300',
  text: 'text-copper-700 hover:text-copper-900',
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base',
};

function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon: Icon, className, children } = props;
  const classes = cn(base, variants[variant], variant !== 'text' && sizes[size], className);

  const content = (
    <>
      {/* Light sweep on hover. */}
      {variant === 'primary' && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/40 transition-[left] duration-700 group-hover/btn:left-[150%]"
        />
      )}
      <span className="relative">{children}</span>
      {Icon && (
        <Icon
          aria-hidden
          className="relative size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      )}
    </>
  );

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    );
  }

  if (props.href !== undefined) {
    const newTab = 'newTab' in props && props.newTab;
    return (
      <a
        href={props.href}
        className={classes}
        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, icon: _i, className: _c, children: _ch, ...rest } = props;
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

export default Button;
