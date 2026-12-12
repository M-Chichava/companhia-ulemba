import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ArrowRight, Menu, X } from 'lucide-react';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import ThemeToggle from '@/components/common/ThemeToggle';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { NAV_ITEMS } from '@/config/navigation';
import { site } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { cn } from '@/utils/cn';
import { assetUrl } from '@/utils/asset';

const QUOTE_LINK = `${ROUTES.contact}?type=quote#contact-form`;

function Logo() {
  return (
    <Link to={ROUTES.home} className="flex shrink-0 items-center gap-3" aria-label={site.name}>
      <img src={assetUrl(site.logoMark)} alt="" width={40} height={40} className="size-10" />
      <span className="font-display text-sm tracking-widest text-fg uppercase sm:text-lg sm:tracking-[0.12em]">
        Companhia <span className="font-bold text-accent">Ulemba</span>
      </span>
    </Link>
  );
}

function Header() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200',
      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-copper-400 after:transition-transform after:duration-300',
      isActive
        ? 'text-fg after:scale-x-100'
        : 'text-fg-muted after:scale-x-0 hover:text-fg hover:after:scale-x-100',
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || menuOpen
          ? 'border-b border-line bg-band/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-3 sm:gap-6">
        <Logo />

        <nav aria-label={t('nav.main')} className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map(({ to, labelKey }) => (
            <NavLink key={to} to={to} end={to === ROUTES.home} className={linkClass}>
              {t(labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          {/* On small phones the toggle lives in the mobile menu to save space. */}
          <ThemeToggle className="hidden sm:flex" />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="p-2 text-fg xl:hidden"
          >
            {menuOpen ? (
              <X aria-hidden className="size-6" />
            ) : (
              <Menu aria-hidden className="size-6" />
            )}
            <span className="sr-only">
              {menuOpen ? t('common.closeMenu') : t('common.openMenu')}
            </span>
          </button>
        </div>
      </Container>

      {/* Mobile / tablet navigation */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="bg-blueprint h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-band xl:hidden"
      >
        <Container className="py-8">
          <nav aria-label={t('nav.main')}>
            <ul className="divide-y divide-line border-y border-line">
              {NAV_ITEMS.map(({ to, labelKey }, i) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === ROUTES.home}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between py-4 font-display text-2xl',
                        isActive ? 'text-accent' : 'text-fg',
                      )
                    }
                  >
                    {t(labelKey)}
                    <span className="font-mono text-xs text-fg-subtle">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex items-center gap-3 sm:hidden">
            <ThemeToggle />
          </div>
          <Button to={QUOTE_LINK} icon={ArrowRight} size="lg" className="mt-8 w-full">
            {t('common.requestQuote')}
          </Button>
        </Container>
      </div>
    </header>
  );
}

export default Header;
