import { useState } from "react";
import { useNavigate, useParams } from "react-router";



export default function SingleProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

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
      }
    }
  }

  return () => {
    second
  }
}, [third])








}