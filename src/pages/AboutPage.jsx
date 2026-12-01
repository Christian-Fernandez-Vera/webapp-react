export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
        La nostra storia
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-6">
        Chi siamo
      </h1>
      {/* Sezione Testo principale */}
      <div className="bg-brand-champagne border border-brand-muted/15 rounded-lg p-8 max-w-3xl space-y-4 text-brand-muted leading-relaxed">
        <p>
          <strong className="text-brand-dark">Quipurati</strong> nasce con un
          obiettivo preciso: rendere accessibile il fascino dell&apos;orologeria
          curata, unendo estetica pulita, affidabilità e schede tecniche
          trasparenti.
        </p>
        <p>
          Ogni segnatempo del catalogo è organizzato per categoria per
          permettere una ricerca semplice tra automatici, cronografi, diver e
          modelli classici.
        </p>
      </div>
    </section>
  );
}
