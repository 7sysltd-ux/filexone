import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { localizePath } from '@/lib/seoRoutes';

/** Drop-in for react-router's Link: on Spanish pages, internal links go to the Spanish URL. */
const Link = forwardRef(function LocalizedLink({ to, ...props }, ref) {
  const { lang } = useI18n();
  return <RouterLink ref={ref} to={typeof to === 'string' ? localizePath(to, lang) : to} {...props} />;
});

export default Link;
