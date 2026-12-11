import { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

export const navItems = [
  { href: '#about', key: 'About' },
  { href: '#services', key: 'nav_services' },
  { href: '#experience', key: 'nav_experience' },
  { href: '#Projects', key: 'Projects' },
  { href: '#contact', key: 'nav_contact' },
];

// Material 3 top app bar: transparent at the top, tonal surface + elevation once scrolled.
export default function SiteHeader() {
  const { t } = useTranslation('common');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-emphasized ${
        scrolled || open
          ? 'bg-surface-container/85 shadow-elev-2 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label={t('Maryam Alipour')}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-sm font-black text-on-primary" dir="ltr">
            MA
          </span>
          <span className="hidden text-base font-bold text-on-surface sm:block">{t('Maryam Alipour')}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-on-surface/[.08] hover:text-on-surface"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <LanguageSwitcher />
          <ThemeToggle labelLight={t('theme_light')} labelDark={t('theme_dark')} />
          <button
            className="icon-btn lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t('menu')}
          >
            {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* mobile navigation drawer */}
      <div
        id="mobile-nav"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-emphasized lg:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <nav className="min-h-0" aria-label="Mobile">
          <ul className="container-page flex flex-col gap-1 pb-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="block rounded-full px-5 py-3 text-sm font-medium text-on-surface hover:bg-on-surface/[.08]"
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
