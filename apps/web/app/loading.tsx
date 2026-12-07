export default function Loading() {
  return <section className="panel" role="status"><div className="animate-pulse stack"><span className="h-5 w-32 rounded bg-[var(--surface2)]"/><span className="h-3 w-48 rounded bg-[var(--surface2)]"/></div><span className="sr-only">Loading workspace</span></section>;
}
