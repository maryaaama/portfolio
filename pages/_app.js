import { appWithTranslation } from 'next-i18next';
import nextI18NextConfig from '../next-i18next.config';
import 'vazirmatn/Vazirmatn-Variable-font-face.css';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default appWithTranslation(MyApp, nextI18NextConfig);
