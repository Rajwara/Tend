import Link from "next/link";
import { getProduct, products } from "@/lib/products";
import { BtnLabel } from "@/components/BtnLabel";
import { Statement } from "@/components/Statement";
import { Quotes } from "@/components/Quotes";
import { Benefit, BlogSection, MoreScoops, Newsletter, Partners, ProductCard, TravelJar } from "@/components/Sections";

const ingredients = ["Moringa", "Turmeric", "Ginger", "Spirulina", "Nettle leaf", "Ashwagandha"];

export default function Home() {
  const greens = getProduct("daily-greens")!;
  const featured = ["root-balance", "daily-greens", "clear-focus"].map((s) => products.find((p) => p.slug === s)!);
  return (
    <>
      <TravelJar src={greens.img} />
      <main>
        <section className="scene hero">
          <img src="/images/hero-scene.png" alt="" className="scene-bg" />
          <div className="hero-title">
            <small>Daily Greens</small>
            <h1 className="big">
              Your<i>B</i>rand.
            </h1>
          </div>
          <div className="jar-slot" data-jar-stop>
            <img src={greens.img} alt="Daily Greens jar" />
          </div>
          <div className="hero-offer">
            <Link className="offer-card" href="/shop">
              <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
                <path fill="#fff" d="M16 2c6 5 8 10 8 15s-3 10-8 13c-5-3-8-8-8-13S10 7 16 2z" />
                <path stroke="#555" strokeWidth="1.6" fill="none" d="M16 8v20M16 15l-4-4M16 15l4-4M16 21l-5-4M16 21l5-4" />
              </svg>
              <strong>Get 20% off your first month</strong>
              <span>Join now</span>
              <em>→</em>
            </Link>
            <img src="/images/hero-lifestyle.png" alt="Person relaxing outdoors" />
          </div>
          <div className="hero-note">
            <b>Plant nutrition</b>
            <p>A daily supplement made with whole-plant ingredients you can recognise on the label.</p>
          </div>
        </section>

        <section className="frost">
          <Statement />
          <div className="ing-list">
            <div className="ing-track">
              {[0, 1].map((rep) =>
                ingredients.map((name, i) => (
                  <div className="ing-row" key={`${rep}-${name}`}>
                    <span>{name}</span>
                    <img src={`/images/ingredient-0${i + 1}.png`} alt="" aria-hidden={rep ? true : undefined} loading="lazy" />
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="explore">
            <Link className="btn" href="/about">
              <BtnLabel>Explore</BtnLabel>
            </Link>
          </div>
        </section>

        <section className="products">
          <img src="/images/hill-bg.png" alt="" className="hill" loading="lazy" />
          <h2 className="big center">
            Pro<i>d</i>uct.
          </h2>
          <div className="wrap">
            <div className="bar">
              <span>Featured products</span>
              <Link href="/shop">
                <em>↗</em>View all products
              </Link>
            </div>
            <div className="pgrid">
              {featured.map((p) => (
                <ProductCard product={p} key={p.slug} jarSlot={p.slug === "daily-greens"} />
              ))}
            </div>
          </div>
        </section>

        <Benefit product={greens} />

        <section className="scene feature">
          <img src="/images/foliage-corner-a.png" alt="" className="corner tl" loading="lazy" />
          <img src="/images/foliage-corner-b.png" alt="" className="corner br" loading="lazy" />
          <div className="feature-in">
            <h2 className="big">
              Your<i>B</i>rand.
            </h2>
            <p>Simple daily nutrition, made from plants</p>
            <div className="fgrid">
              <div className="fcol">
                <div className="fbox rv">
                  Made for a routine you can keep
                  <br />
                  <Link className="btn" href="/contact">
                    <BtnLabel>Contact Us</BtnLabel>
                  </Link>
                  <img src="/images/product-01.png" alt="" className="fjar" loading="lazy" />
                </div>
                <div className="fbox r rv">
                  Good food first, supplements second
                  <img src="/images/feature-bag.png" alt="" className="fbag" loading="lazy" />
                </div>
              </div>
              <div className="fphoto rv">
                <img src="/images/feature-portrait.png" alt="Portrait of a customer at home" loading="lazy" />
                <p>Make room for rest, food and movement.</p>
              </div>
            </div>
          </div>
        </section>

        <Quotes />
        <MoreScoops />
        <Partners />
        <BlogSection />
        <Newsletter />
      </main>
    </>
  );
}
