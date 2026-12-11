import { Html, Head, Main, NextScript } from 'next/document';

// Applies the saved (or system) theme before the first paint, so dark mode
// doesn't flash white on load.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function Document({ dir, locale }) {
  return (
    <Html dir={dir} lang={locale} className={dir}>
      <Head>
        <meta name="theme-color" content="#1f67a8" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (ctx) => {
  const initialProps = await ctx.defaultGetInitialProps(ctx);
  const locale = ctx?.locale || 'en';
  const dir = locale === 'fa' ? 'rtl' : 'ltr';
  return {
    ...initialProps,
    dir,
    locale,
  };
};
