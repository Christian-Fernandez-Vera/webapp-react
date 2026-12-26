import { useEffect, useState } from "react";
import { BACKEND_API, BACKEND_URL } from "../lib/vars";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import placeholder from "../assets/no-image.jpg";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(`${BACKEND_API}products`);

        if (!response.ok) {
          throw new Error(
            "Impossibile caricare il catalogo. Riprova più tardi.",
          );
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    // paginazione prodotti
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
          Quipurati Store
        </p>
        {/* Qui va il titolo del prodotto o categoria */}
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-4">
          Catalogo Orologi
        </h1>
        {/* qui ci va il filtro per tipo di orologi */}
        <p className="text-brand-muted max-w-2xl">
          Selezione di segnatempo e accessori attivi disponibili nel nostro
          catalogo.
          {/* Qui visualizzeremo l&apos;archivio dei prodotti recuperati dal back-end
        Express tramite l&apos;endpoint{" "} */}
          {/* <code className="text-brand-dark font-medium">/api/products</code>. */}
        </p>
      </div>

      {/* Feedback di caricamento e errore */}
      {isLoading && <Loader text="Caricamento catalogo Quipurati..." />}

      {error !== "" && (
        <Alert type="danger">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </Alert>
      )}

      {/* Lista di prodotti */}
      {!isLoading && error === "" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <article
              key={product.id}
              className="bg-brand-champagne border border-brand-muted/15 rounded-lg flex flex-col justify-between p-6 hover:border-brand-accent/50 transition-colors"
            >
              <div>
                {/* Immagine prodotto da backend oppure placeholder statico importato con Vite */}
                <div className="aspect-4/3 w-full bg-brand-light overflow-hidden border-b border-brand-muted/10">
                  <img
                    src={
                      product.image
                        ? `${BACKEND_URL}${product.image}`
                        : placeholder
                    }
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 pb-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent mb-1">
                    {product.brand}
                  </p>
                  <h2 className="font-serif text-xl font-bold text-brand-dark mb-3">
                    {product.name}
                  </h2>
                  <p className="text-lg font-semibold text-brand-dark mb-1">
                    {/* productController.index devuelve: id, nome, marca, prezzo, stock, isActive. dove prezzo viene come stringa decimale desde MySQL/Prisma ("149.90"), come lo formateamos con Number(product.price).toFixed(2). */}
                    € {Number(product.price).toFixed(2)}
                  </p>
                  <p className="text-xs text-brand-muted">
                    Disponibilità: {product.stock} pezzi
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-muted/15">
                <Link
                  to={`/products/${product.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark hover:text-brand-accent transition-colors"
                >
                  <span>Scopri dettagli</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
