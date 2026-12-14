import Link from "next/link";
import { siteConfig } from "@/data/site";

const { brand, contact, nav, socials, footer } = siteConfig;
const serif = { fontFamily: "var(--font-bodoni), serif" };

export default function Footer() {
  return (
    <footer className="border-t border-ink-a/15 bg-surface-a text-ink-a transition-colors duration-300">
      {/* closing statement */}
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pt-20">
        <h2
          className="max-w-4xl text-5xl leading-[1] tracking-[-0.02em] md:text-8xl"
          style={{ ...serif, fontWeight: 700 }}
        >
          Have a question about crypto?{" "}
          <span className="italic text-ink-a/55" style={{ fontWeight: 400 }}>
            Let&rsquo;s talk it through.
          </span>
        </h2>
        <p className="mt-6 max-w-md text-ink-a/65">
          Send an email to{" "}
          <a
            href={`mailto:${contact.email}`}
            className="underline decoration-ink-a/30 underline-offset-4 transition hover:text-ink-a"
          >
            {contact.email}
          </a>{" "}
          and we&rsquo;ll pick a time that suits you.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="rounded-full bg-ink-a px-7 py-3.5 text-sm font-semibold text-surface-a transition hover:opacity-85"
          >
            Email to Book
          </a>
          <Link
            href="/#sessions"
            className="rounded-full border border-ink-a/35 px-7 py-3.5 text-sm font-semibold transition hover:bg-ink-a hover:text-surface-a"
          >
            Explore 1:1 sessions
          </Link>
        </div>
      </div>

      {/* columns */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 border-t border-ink-a/15 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="text-2xl" style={{ ...serif, fontWeight: 700 }}>
              {brand.wordmark}
            </p>
            <p className="mt-1 text-xs text-ink-a/55">{brand.title}</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-a/60">
              Plain-language guidance on Bitcoin, Beldex and digital business,
              in Tamil and English.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={`/${n.href}`}
                    className="text-sm text-ink-a/60 transition hover:text-ink-a"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gallery"
                  className="text-sm text-ink-a/60 transition hover:text-ink-a"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-ink-a/60 transition hover:text-ink-a"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Follow</h3>
            <ul className="mt-4 space-y-2.5">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block text-sm text-ink-a/60 transition hover:text-ink-a"
                  >
                    {s.label}
                    <span className="block text-xs text-ink-a/40 group-hover:text-ink-a/60">
                      {s.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-a/60">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition hover:text-ink-a"
                >
                  {contact.email}
                </a>
              </li>
              <li>{brand.fullAddress}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ink-a/15 py-8">
          <p className="max-w-3xl text-xs leading-relaxed text-ink-a/45">
            {footer.disclaimer}
          </p>
          <div className="mt-6 flex flex-col gap-3 text-xs text-ink-a/50 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <p>{footer.copyright}</p>
              <Link
                href="/privacy"
                className="underline decoration-ink-a/25 underline-offset-4 transition hover:text-ink-a"
              >
                Privacy
              </Link>
            </div>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Website by</span>
              {footer.credits.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-ink-a/25 underline-offset-4 transition hover:text-ink-a"
                >
                  {c.label}
                </a>
              ))}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
