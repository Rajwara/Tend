import type { NextConfig } from "next";
import { products } from "./lib/products";
import { posts } from "./lib/posts";

const page = (from: string, to: string) => ({ source: `/${from}.html`, destination: to, permanent: true });

// Old static-site URLs (*.html) redirect permanently to the new routes, so existing links keep working.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      page("index", "/"),
      page("about", "/about"),
      page("shop", "/shop"),
      page("blog", "/blog"),
      page("contact", "/contact"),
      page("checkout", "/checkout"),
      ...products.map((p) => page(`product-${p.slug}`, `/products/${p.slug}`)),
      ...posts.map((p) => page(`post-${p.slug}`, `/blog/${p.slug}`)),
    ];
  },
};

export default nextConfig;
