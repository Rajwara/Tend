# Your Brand — Next.js site

The original static "Your Brand" site rebuilt as a Next.js (App Router) app. It looks the same as before and is ready to deploy on Vercel.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Next.js automatically. Keep the default settings (build `next build`, no output directory) and click **Deploy**.

You don't need any environment variables. Every page is pre-rendered as static HTML at build time.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod`.

## Routes

| Old file                    | New route              |
| --------------------------- | ---------------------- |
| `index.html`                | `/`                    |
| `about.html`                | `/about`               |
| `shop.html`                 | `/shop`                |
| `product-<slug>.html`       | `/products/<slug>`     |
| `blog.html`                 | `/blog`                |
| `post-<slug>.html`          | `/blog/<slug>`         |
| `contact.html`              | `/contact`             |
| `checkout.html`             | `/checkout`            |
| `404.html`                  | `app/not-found.tsx`    |

The old `*.html` URLs redirect permanently (308) to the new routes (see `next.config.ts`), so existing links keep working.

## Project layout

```
app/                 pages (App Router) + globals.css (the original stylesheet)
components/          Header, Footer, cart (context + drawer), forms, shared sections
lib/products.ts      product catalogue: names, prices, copy, images
lib/posts.ts         blog posts: titles, authors, article text
lib/scrollFx.ts      scroll animations from the original js/main.js
public/images/       all images (replace a file with one of the same name)
docs/IMAGE-LIST.csv  size and placement of every image
```

## Editing content

- **Products and prices:** edit `lib/products.ts`. Pack prices for 3 and 6 jars are worked out from the single-jar price (15% and 20% off).
- **Blog posts:** edit `lib/posts.ts`. A new entry gets its own page automatically.
- **Brand name:** search for "Your Brand" and `Your<i>B</i>rand.` in `app/` and `components/`.
- **Font:** Poppins, loaded with `next/font` (self-hosted at build time, so no request goes to Google at runtime).

## Still front-end only

As in the original, the newsletter, contact and checkout forms only show a confirmation message. The cart is saved in the browser's `localStorage`. Before launch, connect:

- an email service for the newsletter and contact forms (for example from a route handler in `app/api/`), and
- a payment provider (Stripe, PayPal or your store platform) for checkout.

Add your product's required health and regulatory statements before launch.
