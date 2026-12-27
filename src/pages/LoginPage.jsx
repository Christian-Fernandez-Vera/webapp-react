import { useAuth0 } from "@auth0/auth0-react";
import { Lock } from "lucide-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();

  return (
    <section className="max-w-xl mx-auto px-6 py-24 text-center">
      <div className="bg-brand-champagne border border-brand-muted/15 rounded-lg p-10">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-dark text-brand-accent mb-5">
          <Lock className="w-5 h-5" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
          Area Riservata
        </p>

        <h1 className="font-serif text-3xl font-bold text-brand-dark mb-4">
          Accesso Amministratore
        </h1>
        <p className="text-sm text-brand-muted mb-8">
          Effettua l&apos;accesso per gestire il catalogo Quipurati (creazione,
          modifica ed eliminazione prodotti).
        </p>
        <button
          type="button"
          onClick={() => loginWithRedirect()}
          className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-7 py-3 rounded-md text-sm font-medium tracking-wide transition-colors cursor-pointer"
        >
          Accedi con Auth0
        </button>
      </div>
    </section>
  );
}
