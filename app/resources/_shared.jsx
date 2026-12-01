import Link from "next/link";

export function ResourcePage({ eyebrow, title, intro, toc, related, children }) {
  return (
    <main className="wrap py-12 sm:py-16">
      <Link
        href="/resources"
        className="text-sm font-semibold text-[#9C3B22] hover:underline"
      >
        &larr; Back to Resources
      </Link>

      <header className="mt-6 max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h-display mt-4">{title}</h1>
        <p className="lead mt-4 text-[#5B5344]">{intro}</p>
      </header>

      {toc && toc.length > 0 && (
        <nav aria-label="On this page" className="card mt-10 p-6 sm:p-8">
          <h2 className="h-card">On this page</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block rounded-xl border border-[#E3DACB] px-4 py-3 text-sm font-medium text-[#1C1A16] transition hover:border-[#9C3B22] hover:text-[#9C3B22]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-8 space-y-6">{children}</div>

      {related && related.length > 0 && (
        <aside className="card mt-10 p-6 sm:p-8">
          <h2 className="h-card">Related resources</h2>
          <ul className="mt-4 space-y-2">
            {related.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium text-[#9C3B22] hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <p className="mt-10 text-sm leading-relaxed text-[#5B5344]">
        Questions about this page? Contact the Journivo editorial office at{" "}
        <a
          href="mailto:wisdomchukwuemeka97@gmail.com"
          className="font-medium text-[#9C3B22] underline"
        >
          wisdomchukwuemeka97@gmail.com
        </a>
        . Journivo Publishing, Port Harcourt, Nigeria.
      </p>
    </main>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="card scroll-mt-24 p-6 sm:p-8">
      <h2 className="h-card">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-[#1C1A16]/85">
        {children}
      </div>
    </section>
  );
}

export function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Steps({ items }) {
  return (
    <ol className="list-decimal space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  );
}

export function Note({ children }) {
  return (
    <p className="rounded-xl border border-[#E3DACB] bg-[#F0EAE0] px-4 py-3 text-sm leading-relaxed">
      {children}
    </p>
  );
}
