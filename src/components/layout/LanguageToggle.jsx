import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { localizePath } from '@/lib/seoRoutes';

export default function LanguageToggle() {
  const { lang, setLang } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  // Save the choice, then move to the same page in that language when it has its own URL.
  const choose = (newLang) => {
    setLang(newLang);
    const target = localizePath(location.pathname, newLang);
    if (target !== location.pathname) navigate(target + location.search + location.hash);
  };

  const btn = (code, label) => (
    <button
      onClick={() => choose(code)}
      className={`px-2 py-0.5 rounded-full font-medium transition-all duration-200 ${
        lang === code
          ? 'bg-background text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex items-center bg-muted rounded-full p-0.5 text-xs">
      {btn('en', 'EN')}
      {btn('es', 'ES')}
    </div>
  );
}
