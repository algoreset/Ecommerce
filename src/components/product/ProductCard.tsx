import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Modal from '../ui/Modal'
import { useCart } from '../../hooks/useCart'
import { useShopUI } from '../../hooks/useShopUI'
import type { Product } from '../../data/products'
import { formatMoney } from '../../lib/format'
import ProductDetail from './ProductDetail'

export type ProductCardProps = {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const { openQuickView, closeQuickView, quickViewProductId } = useShopUI()
  const isQuickViewOpen = quickViewProductId === product.id

  return (
    <>
      <article className="group relative rounded-3xl bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.06)] ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-soft dark:bg-slate-950 dark:ring-slate-800">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {product.badges?.map((badge) => (
              <Badge key={`${product.id}_${badge.kind}_${badge.label}`} badge={badge} />
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-slate-200/70 dark:ring-slate-800">
          <img
            src={product.imageUrls[0]}
            alt={product.title}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        <div className="mt-4">
          <h2 className="line-clamp-1 text-sm font-semibold tracking-tight">
            {product.title}
          </h2>
          <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-50">
            {formatMoney(product.price)}
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button
            className="flex-1"
            onClick={() => addToCart(product.id, 1)}
          >
            Add to cart
          </Button>
          <Button
            variant="outline"
            className="px-3"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view ${product.title}`}
          >
            Quick view
          </Button>
        </div>
      </article>

      <Modal
        open={isQuickViewOpen}
        onClose={closeQuickView}
        title="Quick view"
      >
        <ProductDetail product={product} variant="modal" />
      </Modal>
    </>
  )
}

