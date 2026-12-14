import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { ProductBuy } from "@/components/ProductBuy";
import { Benefit, MoreScoops, Newsletter, Partners, TravelJar } from "@/components/Sections";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.lead } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return (
    <>
      <TravelJar src={product.img} />
      <main>
        <section className="scene ihero pd-hero">
          <img src="/images/product-hero-bg.png" alt="" className="scene-bg" />
          <h1 className="big">{product.name}</h1>
          <p className="lead">{product.lead}</p>
          <ProductBuy product={product} />
          <div className="jar-slot" data-jar-stop>
            <img src={product.img} alt={product.name} />
          </div>
        </section>

        <Benefit product={product} />

        <section className="sec">
          <div className="pd-info">
            <details open>
              <summary>What is in it</summary>
              <p>{product.lead} Replace this with your full ingredient list and the amount per serving.</p>
            </details>
            <details>
              <summary>How to use it</summary>
              <p>Take one serving a day, {product.takeIt.toLowerCase()}. Replace this with the directions on your label.</p>
            </details>
            <details>
              <summary>Shipping and returns</summary>
              <p>Add your delivery times, shipping costs and return policy here.</p>
            </details>
          </div>
        </section>

        <MoreScoops exclude={product.slug} />
        <Partners />
        <Newsletter />
      </main>
    </>
  );
}
