"use client";

import Link from "next/link";
import { money } from "@/lib/products";
import { useCart } from "./CartProvider";

export function CartRows({ editable }: { editable: boolean }) {
  const { items, changeQty, remove } = useCart();
  if (!items.length)
    return editable ? (
      <p className="c-empty">Your cart is empty.</p>
    ) : (
      <p className="c-empty">
        Your cart is empty.{" "}
        <Link href="/shop">
          <u>Go to the shop</u>
        </Link>
      </p>
    );
  return (
    <>
      {items.map((it, i) => (
        <div className="c-item" key={it.id + it.pack}>
          <img src={it.img} alt="" />
          <div>
            <b>{it.name}</b>
            <small>{it.pack}</small>
            {editable ? (
              <div className="qty">
                <button type="button" aria-label="Remove one" onClick={() => changeQty(i, -1)}>
                  −
                </button>
                <span>{it.qty}</span>
                <button type="button" aria-label="Add one" onClick={() => changeQty(i, 1)}>
                  +
                </button>
              </div>
            ) : (
              <small> × {it.qty}</small>
            )}
          </div>
          <div>
            {money(it.price * it.qty)}
            {editable && (
              <>
                <br />
                <button type="button" className="c-rm" onClick={() => remove(i)}>
                  Remove
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

export function CartTotal() {
  const { total } = useCart();
  return <b className="c-total">{money(total)}</b>;
}
