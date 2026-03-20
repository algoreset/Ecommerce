import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useCart } from '../hooks/useCart'
import { useShopStore } from '../store/shopStore'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { cartLines, clearCart } = useCart()

  const pushToast = useShopStore((s) => s.pushToast)
  const closeCartDrawer = useShopStore((s) => s.closeCartDrawer)

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const canSubmit = cartLines.length > 0 && form.name.trim() && form.email.trim() && form.address.trim()

  return (
    <main className="py-10">
      <Container>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Demo checkout with no payment integration.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_420px]">
          <form
            className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800"
            onSubmit={(e) => {
              e.preventDefault()
              if (!canSubmit) return
              setIsSubmitting(true)

              // Simulate checkout.
              window.setTimeout(() => {
                pushToast({
                  title: 'Order placed',
                  message: `Thanks, ${form.name.split(' ')[0] || 'there'}!`,
                  variant: 'success',
                  ttlMs: 3500,
                })

                clearCart()
                closeCartDrawer()
                navigate('/')
              }, 600)
            }}
          >
            <div className="text-sm font-semibold">Shipping details</div>

            <div className="mt-4 grid gap-4">
              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Full name
                </div>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Jane Doe"
                  autoComplete="name"
                />
              </label>

              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Email
                </div>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="jane@example.com"
                  autoComplete="email"
                />
              </label>

              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Address
                </div>
                <Input
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="123 Main St, Springfield"
                  autoComplete="street-address"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Button
                type="submit"
                disabled={!canSubmit || isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? 'Placing order…' : 'Place order'}
              </Button>
            </div>

            <div className="mt-4 text-xs text-slate-600 dark:text-slate-300">
              This is a demo: no payment is processed.
            </div>
          </form>

          <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
            <div className="text-sm font-semibold">Order summary</div>

            <div className="mt-4">
              {cartLines.length === 0 ? (
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  Your cart is empty.
                </div>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {cartLines.map((line) => (
                    <CartItem key={line.product.id} line={line} showControls={false} />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4">
              <CartSummary showCheckoutButton={false} />
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}


