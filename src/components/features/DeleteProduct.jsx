import { useNavigate } from "react-router";
import { BACKEND_API } from "../../lib/vars";
import { toast } from "react-toastify";
import { Trash2 } from "lucide-react";

export default function DeleteProduct({ id }) {
  const navigate = useNavigate();

  async function handleDelete(e) {
    e.preventDefault();

    // Conferma nativa prima di un'operazione distruttiva sul database
    const isAccepted = confirm(
      "Sei sicuro di voler eliminare definitivamente questo prodotto?",
    );

    // Clausola di guardia: se l'utente annulla, usciamo senza inviare la richiesta
    if (!isAccepted) return;

    try {
      const response = await fetch(`${BACKEND_API}products/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        if (response.status === 404) {
          toast.error("Prodotto non trovato.");
          return;
        }
        throw new Error("Impossibile eliminale il prodotto. Riprova.");
      }

      // 204 Nessun contenuto ha un corpo JSON: notifichiamo e restituiamo al catalogo
      toast.success("Prodotto eliminato con successo.");
      navigate("/products");
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    }
  }
  // TODO: Aggiungere uno stato di caricamento per disabilitare il pulsante durante l'invio della richiesta
  return (
    <form onSubmit={handleDelete}>
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-xs font-medium tracking-wide transition-colors cursor-pointer"
      >
        {/* icona trash*/}
        <Trash2 className="w-3.5 h-3.5" />
        <span>Elimina</span>
      </button>
    </form>
  );
}
