import { useMemo, useState } from 'react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { useCart } from '../../hooks/useCart'
import type { Product } from '../../data/products'
import { formatMoney } from '../../lib/format'
import ProductImageGallery from './ProductImageGallery'

export type ProductDetailVariant = 'page' | 'modal'

export type ProductDetailProps = {
  product: Product
  variant?: ProductDetailVariant
}

export default function ProductDetail({
  product,
  variant = 'page',
}: ProductDetailProps) {
  const { addToCart, cartItems } = useCart()
  const existingQty = cartItems[product.id] ?? 0
  const [qty, setQty] = useState(() => (existingQty > 0 ? 1 : 1))

  // Keep quantity sensible if cart changes while this component is mounted.
  const normalizedQty = useMemo(() => Math.max(1, Math.floor(qty)), [qty])

  return (
    <div
      className={[
        'gap-8',
        variant === 'modal' ? 'grid grid-cols-1' : 'grid grid-cols-1 lg:grid-cols-2',
      ].join(' ')}
    >
      <ProductImageGallery product={product} />

      <div className={variant === 'modal' ? '' : 'pt-2 lg:pt-0'}>
        <div className="flex flex-wrap items-center gap-2">
          {product.badges?.map((badge) => (
            <Badge key={`${product.id}_${badge.kind}_${badge.label}`} badge={badge} />
          ))}
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {product.title}
        </h1>

        <div className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
          {formatMoney(product.price)}
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {product.description}
        </p>

        <div className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {product.category}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <div className="inline-flex items-center overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-800">
            <Button
              variant="secondary"
              className="h-10 w-10 rounded-none p-0 ring-0 shadow-none"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              -
            </Button>
            <div className="min-w-[3ch] px-4 text-sm font-medium">{normalizedQty}</div>
            <Button
              variant="secondary"
              className="h-10 w-10 rounded-none p-0 ring-0 shadow-none"
              onClick={() => setQty((q) => q + 1)}
            >
              +
            </Button>
          </div>

          <Button
            className="flex-1"
            leftIcon={<span aria-hidden>🛒</span>}
            onClick={() => {
              addToCart(product.id, normalizedQty)
              setQty(1)
            }}
          >
            Add to cart
          </Button>
        </div>

        {existingQty > 0 ? (
          <div className="mt-3 text-xs text-slate-600 dark:text-slate-300">
            You already have {existingQty} in your cart.
          </div>
        ) : null}
      </div>
    </div>
  )
}

