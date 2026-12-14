export type Product = {
  slug: string;
  name: string;
  sub: string;
  price: number;
  img: string;
  /** Serving photo used in the "More..." row. */
  scoop: string;
  lead: string;
  takeIt: string;
};

export const products: Product[] = [
  { slug: "daily-greens", name: "Daily Greens", sub: "Greens powder", price: 18, img: "/images/product-01.png", scoop: "/images/scoop-01.png", lead: "Spirulina, moringa and nettle leaf in one daily scoop.", takeIt: "Morning" },
  { slug: "root-balance", name: "Root Balance", sub: "Root blend", price: 34, img: "/images/product-02.png", scoop: "/images/scoop-02.png", lead: "A warming blend of turmeric, ginger and black pepper.", takeIt: "With food" },
  { slug: "clear-focus", name: "Clear Focus", sub: "Capsules", price: 28, img: "/images/product-03.png", scoop: "/images/scoop-03.png", lead: "Daytime capsules built around green tea and lemon balm.", takeIt: "Midday" },
  { slug: "night-calm", name: "Night Calm", sub: "Evening blend", price: 26, img: "/images/product-04.png", scoop: "/images/scoop-04.png", lead: "A quiet evening blend with chamomile and ashwagandha.", takeIt: "Evening" },
  { slug: "core-multi", name: "Core Multi", sub: "Tablets", price: 32, img: "/images/product-05.png", scoop: "/images/scoop-01.png", lead: "A plant-sourced multivitamin for everyday nutrition.", takeIt: "Morning" },
  { slug: "field-tonic", name: "Field Tonic", sub: "Liquid tonic", price: 38, img: "/images/product-06.png", scoop: "/images/scoop-02.png", lead: "A concentrated herbal tonic you add to water.", takeIt: "Any time" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Pack options: 3 jars save 15%, 6 jars save 20%. */
export const packs = (price: number) => [
  { label: "1 jar", price },
  { label: "3 jars", price: Math.round(price * 3 * 0.85 * 100) / 100 },
  { label: "6 jars", price: Math.round(price * 6 * 0.8 * 100) / 100 },
];

export const money = (n: number) => "$" + n.toFixed(2);
