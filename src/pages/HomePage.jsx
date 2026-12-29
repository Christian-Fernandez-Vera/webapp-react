import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { ShieldCheck } from "lucide-react";
import Alert from "../components/Alert";

export default function HomePage() {
  const { isAuthenticated } = useAuth0();

  return (
    <section className="bg-brand-champagne border-b border-brand-muted/15">
      <div className="max-w-6xl mx-auto px-6 py-24">
        {isAuthenticated && (
          <div className="mb-8 max-w-xl">
            <Alert type="success">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Sei autenticato come amministratore di Quipurati.</span>
            </Alert>
          </div>
        )}

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-4">
          Collezione Boutique
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark leading-tight max-w-2xl mb-6">
          L&apos;eleganza del tempo, selezionata per ogni occasione.
        </h1>
        <p className="text-brand-muted text-lg max-w-xl mb-10 leading-relaxed">
          Orologi automatici, cronografi, diver e accessori scelti con cura.
          Esplora il nostro catalogo completo e scopri ogni dettaglio tecnico.
        </p>
        {/* si mette link per andare ai prodotti */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-7 py-3.5 rounded-md text-sm font-medium tracking-wide transition-colors"
        >
          <span>Esplora il catalogo</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
