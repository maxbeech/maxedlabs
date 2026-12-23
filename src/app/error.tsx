'use client';

import { useEffect } from 'react';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error('Page failed to render', { path: location.pathname, digest: error.digest, error }); }, [error]);
  return (
    <div className="wrap page">
      <h1>This page didn’t load</h1>
      <p className="intro">Something went wrong on our side.</p>
      <p className="actions"><button type="button" className="button" onClick={reset}>Try again</button></p>
    </div>
  );
}
