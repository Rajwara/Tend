import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { BlogSection, Newsletter, Who } from "@/components/Sections";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  // Featured strip starts at the fourth post and loops twice so the track can scroll seamlessly.
  const order = [...posts.slice(3), ...posts.slice(0, 3)];
  const featured = [...order, ...order];
  return (
    <main>
      <section className="scene ihero blog-hero">
        <img src="/images/blog-hero.png" alt="" className="scene-bg" />
        <h1 className="big">Our Blog</h1>
        <p className="lead">Practical reading on nutrition, routine and what to look for in a supplement.</p>
        <div className="feat-wrap" style={{ marginTop: "auto", paddingTop: 40 }}>
          <div className="feat-track">
            {featured.map((p, i) => (
              <Link className="feat" href={`/blog/${p.slug}`} key={i} aria-hidden={i >= order.length ? true : undefined} tabIndex={i >= order.length ? -1 : undefined}>
                <img src={p.image} alt="" />
                <div>
                  <h3>{p.title}</h3>
                  <Who author={p.author} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <BlogSection all />
      <Newsletter />
    </main>
  );
}
