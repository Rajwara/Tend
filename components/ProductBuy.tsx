"use client";

import { useState } from "react";
import { money, packs, type Product } from "@/lib/products";
import { useCart } from "./CartProvider";
import { BtnLabel } from "./BtnLabel";

/** Price, pack picker and Add To Cart on a product page. */
export function ProductBuy({ product }: { product: Product }) {
  const options = packs(product.price);
  const [sel, setSel] = useState(0);
  const { add } = useCart();
  const pack = options[sel];
  return (
    <>
      <div className="pd-price">{money(pack.price)}</div>
      <div className="packs">
        {options.map((o, i) => (
          <button key={o.label} type="button" className={i === sel ? "on" : undefined} onClick={() => setSel(i)}>
            {o.label}
          </button>
        ))}
      </div>
      <div>
        <button
          className="btn"
          type="button"
          onClick={() => add({ id: product.slug, name: product.name, img: product.img, price: pack.price, pack: pack.label })}
        >
          <BtnLabel>Add To Cart</BtnLabel>
        </button>
      </div>
    </>
  );
}
