import Alert from "../components/Alert";
import Loader from "../components/Loader";
import {
  Calendar,
  Package,
  AlertCircle,
  ArrowLeft,
  Pencil,
} from "lucide-react";
import { BACKEND_API, BACKEND_URL } from "../lib/vars";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import DeleteProduct from "../components/features/DeleteProduct";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingleProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth0();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(`${BACKEND_API}products/${id}`);

        if (!response.ok) {
          // 404 (non esiste) o 400 (ID non numerico) -> reindirizza a NotFoundPage
          if (response.status === 404 || response.status === 400) {
            navigate("/404");
            return;
          }

          throw new Error(
            "Errore nel caricamento del prodotto. Riprova più tardi.",
          );
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProduct();
  }, [id, navigate]);

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm text-brand-muted hover:text-brand-dark mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Torna al catalogo</span>
      </Link>

      {isLoading && <Loader text="Caricamento dettagli prodotto..." />}

      {error !== "" && (
        <Alert type="danger">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </Alert>
      )}

      {/* Protezione obbligatoria perché lo stato iniziale è nullo */}
      {product !== null && (
        <article className="bg-brand-champagne border border-brand-muted/15 rounded-lg p-8 md:p-10">
          {/* Riga superiore: categoria, data e azioni CRUD (temporanee fino ad Auth0) */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              {product.category && (
                <span className="inline-block bg-brand-dark text-brand-light text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded">
                  {product.category.name}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs text-brand-muted">
                <Calendar className="w-3.5 h-3.5" />
                Inserito il{" "}
                {new Date(product.createdAt).toLocaleDateString("it-IT")}
              </span>
            </div>
            {isAuthenticated && (
              <div className="flex items-center gap-2.5">
                <>
                  <Link
                    to={`/products/${id}/edit`}
                    className="inline-flex items-center gap-1.5 bg-brand-dark hover:bg-brand-surface text-brand-light px-4 py-2 rounded-md text-xs font-medium tracking-wide transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Modifica</span>
                  </Link>
                  <DeleteProduct id={id} />
                </>
              </div>
            )}
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-1">
            {product.brand}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-4">
            {product.name}
          </h1>

          {/* Renderizziamo l'immagine solo se presente nel DB per non mostrare img rotte */}

          {product.image && (
            <div className="mb-8 rounded-lg overflow-hidden border border-brand-muted/15 bg-brand-light max-h-115">
              <img
                src={`${BACKEND_URL}${product.image}`}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <p className="text-2xl font-bold text-brand-dark mb-6">
            {/* qui ci va il prezzo in grande */}€{" "}
            {Number(product.price).toFixed(2)}
          </p>

          <p className="text-brand-muted leading-relaxed mb-8">
            {product.description || "Nessuna descrizione tecnica disponibile."}
          </p>

          <div className="pt-6 border-t border-brand-muted/15 flex items-center gap-2 text-sm text-brand-dark">
            <Package className="w-4 h-4 text-brand-accent" />
            <span>
              Disponibilità in magazzino: <strong>{product.stock}</strong> unità
            </span>
          </div>
        </article>
      )}
    </section>
  );
}
