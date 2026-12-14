import type { Metadata } from "next";
import { products } from "@/lib/products";
import { MoreScoops, Newsletter, ProductCard } from "@/components/Sections";

export const metadata: Metadata = { title: "Shop" };

export default function Shop() {
  return (
    <main>
      <section className="scene ihero shop-hero">
        <img src="/images/shop-mound.png" alt="" className="shop-mound" />
        <h1 className="big">
          Quality Pr<i>o</i>ducts
        </h1>
        <p className="lead">Plant-based supplements for your daily routine, with every ingredient on the label.</p>
        <div className="offers">
          <div>
            <b>Get 20% off your first month</b>
            <small>Save on any product when you join the mailing list.</small>
          </div>
          <div>
            <b>Get 15% off a 3-pack</b>
            <small>Stock up for three months and pay less per jar.</small>
          </div>
        </div>
        <img src="/images/product-01.png" alt="Daily Greens jar" className="shop-jar" />
      </section>

      <section className="products shop-grid">
        <img src="/images/hill-bg.png" alt="" className="hill" loading="lazy" />
        <h2 className="big center">
          Pro<i>d</i>uct.
        </h2>
        <div className="wrap">
          <div className="bar">
            <span>All products</span>
            <span>{products.length} products</span>
          </div>
          <div className="pgrid">
            {products.map((p) => (
              <ProductCard product={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>

      <MoreScoops />
      <Newsletter />
    </main>
  );
}
