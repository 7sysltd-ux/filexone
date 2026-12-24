import React, { lazy, Suspense } from 'react';

/**
 * Code-split page. Each page loads its own chunk, so a visitor only downloads the
 * page they open. `preload()` lets main.jsx fetch the current page before the first
 * render, so the prerendered HTML is replaced by the real page with no blank gap.
 */
export function lazyPage(factory) {
  let Loaded = null;
  let promise = null;
  const load = () => {
    promise ||= factory().then((m) => { Loaded = m.default; return m; });
    return promise;
  };
  const Lazy = lazy(load);
  function Page(props) {
    if (Loaded) return <Loaded {...props} />;
    return (
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Lazy {...props} />
      </Suspense>
    );
  }
  Page.preload = load;
  return Page;
}
