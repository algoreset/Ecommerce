import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import Button from '../components/ui/Button'
import { useCart } from '../hooks/useCart'

export default function CartPage() {
  const { cartLines } = useCart()

  return (
    <main className="py-10">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Cart
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Review quantities and proceed to checkout.
            </p>
          </div>
        </div>

        {cartLines.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
            <div className="text-sm font-semibold">Your cart is empty</div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Add products from the catalog to see them here.
            </p>
            <div className="mt-6">
              <Link to="/products">
                <Button>Browse products</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
              <div className="text-sm font-semibold">Items</div>
              <div className="mt-4">
                {cartLines.map((line) => (
                  <CartItem key={line.product.id} line={line} />
                ))}
              </div>
            </div>

            <CartSummary />
          </div>
        )}
      </Container>
    </main>
  )
}

