import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="text-sm font-semibold tracking-tight">Shopify-like UI</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Demo storefront + reusable component system.
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold text-slate-900 dark:text-slate-50">
              Links
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/" className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                Home
              </Link>
              <Link to="/products" className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                Products
              </Link>
              <Link to="/cart" className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                Cart
              </Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold text-slate-900 dark:text-slate-50">
              Social
            </div>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="#"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Twitter
              </a>
              <a
                href="#"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Demo Commerce. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

