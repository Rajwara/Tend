"use client";

import { useState } from "react";

const quotes = [
  "“Add a real customer quote here. Two short sentences work best.”",
  "“Second customer quote. Ask what changed in their routine and use their own words.”",
  "“Third customer quote. Pick someone who has used the product for a few months.”",
  "“Fourth customer quote. Get written permission before you publish it.”",
];

export function Quotes() {
  const [idx, setIdx] = useState(0);
  const show = (i: number) => setIdx((i + quotes.length) % quotes.length);
  return (
    <section className="quote">
      <img src="/images/quote-1.png" alt="" className="q-img a" loading="lazy" />
      <img src="/images/quote-2.png" alt="" className="q-img b" loading="lazy" />
      <div className="circles">
        <div className="q-body">
          {quotes.map((q, n) => (
            <div className="q-slide" key={n} hidden={n !== idx}>
              <p>{q}</p>
              <b>Customer name</b>
              <span>City or occupation</span>
            </div>
          ))}
          <div className="q-nav">
            <button className="arr q-prev" type="button" aria-label="Previous quote" onClick={() => show(idx - 1)}>
              ‹
            </button>
            <div className="dots">
              {quotes.map((_, n) => (
                <button key={n} type="button" aria-label={`Show quote ${n + 1}`} className={n === idx ? "on" : undefined} onClick={() => show(n)} />
              ))}
            </div>
            <button className="arr q-next" type="button" aria-label="Next quote" onClick={() => show(idx + 1)}>
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
