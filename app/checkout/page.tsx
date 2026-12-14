import type { Metadata } from "next";
import { MsgForm } from "@/components/Forms";
import { CartRows, CartTotal } from "@/components/CartRows";

export const metadata: Metadata = { title: "Checkout" };

export default function Checkout() {
  return (
    <main>
      <section className="sec">
        <h1 className="big center">
          Chec<i>k</i>out
        </h1>
        <div className="ck">
          <MsgForm msg="Demo only: no order was placed. Connect a payment provider to take real orders." submit="Place Order">
            <label htmlFor="k-first">
              First Name *<input id="k-first" required />
            </label>
            <label htmlFor="k-last">
              Last Name *<input id="k-last" required />
            </label>
            <label className="full" htmlFor="k-email">
              Email *<input id="k-email" type="email" required />
            </label>
            <label className="full" htmlFor="k-addr">
              Address *<input id="k-addr" required />
            </label>
            <label htmlFor="k-city">
              City *<input id="k-city" required />
            </label>
            <label htmlFor="k-zip">
              Postcode *<input id="k-zip" required />
            </label>
          </MsgForm>
          <aside className="ck-sum">
            <h3>Order summary</h3>
            <div id="ck-items" className="c-items">
              <CartRows editable={false} />
            </div>
            <div className="c-sum">
              <span>Subtotal</span>
              <CartTotal />
            </div>
            <p className="ck-note">Payment is not connected yet. Add Stripe, PayPal or your store platform before launch.</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
