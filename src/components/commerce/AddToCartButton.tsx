"use client";

import { useState } from "react";
import { useCartStore } from "@/stores/cart-store";
import { Button } from "@/components/ui/Button";

export function AddToCartButton({ slug, stock }: { slug: string; stock: number }) {
  const addItem = useCartStore((s) => s.addItem);
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    addItem(slug);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <Button variant="primary" disabled={stock === 0} onClick={handleClick} fullWidth>
      {stock === 0 ? "Agotado" : justAdded ? "Añadido ✓" : "Añadir al carrito"}
    </Button>
  );
}
