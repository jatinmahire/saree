# Ambika Sarees — online shop

A web shop for a single saree store in Surat. Customers browse the catalog,
add sarees to a cart, and place the order on **WhatsApp** with **cash on
delivery** — no payment gateway needed to start selling.

## Run it

```bash
npm install
npm run dev        # opens on http://localhost:3000
npm run build      # production build
```

## Make it yours (3 files to edit)

1. **[lib/shop.ts](lib/shop.ts)** — shop name, address, phone number and the
   **WhatsApp number that receives orders** (`whatsapp`, digits only with
   country code, e.g. `919876543210`). Change this first.

2. **[lib/products.ts](lib/products.ts)** — the saree catalog. Each saree has a
   name, fabric, occasion, price, and two colours (`body` and `pallu`) used to
   draw the silk swatch. To use a **real photo** instead, put the image in
   `public/sarees/` and set `photo: "/sarees/my-photo.jpg"` on the product —
   the photo automatically replaces the swatch everywhere.

3. **Colours & fonts** — [app/globals.css](app/globals.css) (palette) and
   [app/layout.tsx](app/layout.tsx) (fonts).

## How orders work

Checkout collects the customer's name, phone and address, then opens WhatsApp
with a pre-written order message (items, quantities, total, address) addressed
to the shop's number. The shopkeeper confirms in chat and collects payment on
delivery. Later, a payment gateway (Razorpay etc.) can be added at
[app/checkout/page.tsx](app/checkout/page.tsx) without changing anything else.

## Deploy

The site is a standard Next.js app — deploy free on [Vercel](https://vercel.com):
push this folder to GitHub, import the repo in Vercel, done.
