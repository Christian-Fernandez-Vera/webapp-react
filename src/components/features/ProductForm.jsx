import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Plus, Save } from "lucide-react";
import { BACKEND_API } from "../../lib/vars";
import { toast } from "react-toastify";

const INITIAL_FIELDS = {
  name: "",
  brand: "",
  description: "",
  price: "",
  stock: 0,
  isActive: true,
  categoryId: 0,
  image: null,
};
// Copiamo quasi tutto da ProductCreatePage.jsx (form, const fields, const categories, const [fields, setFields])

export default function ProductForm({ updateId }) {
  const navigate = useNavigate();

  // Stato univoco sincronizzato con le colonne effettive del modello Prodotto
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [categories, setCategories] = useState([]);

  // Carica sempre le categorie e, se siamo in modalità di modifica, precompila il prodotto corrente
  useEffect(() => {
    async function fetchData() {
      try {
        const categoriesRes = await fetch(`${BACKEND_API}categories`);
        if (!categoriesRes.ok) {
          throw new Error("Impossibile caricare le categorie.");
        }
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData);

        if (updateId) {
          // Modalità di modifica: richiediamo i dati dell'orologio corrente a Express
          const productRes = await fetch(`${BACKEND_API}products/${updateId}`);

          if (productRes.status === 404 || productRes.status === 400) {
            navigate("/404");
            return;
          }

          if (!productRes.ok) {
            throw new Error("Impossibile caricare i dati del prodotto.");
          }

          const productData = await productRes.json();

          // Mappiamo solo i campi del modulo (escludendo id, createdAt, updatedAt)
          setFields({
            name: productData.name,
            brand: productData.brand,
            description: productData.description ?? "", // Aggiungiamo un ?? "" per evitare errori se fosse null in DB
            price: String(productData.price),
            stock: productData.stock,
            isActive: productData.isActive,
            categoryId: productData.category
              ? productData.category.id
              : (categoriesData[0]?.id ?? 0),
            // Si mette null di default perché altrimenti riceveremmo un errore da Prisma, dato che il campo image non è obbligatorio
            image: null,
          });
        } else {
          // Modalità di creazione: reimpostiamo i campi e preselezioniamo la prima categoria
          setFields({
            ...INITIAL_FIELDS,
            categoryId: categoriesData.length > 0 ? categoriesData[0].id : 0,
          });
        }
      } catch (err) {
        console.error(err);
        toast.error(err.message);
      }
    }
    fetchData();
  }, [updateId, navigate]);

  async function handleSubmit(e) {
    e.preventDefault(); // impedisce il refresh della pagina

    // URL dinamico e metodo HTTP a seconda che si riceva o meno updateId
    //se updateId esiste, fare la PATCH altrimenti la POST
    const endpointUrl = updateId
      ? `${BACKEND_API}products/${updateId}`
      : `${BACKEND_API}products`;
    // ternario: dichiara la costante method usando l'operatore ternario
    const method = updateId ? "PATCH" : "POST";

    // Se non ci sono categorie, inviamo null per rispettare il contratto Prisma
    const payload = {
      ...fields,
      categoryId: fields.categoryId === 0 ? null : fields.categoryId,
    };

    try {
      const response = await fetch(endpointUrl, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || "Errore durante il salvataggio del prodotto.",
        );
      }

      const data = await response.json();

      toast.success(
        updateId
          ? "Prodotto aggiornato con successo."
          : "Nuovo prodotto creato con successo",
      );

      // Reindirizzamento programmatico ai dettagli del prodotto creato o aggiornato
      navigate(`/products/${data.id}`);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    }
  }

  return (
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
            required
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
            required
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
            required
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

      {/* Immagine del prodotto (file di input semi-controllato: nessun valore attributo) */}
      <div>
        <label
          htmlFor="product-image"
          className="block text-sm font-medium text-brand-dark mb-1.5"
        >
          Immagine prodotto (opzionale)
        </label>
        <input
          id="product-image"
          type="file"
          accept="image/*"
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              image: e.target.files[0] ?? null,
            }))
          }
          className="w-full bg-white border border-brand-muted/30 rounded-md px-3 py-2 text-sm text-brand-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:tracking-wide file:bg-brand-dark file:text-brand-light hover:file:bg-brand-surface file:transition-colors file:cursor-pointer focus:outline-none focus:border-brand-accent"
        />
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

      {/* Pulsante dinamico a seconda della modalità */}
      <div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-3 rounded-md text-sm font-medium tracking-wide transition-colors cursor-pointer"
        >
          {/* Icona e label dinamiche a seconda se stiamo modificando o creando un prodotto */}
          {updateId ? (
            <>
              <Save className="w-4 h-4" />
              <span>Salva modifiche</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Crea prodotto</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
