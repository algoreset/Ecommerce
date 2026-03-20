import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import { useCart } from '../../hooks/useCart'
import { formatMoney } from '../../lib/format'

export type CartSummaryProps = {
  onCheckoutClick?: () => void
  showCheckoutButton?: boolean
}

export default function CartSummary({
  onCheckoutClick,
  showCheckoutButton = true,
}: CartSummaryProps) {
  const { totalItems, totalPrice } = useCart()

  return (
    <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Total
        </div>
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          {formatMoney(totalPrice)}
        </div>
      </div>

      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        {totalItems} item{totalItems === 1 ? '' : 's'} in cart
      </div>

      <div className="mt-4">
        {showCheckoutButton ? (
          <Link
            to="/checkout"
            onClick={() => onCheckoutClick?.()}
            className="block"
          >
            <Button className="w-full">Checkout</Button>
          </Link>
        ) : null}
      </div>
    </div>
  )
}

