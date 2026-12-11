import { useRouter } from 'next/router';
import { useEffect } from 'react';

// Material 3 segmented button for EN / FA.
export default function LanguageSwitcher() {
  const router = useRouter();
  const { locale, locales, asPath } = router;

  useEffect(() => {
    const html = document.documentElement;
    const dir = locale === 'fa' ? 'rtl' : 'ltr';
    html.dir = dir;
    html.lang = locale;
    // only swap the direction classes, keep `dark` and anything else
    html.classList.remove('rtl', 'ltr');
    html.classList.add(dir);
  }, [locale]);

  const changeLanguage = (lang) => {
    if (lang !== locale) {
      router.push(asPath, asPath, { locale: lang, scroll: false });
    }
  };

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex h-9 overflow-hidden rounded-full border border-outline text-xs font-semibold"
      dir="ltr"
    >
      {locales.map((lang, i) => {
        const active = lang === locale;
        return (
          <button
            key={lang}
            onClick={() => changeLanguage(lang)}
            aria-pressed={active}
            className={`relative min-w-[44px] px-3 transition-colors ${i > 0 ? 'border-l border-outline' : ''} ${
              active
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface hover:bg-on-surface/[.08]'
            }`}
          >
            {lang.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
