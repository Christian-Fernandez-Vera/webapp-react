import { useState } from "react";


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




}
