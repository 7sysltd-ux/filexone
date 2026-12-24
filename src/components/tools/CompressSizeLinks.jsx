import React from 'react';
import Link from '@/components/LocalizedLink';
import { useL } from '@/lib/i18n';
import { getPage } from '@/lib/seoRoutes';

const IDS = ['compress100kb', 'compress200kb', 'compress500kb', 'compress1mb', 'compressEmail'];

/** Links between the compress pages, so users (and Google) find the size they need. */
export default function CompressSizeLinks({ current }) {
  const L = useL();
  const items = [...IDS.filter((id) => id !== current), ...(current !== 'compress' ? ['compress'] : [])];
  const label = {
    compress100kb: '100 KB', compress200kb: '200 KB', compress500kb: '500 KB', compress1mb: '1 MB',
    compressEmail: L('For email', 'Para correo'), compress: L('Any size', 'Cualquier tamaño'),
  };
  return (
    <nav className="max-w-2xl mx-auto px-4 mt-2" aria-label={L('Compress to a specific size', 'Comprimir a un tamaño concreto')}>
      <p className="text-xs text-muted-foreground text-center mb-2">{L('Compress to a specific size:', 'Comprimir a un tamaño concreto:')}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((id) => (
          <Link
            key={id}
            to={getPage(id).en.path}
            className="text-xs font-medium text-primary bg-primary/5 hover:bg-primary/10 border border-primary/20 rounded-full px-3 py-1 transition-colors"
          >
            {label[id]}
          </Link>
        ))}
      </div>
    </nav>
  );
}
