import Link from "next/link";
import { products, type Product } from "@/lib/products";
import { posts, type Author, type Post } from "@/lib/posts";
import { AddToCart } from "./AddToCart";
import { BtnLabel } from "./BtnLabel";
import { SubscribeForm } from "./Forms";

export function Who({ author }: { author: Author }) {
  return (
    <div className="bwho">
      <img src={author.avatar} alt="" loading="lazy" />
      <div>
        <b>{author.name}</b>
        <small>{author.role}</small>
      </div>
    </div>
  );
}

export function ProductCard({ product, jarSlot = false }: { product: Product; jarSlot?: boolean }) {
  const img = <img src={product.img} alt={product.name} loading="lazy" />;
  return (
    <Link className="pcard rv" href={`/products/${product.slug}`}>
      <h3>{product.name}</h3>
      <span className="sub">{product.sub}</span>
      <span className="price">Buy ${product.price}</span>
      {jarSlot ? (
        <div className="jar-slot" data-jar-stop>
          {img}
        </div>
      ) : (
        img
      )}
    </Link>
  );
}

const tags = [
  {
    cls: "a",
    small: "Add your real test result",
    b: "Lab tested",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
      </>
    ),
  },
  { cls: "b", small: "Every amount on the label", b: "Open formula", icon: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" /> },
  { cls: "c", small: "Whole-plant sources", b: "Plant based", icon: <path d="M12 21v-9M12 12C12 8 9 6 4 6c0 4 3 6 8 6zM12 15c0-4 3-6 8-6 0 4-3 6-8 6z" /> },
  { cls: "d", small: "One scoop, once a day", b: "Easy routine", icon: <path d="M3 8h11a3 3 0 1 0-3-3M3 13h16a3 3 0 1 1-3 3M3 18h8" /> },
];

export function Benefit({ product }: { product: Product }) {
  return (
    <section className="benefit">
      <h2 className="big center">
        Bene<i>f</i>it.
      </h2>
      <div className="stage">
        <img src="/images/benefit-leaves.png" alt="" className="leaves" loading="lazy" />
        <div className="ring">
          <svg viewBox="0 0 480 480" fill="none" strokeWidth="12" strokeLinecap="round">
            <circle cx="240" cy="240" r="212" stroke="#183506" strokeDasharray="330 1000" />
            <circle cx="240" cy="240" r="212" stroke="#7d9568" strokeDasharray="420 1000" strokeDashoffset="-350" />
            <circle cx="240" cy="240" r="212" stroke="#c2d0b3" strokeDasharray="260 1000" strokeDashoffset="-790" />
          </svg>
        </div>
        <div className="jar-slot" data-jar-stop>
          <img src={product.img} alt={`${product.name} jar`} loading="lazy" />
        </div>
        <img src="/images/benefit-hand.png" alt="" className="hand" loading="lazy" />
        {tags.map((t) => (
          <div className={`tag ${t.cls} rv`} key={t.cls}>
            <em>
              <svg viewBox="0 0 24 24" fill="none" stroke="#183506" strokeWidth="1.4">
                {t.icon}
              </svg>
            </em>
            <div>
              <small>{t.small}</small>
              <b>{t.b}</b>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** "More..." row: four products, skipping the one being viewed. */
export function MoreScoops({ exclude }: { exclude?: string }) {
  const list = products.filter((p) => p.slug !== exclude).slice(0, 4);
  return (
    <section className="more">
      <h2 className="big center">
        Mo<i>r</i>e...
      </h2>
      <div className="scoops">
        {list.map((p, i) => (
          <article className="scoop" key={p.slug}>
            <img src={`/images/scoop-0${i + 1}.png`} alt={`${p.name} serving`} loading="lazy" />
            <h3>{p.name}</h3>
            <span className="sub">{p.sub}</span>
            <div className="spec">
              <span>Serving</span>1 scoop
            </div>
            <div className="spec">
              <span>Take it</span>
              {p.takeIt}
            </div>
            <div className="spec">
              <span>Supply</span>30 days
            </div>
            <div className="row">
              <AddToCart product={p} />
              <Link className="btn grey" href={`/products/${p.slug}`}>
                <BtnLabel>Explore</BtnLabel>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const logoFiles = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5];

export function Partners() {
  return (
    <section className="partners" aria-label="Partners">
      <div className="partners-pin">
        <div className="giant" aria-hidden="true">
          <span>Your Brand</span>
          <span>Your Brand</span>
          <span>Your Brand</span>
          <span>Your Brand</span>
        </div>
        <img src="/images/partner-bg.png" alt="" className="partners-bg" loading="lazy" />
        <div className="logos">
          {logoFiles.map((n, i) => (
            <div key={i}>
              <img src={`/images/logo-0${n}.png`} alt="Partner logo placeholder" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link className="bcard rv" href={`/blog/${post.slug}`}>
      <div className="bmeta">
        <Who author={post.author} />
        <span>{post.date}</span>
      </div>
      <div className="bthumb">
        <img src={post.image} alt="" loading="lazy" />
      </div>
      <h3>{post.title}</h3>
    </Link>
  );
}

/** Blog grid section. Shows the first three posts plus a "View More" button unless `all` is set. */
export function BlogSection({ all = false }: { all?: boolean }) {
  const list = all ? posts : posts.slice(0, 3);
  return (
    <section className="sec blog-sec">
      <h2 className="big center">
        B<i>l</i>og.
      </h2>
      <div className="bgrid wrap" style={{ maxWidth: 1400, padding: 0 }}>
        {list.map((p) => (
          <BlogCard post={p} key={p.slug} />
        ))}
      </div>
      {!all && (
        <div className="more-link">
          <Link className="btn" href="/blog">
            <BtnLabel>View More</BtnLabel>
          </Link>
        </div>
      )}
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="news">
      <img src="/images/newsletter-bg.png" alt="" className="scene-bg" loading="lazy" />
      <div className="news-in">
        <h2>
          Join the list.
          <br />
          Get 10% off your first order
        </h2>
        <SubscribeForm msg="Thanks. Your code is on its way." inputId="news-email" />
      </div>
    </section>
  );
}

/** The jar image that travels between [data-jar-stop] slots on wide screens. */
export function TravelJar({ src }: { src: string }) {
  return <img id="jar" src={src} alt="" />;
}
