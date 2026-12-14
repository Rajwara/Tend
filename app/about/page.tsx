import type { Metadata } from "next";
import Link from "next/link";
import { BtnLabel } from "@/components/BtnLabel";
import { RollNumber } from "@/components/RollNumber";
import { MoreScoops, Newsletter, Partners } from "@/components/Sections";

export const metadata: Metadata = { title: "About" };

const stats = [
  { v: "6", label: "Products" },
  { v: "6", label: "Core ingredients" },
  { v: "30", label: "Servings per jar" },
  { v: "1", label: "Scoop a day" },
];

const ingredients = [
  { name: "Moringa", part: "Leaf" },
  { name: "Turmeric", part: "Root" },
  { name: "Ginger", part: "Root" },
  { name: "Spirulina", part: "Algae" },
  { name: "Nettle leaf", part: "Leaf" },
  { name: "Ashwagandha", part: "Root" },
];

export default function About() {
  return (
    <main>
      <section className="scene ihero about-hero">
        <img src="/images/about-hero.png" alt="" className="scene-bg" />
        <h1 className="big">
          A<i>b</i>out Us
        </h1>
        <p className="lead">We make plant-based supplements with clear labels and simple routines.</p>
        <div>
          <Link className="btn" href="/contact">
            <BtnLabel>Contact Us</BtnLabel>
          </Link>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <RollNumber value={s.v} />
              <small>{s.label}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="ingr">
        <img src="/images/hill-bg.png" alt="" className="hill" loading="lazy" />
        <h2 className="big center">
          Ing<i>r</i>edient
        </h2>
        <p>Six plants we build our formulas around, each listed on the label with its amount.</p>
        <div className="itrack">
          {ingredients.map((g, i) => (
            <article className="icard" key={g.name}>
              <img src={`/images/ingredient-0${i + 1}.png`} alt={g.name} loading="lazy" />
              <h3>{g.name}</h3>
              <small>{g.part}</small>
            </article>
          ))}
        </div>
      </section>

      <MoreScoops />
      <Partners />
      <Newsletter />
    </main>
  );
}
