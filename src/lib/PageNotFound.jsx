import React, { useEffect } from 'react';
import Link from '@/components/LocalizedLink';
import { useL } from '@/lib/i18n';

export default function PageNotFound() {
  const L = useL();
  useEffect(() => {
    document.title = L('Page not found | FileXone', 'Página no encontrada | FileXone');
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
    robots.content = 'noindex';
  }, [L]);
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <p className="text-7xl font-extrabold text-primary/30 mb-4">404</p>
        <h1 className="text-2xl font-bold text-foreground mb-2">{L('Page not found', 'Página no encontrada')}</h1>
        <p className="text-muted-foreground mb-8">
          {L("The page you're looking for doesn't exist or has moved.", 'La página que buscas no existe o se ha movido.')}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
            {L('Go to FileXone', 'Ir a FileXone')}
          </Link>
          <Link to="/compress-pdf" className="px-5 py-2.5 rounded-full border border-border text-sm font-semibold hover:bg-muted transition-colors">
            {L('Compress PDF', 'Comprimir PDF')}
          </Link>
        </div>
      </div>
    </div>
  );
}
