import { useEffect, useState } from "react";
import { loadCatalog } from "./loadCatalog";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        setError("");
        const items = await loadCatalog(100);
        if (active) {
          setProducts(items);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load shows");
        }
      }
    }

    init();

    return () => {
      active = false;
    };
  }, []);

  return { products, setProducts, error, setError };
}