import { Link, useParams } from 'react-router-dom'
import Container from '../components/layout/Container'
import ProductDetail from '../components/product/ProductDetail'
import { useProducts } from '../hooks/useProducts'
import Button from '../components/ui/Button'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { products } = useProducts()

  const product = products.find((p) => p.id === id)

  return (
    <main className="py-10">
      <Container>
        {!product ? (
          <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
            <div className="text-sm font-semibold">Product not found</div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              The product id <span className="font-mono">{id}</span> doesn&apos;t
              exist in this demo catalog.
            </p>
            <div className="mt-5">
              <Link to="/products">
                <Button>Back to products</Button>
              </Link>
            </div>
          </div>
        ) : (
          <ProductDetail product={product} variant="page" />
        )}
      </Container>
    </main>
  )
}

