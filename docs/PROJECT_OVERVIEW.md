# Project Overview

## What this is

Demo eCommerce storefront built with:
`React (Vite)`, `TypeScript`, `Tailwind CSS`, and `Zustand`.

## Routes

Defined in `src/App.tsx` using `react-router-dom`:

- `/` -> `src/pages/HomePage.tsx`
- `/products` -> `src/pages/ProductsListingPage.tsx`
- `/products/:id` -> `src/pages/ProductDetailPage.tsx`
- `/cart` -> `src/pages/CartPage.tsx`
- `/checkout` -> `src/pages/CheckoutPage.tsx`

## Data

Product catalog is hardcoded in `src/data/products.ts` (sample product list).

## Cart + UI state (Zustand)

Store: `src/store/shopStore.ts`

- `cart` is a map of `productId -> quantity`
- cart is persisted to `localStorage` via `zustand/middleware` `persist`
- UI state (cart drawer + quick view) lives in the same store but is not persisted
- toasts are also managed in the store (not persisted)

Key state helpers:

- `shopSelectors.cartLines`
- `shopSelectors.cartTotalItems`
- `shopSelectors.cartTotalPrice`

## Cart drawer + toasts

- Cart drawer UI is mounted globally in `src/App.tsx` as `src/components/cart/CartDrawer`
- Toasts are mounted globally in `src/App.tsx` as `src/components/ui/ToastRegion.tsx`
