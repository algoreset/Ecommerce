import { useCart } from '../../hooks/useCart'
import { useShopUI } from '../../hooks/useShopUI'
import Button from '../ui/Button'
import CartItem from './CartItem'
import CartSummary from './CartSummary'

export default function CartDrawer() {
  const { isCartDrawerOpen, closeCartDrawer } = useShopUI()
  const { cartLines } = useCart()

  return (
    <div aria-hidden={!isCartDrawerOpen} className="fixed inset-0 z-50">
      <div
        className={[
          'absolute inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity',
          isCartDrawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) closeCartDrawer()
        }}
      />

      <aside
        className={[
          'absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl ring-1 ring-slate-200 transition-transform duration-300',
          'dark:bg-slate-950 dark:ring-slate-800',
          isCartDrawerOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold">Your cart</div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              {cartLines.length === 0 ? 'No items yet' : `${cartLines.length} line(s)`}
            </div>
          </div>

          <Button
            variant="secondary"
            className="h-10 w-10 rounded-xl p-0"
            onClick={closeCartDrawer}
            aria-label="Close cart drawer"
          >
            ✕
          </Button>
        </div>

        <div className="h-[calc(100%-160px)] overflow-auto px-5 py-4">
          {cartLines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
              <div className="text-sm font-medium">Cart is empty</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Add a product to see it here.
              </div>
            </div>
          ) : (
            <div>
              {cartLines.map((line) => (
                <CartItem key={line.product.id} line={line} />
              ))}
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <CartSummary onCheckoutClick={closeCartDrawer} />
        </div>
      </aside>
    </div>
  )
}

