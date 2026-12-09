import ProductForm from "../components/features/ProductForm";

export default function NewProductPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
        Gestione Catalogo
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-8">
        Nuovo Prodotto
      </h1>

      <ProductForm />
    </section>
  );
}
