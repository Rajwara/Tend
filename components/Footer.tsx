"use client";

import Link from "next/link";
import { SubscribeForm } from "./Forms";
import { BtnLabel } from "./BtnLabel";

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-card">
          <h4>Subscribe for our newsletter</h4>
          <SubscribeForm msg="Thanks. You are on the list." inputId="foot-email" />
          <img src="/images/product-01.png" alt="" loading="lazy" />
        </div>
        <div className="foot-cols">
          <div>
            <h5>Main Pages</h5>
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h5>Store</h5>
            <Link href="/shop">Shop</Link>
            <Link href="/products/daily-greens">Product detail</Link>
            <Link href="/checkout">Checkout</Link>
          </div>
          <div>
            <h5>Read</h5>
            <Link href="/blog">Blog</Link>
            <Link href="/blog/how-to-read-a-supplement-label">Single post</Link>
            <Link href="/404" prefetch={false}>404</Link>
          </div>
        </div>
      </div>
      <div className="foot-bot">
        <p>© 2026 Your Brand. Placeholder copy: add your product&apos;s required health and regulatory statements before launch.</p>
        <div className="soc">
          <a href="#" aria-label="Facebook">Fb</a>
          <a href="#" aria-label="X">X</a>
          <a href="#" aria-label="Instagram">Ig</a>
          <a href="#" aria-label="TikTok">Tt</a>
        </div>
        <button
          className="btn to-top"
          type="button"
          onClick={() => {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          }}
        >
          <BtnLabel>Back To Top</BtnLabel>
        </button>
      </div>
    </footer>
  );
}
