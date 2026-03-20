import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Container from '../components/layout/Container'
import ProductGrid from '../components/product/ProductGrid'
import { useProducts } from '../hooks/useProducts'

export default function HomePage() {
  const { products } = useProducts()
  const featured = products.slice(0, 6)

  return (
    <main>
      <section className="border-b border-slate-200 bg-white/60 dark:border-slate-800 dark:bg-slate-950/50">
        <Container className="py-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-900/50 dark:text-slate-200">
              Shopify-inspired component system
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Modern storefront UI, built from reusable pieces.
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Product catalog, product detail, cart drawer, and checkout demo—all wired
              to a persistent Zustand cart.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/products">
                <Button>Browse products</Button>
              </Link>
              <Link to="/cart">
                <Button variant="secondary">View cart</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Featured</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                A curated selection from our demo catalog.
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-slate-700 transition hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
            >
              See all
            </Link>
          </div>

          <div className="mt-7">
            <ProductGrid products={featured} />
          </div>
        </Container>
      </section>
    </main>
  )
}

