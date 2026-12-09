import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import ProductForm from "../components/features/ProductForm";

export default function UpdateProductPage() {
  const { id } = useParams();

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <Link
        to={`/products/${id}`}
        className="inline-flex items-center gap-2 text-sm text-brand-muted hover:text-brand-dark mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Torna al dettaglio prodotto</span>
      </Link>

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
        Gestione Catalogo
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-8">
        Modifica prodotto #{id}
      </h1>

      <ProductForm updateId={id} />
    </section>
  );
}
