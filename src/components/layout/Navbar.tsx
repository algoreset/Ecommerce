import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../../hooks/useCart'
import { useShopUI } from '../../hooks/useShopUI'
import Container from './Container'

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6h15l-1.4 8.1a2 2 0 0 1-2 1.7H9a2 2 0 0 1-2-1.7L5 3H2" />
      <path d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
      <path d="M17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
    </svg>
  )
}

export default function Navbar() {
  const { totalItems } = useCart()
  const { openCartDrawer } = useShopUI()

  const [darkEnabled, setDarkEnabled] = useState(() => {
    if (typeof window === 'undefined') return false

    const saved = localStorage.getItem('theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false

    const prefersDark =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    return Boolean(prefersDark)
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkEnabled)
    localStorage.setItem('theme', darkEnabled ? 'dark' : 'light')
  }, [darkEnabled])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/75 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <Container className="flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50"
          >
            DemoCommerce
          </Link>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link
              to="/"
              className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              Products
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900 md:inline-flex"
            onClick={() => setDarkEnabled((v) => !v)}
            aria-label="Toggle dark mode"
          >
            {darkEnabled ? 'Light' : 'Dark'}
          </button>

          <button
            type="button"
            onClick={openCartDrawer}
            className="relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900"
            aria-label="Open cart"
          >
            <CartIcon className="h-5 w-5" />
            {totalItems > 0 ? (
              <span className="absolute -right-2 -top-2 inline-flex min-w-[18px] items-center justify-center rounded-full bg-slate-900 px-1 py-0.5 text-[10px] font-semibold text-white dark:bg-white dark:text-slate-900">
                {totalItems}
              </span>
            ) : null}
          </button>
        </div>
      </Container>
    </header>
  )
}

