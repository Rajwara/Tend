"use client";

import type { Product } from "@/lib/products";
import { useCart } from "./CartProvider";
import { BtnLabel } from "./BtnLabel";

export function AddToCart({ product, label = "Buy Now" }: { product: Product; label?: string }) {
  const { add } = useCart();
  return (
    <button
      className="btn"
      type="button"
      onClick={() => add({ id: product.slug, name: product.name, img: product.img, price: product.price, pack: "1 jar" })}
    >
      <BtnLabel>{label}</BtnLabel>
    </button>
  );
}
