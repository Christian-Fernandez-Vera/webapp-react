import { Link } from "react-router";
import { Frown } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center flex flex-col items-center">
      <Frown className="w-20 h-20 text-brand-accent mb-6" />
      <h1 className="font-serif text-4xl font-bold text-brand-dark mb-3">
        404 — Pagina non trovata
      </h1>
      <p className="text-brand-muted mb-8 max-w-md">
        La rotta che hai inserito non esiste o il contenuto non è più
        disponibile.
      </p>
      {/* link per tornare alla Home Page */}
      <Link
        to="/"
        className="inline-block bg-brand-dark hover:bg-brand-surface text-brand-light px-7 py-3 rounded-md text-sm font-medium tracking-wide transition-colors"
      >
        Torna alla Home
      </Link>
    </section>
  );
}
