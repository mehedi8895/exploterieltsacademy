import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-brand-background text-brand-ink">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 py-16">
        <p className="mb-4 font-english text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
          Welcome to {siteConfig.shortName}
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-brand-navy sm:text-6xl">
          {siteConfig.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={siteConfig.contact.whatsapp}
            className="rounded-xl bg-brand-orange px-6 py-3 font-semibold text-white transition hover:brightness-95"
          >
            WhatsApp Us
          </a>
          <a
            href={siteConfig.address.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-brand-primary/20 bg-white px-6 py-3 font-semibold text-brand-primary transition hover:bg-brand-light"
          >
            Find Our Academy
          </a>
        </div>
        <p className="mt-8 max-w-xl text-sm text-brand-muted">
          {siteConfig.address.full}
        </p>
      </section>
    </main>
  );
}
