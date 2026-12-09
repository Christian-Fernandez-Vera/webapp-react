import { useState, useEffect } from "react";
import { BACKEND_API } from "../lib/vars";
import { Plus } from "lucide-react";

export default function NewProductPage() {
  // Stato univoco sincronizzato con le colonne effettive del modello Prodotto
  const [fields, setFields] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    stock: 0,
    isActive: true,
    categoryId: 0,
  });

  const [categories, setCategories] = useState([]);
  // Carica le categorie da Express durante la creazione della pagina
  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch(`${BACKEND_API}categories`);
      const data = await response.json();

      setCategories(data);

      // Seleziona automaticamente l'ID della prima categoria esistente
      if (data.length > 0) {
        setFields((actual) => ({ ...actual, categoryId: data[0].id }));
      }
    }
    fetchCategories();
  }, []);

  // Per ora, nessun POST: abbiamo bloccato l'aggiornamento e verificato il payload nella console
  function handleSubmit(e) {
    e.preventDefault(); // impedisce il refresh della pagina
    console.log("Payload pronto per POST /api/products:", fields);
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
        Gestione Catalogo
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-8">
        Nuovo Prodotto
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-brand-champagne border border-brand-muted/15 rounded-lg p-8 space-y-6"
      >
        {/* Nome e marchio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-brand-dark mb-1.5"
            >
              Nome prodotto
            </label>
            <input
              id="name"
              type="text"
              value={fields.name}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, name: e.target.value }))
              }
              placeholder="Es. Chronomaster Automatico"
              className="w-full bg-white border border-brand-muted/30 rounded-md px-3.5 py-2.5 text-sm text-brand-dark focus:outline-none focus:border-brand-accent"
            />
          </div>

          <div>
            <label
              htmlFor="brand"
              className="block text-sm font-medium text-brand-dark mb-1.5"
            >
              Brand
            </label>
            <input
              id="brand"
              type="text"
              value={fields.brand}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, brand: e.target.value }))
              }
              placeholder="Es. Pagani Design"
              className="w-full bg-white border border-brand-muted/30 rounded-md px-3.5 py-2.5 text-sm text-brand-dark focus:outline-none focus:border-brand-accent"
            />
          </div>
        </div>

        {/* Descrizione */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-brand-dark mb-1.5"
          >
            Descrizione
          </label>
          <textarea
            id="description"
            rows={5}
            value={fields.description}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                description: e.target.value,
              }))
            }
            placeholder="Specifiche tecniche, cassa, movimento..."
            className="w-full bg-white border border-brand-muted/30 rounded-md px-3.5 py-2.5 text-sm text-brand-dark focus:outline-none focus:border-brand-accent"
          />
        </div>

        {/* Prezzo, disponibilità e categoria */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label
              htmlFor="price"
              className="block text-sm font-medium text-brand-dark mb-1.5"
            >
              Prezzo (€)
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              value={fields.price}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, price: e.target.value }))
              }
              className="w-full bg-white border border-brand-muted/30 rounded-md px-3.5 py-2.5 text-sm text-brand-dark focus:outline-none focus:border-brand-accent"
            />
          </div>

          <div>
            <label
              htmlFor="stock"
              className="block text-sm font-medium text-brand-dark mb-1.5"
            >
              Stock
            </label>
            <input
              id="stock"
              type="number"
              min="0"
              value={fields.stock}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  stock: Number(e.target.value),
                }))
              }
              className="w-full bg-white border border-brand-muted/30 rounded-md px-3.5 py-2.5 text-sm text-brand-dark focus:outline-none focus:border-brand-accent"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-brand-dark mb-1.5"
            >
              Categoria
            </label>
            <select
              id="category"
              value={fields.categoryId}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  categoryId: Number(e.target.value),
                }))
              }
              className="w-full bg-white border border-brand-muted/30 rounded-md px-3.5 py-2.5 text-sm text-brand-dark focus:outline-none focus:border-brand-accent"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Visibilità (casella di controllo booleana: selezionata + e.target.checked) */}
        <div className="flex items-center gap-2.5">
          <input
            id="isActive"
            type="checkbox"
            checked={fields.isActive}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                isActive: e.target.checked,
              }))
            }
            className="w-4 h-4 accent-brand-accent rounded cursor-pointer"
          />
          <label
            htmlFor="isActive"
            className="text-sm text-brand-dark cursor-pointer select-none"
          >
            Rendi questo prodotto visibile nel catalogo pubblico
          </label>
        </div>

        {/* Pulsante Invia */}
        <div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-3 rounded-md text-sm font-medium tracking-wide transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Crea prodotto</span>
          </button>
        </div>
      </form>
    </section>
  );
}
