import { type CartLine } from '../../store/shopStore'
import Button from '../ui/Button'
import { useCart } from '../../hooks/useCart'
import { formatMoney } from '../../lib/format'

export type CartItemProps = {
  line: CartLine
  showControls?: boolean
}

export default function CartItem({ line, showControls = true }: CartItemProps) {
  const { increment, decrement, removeFromCart } = useCart()

  const product = line.product

  return (
    <div className="flex gap-4 py-3">
      <img
        src={product.imageUrls[0]}
        alt={product.title}
        className="h-20 w-20 flex-none rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-800"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{product.title}</div>
            <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              {formatMoney(product.price)}
            </div>
          </div>

          <div className="text-sm font-semibold">{formatMoney(line.lineTotal)}</div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          {showControls ? (
            <>
              <div className="inline-flex items-center overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-800">
                <Button
                  variant="secondary"
                  className="h-9 w-9 rounded-none p-0 ring-0 shadow-none"
                  onClick={() => decrement(product.id)}
                  disabled={line.quantity <= 1}
                >
                  -
                </Button>
                <div className="min-w-[2ch] px-3 text-sm font-medium">{line.quantity}</div>
                <Button
                  variant="secondary"
                  className="h-9 w-9 rounded-none p-0 ring-0 shadow-none"
                  onClick={() => increment(product.id)}
                >
                  +
                </Button>
              </div>

              <button
                type="button"
                className="text-xs font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                onClick={() => removeFromCart(product.id)}
              >
                Remove
              </button>
            </>
          ) : (
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Qty: {line.quantity}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

