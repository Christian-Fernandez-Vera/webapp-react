import { useState } from "react";
import { BACKEND_API } from "../lib/vars";
import { useEffect } from "react";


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
        setFields((actual) => ({...actual, categoryId: data[0].id }));
      }
    }
    fetchCategories();
  }, []);

  // Per ora, nessun POST: abbiamo bloccato l'aggiornamento e verificato il payload nella console
  function handleSubmit(e) {
    e.preventDefault(); // impedisce il refresh della pagina
    console.log("Payload pronto per POST /api/products:", fields);
  }

  


}
