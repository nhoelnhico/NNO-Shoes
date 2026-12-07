# NNO-Shoes

A React + TypeScript e-commerce frontend built for Mini Project 2 (AIM-FSDAI).

**Live demo:** https://nno-shoes.vercel.app/

## Product

NNO-Shoes is an online sneaker store selling running, basketball, lifestyle, and skate shoes. Shoppers can browse the catalog, choose a US size, and manage a cart. Sneakers are a different product category from my capstone.

## Tech Stack

- React + TypeScript (Vite)
- Zustand (cart state, persisted to localStorage)
- shadcn/ui + Tailwind CSS
- React Router
- Deployed on Vercel

## Pages

- **Product Listing** (`/`): responsive grid of all sneakers with image, category, colorway, and price.
- **Product Detail** (`/product/:slug`): large product image, description, size picker, and Add to Cart with a confirmation toast.
- **Cart** (`/cart`): cart lines with quantity +/−, remove, clear cart, and an order summary with subtotal and total.

## Setup

Requires Node.js 20+.

```bash
git clone https://github.com/nhoelnhico/NNO-Shoes.git
cd NNO-Shoes
npm install
npm run dev
```

Then open http://localhost:5173.

Other scripts:

```bash
npm run build   # type-check and production build
npm run lint    # ESLint (no `any` allowed)
```

## Screenshots

### Product Listing

![Product listing page](nno-shoes/docs/screenshots/listing.png)

### Product Detail

![Product detail page](nno-shoes/docs/screenshots/detail.png)

### Cart

![Cart page](nno-shoes/docs/screenshots/cart.png)

### Mobile

| Listing                                                          | Cart                                                       |
| ---------------------------------------------------------------- | ---------------------------------------------------------- |
| ![Mobile listing](nno-shoes/docs/screenshots/mobile-listing.png) | ![Mobile cart](nno-shoes/docs/screenshots/mobile-cart.png) |

## Live Demo (stretch goal)

https://nno-shoes.vercel.app/
