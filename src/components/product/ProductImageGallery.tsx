import { useMemo, useState } from 'react'
import type { Product } from '../../data/products'

export type ProductImageGalleryProps = {
  product: Product
}

export default function ProductImageGallery({
  product,
}: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const images = useMemo(() => product.imageUrls ?? [], [product.imageUrls])
  const active = images[activeIndex] ?? images[0]

  return (
    <div>
      <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800">
        <img
          src={active}
          alt={product.title}
          className="h-80 w-full object-cover sm:h-96"
          loading="eager"
        />
      </div>

      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-auto pb-1">
          {images.map((src, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={[
                  'relative h-16 w-16 flex-none overflow-hidden rounded-xl ring-1 transition',
                  isActive
                    ? 'ring-slate-900 dark:ring-slate-50'
                    : 'ring-slate-200 hover:ring-slate-300 dark:ring-slate-800 dark:hover:ring-slate-700',
                ].join(' ')}
                aria-label={`View image ${idx + 1}`}
              >
                <img
                  src={src}
                  alt={`${product.title} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

