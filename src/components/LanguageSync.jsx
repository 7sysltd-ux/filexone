import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useI18n, preferredLanguage } from '@/lib/i18n';
import { langFromPath, localizePath } from '@/lib/seoRoutes';

/**
 * Keeps the UI language in step with the URL.
 * /es/... pages are Spanish and their English twins are English. A visitor who prefers
 * Spanish (saved choice or browser language) and lands on an English twin is sent to the
 * Spanish URL. Crawlers have no saved choice and an English browser, so they are not redirected.
 */
export default function LanguageSync() {
  const { lang, setLang } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const pathLang = langFromPath(location.pathname);
    if (pathLang === 'en' && preferredLanguage() === 'es') {
      navigate(localizePath(location.pathname, 'es') + location.search + location.hash, { replace: true });
      return;
    }
    if (pathLang && pathLang !== lang) setLang(pathLang, { persist: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return null;
}
