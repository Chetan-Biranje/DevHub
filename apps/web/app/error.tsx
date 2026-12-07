'use client';
export default function ErrorState({ reset }: { reset: () => void }) {
  return <section className="panel" role="alert"><h1>Workspace unavailable</h1><p>Retry this page once the service is available.</p><div className="actions"><button onClick={reset} className="button">Retry</button></div></section>;
}
