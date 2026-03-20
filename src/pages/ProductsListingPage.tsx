import { useMemo, useState } from 'react'
import Container from '../components/layout/Container'
import FilterSidebar from '../components/ui/FilterSidebar'
import SearchBar from '../components/ui/SearchBar'
import SortDropdown, { type SortDropdownValue } from '../components/ui/SortDropdown'
import ProductGrid from '../components/product/ProductGrid'
import { useProducts } from '../hooks/useProducts'

export default function ProductsListingPage() {
  const { products } = useProducts()

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)))
    unique.sort()
    return unique
  }, [products])

  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [minPrice, setMinPrice] = useState<number | null>(null)
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const [sort, setSort] = useState<SortDropdownValue>('featured')

  const reset = () => {
    setQuery('')
    setSelectedCategory('All')
    setMinPrice(null)
    setMaxPrice(null)
    setSort('featured')
  }

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase()

    const filtered = products.filter((p) => {
      const matchesQuery =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)

      const matchesCategory =
        selectedCategory === 'All' || p.category === selectedCategory

      const matchesMin = minPrice == null || p.price >= minPrice
      const matchesMax = maxPrice == null || p.price <= maxPrice

      return matchesQuery && matchesCategory && matchesMin && matchesMax
    })

    const sorted = [...filtered]
    switch (sort) {
      case 'price_asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'title_asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'featured':
      default:
        // Keep catalog order for demo.
        break
    }

    return sorted
  }, [products, query, selectedCategory, minPrice, maxPrice, sort])

  return (
    <main className="py-10">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <aside className="lg:w-72 lg:shrink-0">
            <div className="hidden lg:block">
              <FilterSidebar
                categories={categories}
                selectedCategory={selectedCategory}
                minPrice={minPrice}
                maxPrice={maxPrice}
                onCategoryChange={setSelectedCategory}
                onMinPriceChange={setMinPrice}
                onMaxPriceChange={setMaxPrice}
                onReset={reset}
              />
            </div>

            <details className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800 lg:hidden">
              <summary className="cursor-pointer select-none text-sm font-semibold">
                Filters
              </summary>
              <div className="mt-4">
                <FilterSidebar
                  categories={categories}
                  selectedCategory={selectedCategory}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  onCategoryChange={setSelectedCategory}
                  onMinPriceChange={setMinPrice}
                  onMaxPriceChange={setMaxPrice}
                  onReset={reset}
                />
              </div>
            </details>
          </aside>

          <section className="flex-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Products
                </h1>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Search, filter, and sort the demo catalog.
                </p>
              </div>

              <div className="w-full sm:w-[420px]">
                <SearchBar value={query} onChange={setQuery} />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="text-sm text-slate-600 dark:text-slate-300">
                {filteredAndSorted.length} result(s)
              </div>

              <div className="sm:w-[220px]">
                <SortDropdown value={sort} onChange={setSort} />
              </div>
            </div>

            <div className="mt-7">
              {filteredAndSorted.length === 0 ? (
                <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-600 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-300 dark:ring-slate-800">
                  No products match your filters.
                </div>
              ) : (
                <ProductGrid products={filteredAndSorted} />
              )}
            </div>
          </section>
        </div>
      </Container>
    </main>
  )
}

