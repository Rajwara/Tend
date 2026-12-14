"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { CartRows, CartTotal } from "./CartRows";
import { BtnLabel } from "./BtnLabel";

export function CartDrawer() {
  const { open, setOpen } = useCart();
  return (
    <div
      className="drawer"
      id="drawer"
      hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="drawer-in" role="dialog" aria-label="Your cart">
        <div className="drawer-h">
          <h4>Your Cart</h4>
          <button type="button" aria-label="Close cart" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>
        <div className="c-items" id="c-items">
          <CartRows editable />
        </div>
        <div className="c-sum">
          <span>Subtotal</span>
          <CartTotal />
        </div>
        <Link className="btn" href="/checkout" onClick={() => setOpen(false)}>
          <BtnLabel>Continue to Checkout</BtnLabel>
        </Link>
      </div>
    </div>
  );
}
