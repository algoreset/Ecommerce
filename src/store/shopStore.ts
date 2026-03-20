import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../data/products'
import { products as productCatalog } from '../data/products'

export type CartItemsById = Record<string, number>

export type ToastVariant = 'success' | 'info' | 'error'

export type Toast = {
  id: string
  title: string
  message?: string
  variant: ToastVariant
}

export type CartLine = {
  product: Product
  quantity: number
  lineTotal: number
}

export type ShopState = {
  // Data
  products: Product[]

  // Cart (persisted)
  cart: CartItemsById

  // UI (not persisted)
  ui: {
    isCartDrawerOpen: boolean
    quickViewProductId: string | null
  }

  // Toasts (not persisted)
  toasts: Toast[]

  // Actions
  addToCart: (productId: string, qty?: number) => void
  removeFromCart: (productId: string) => void
  setQuantity: (productId: string, qty: number) => void
  increment: (productId: string) => void
  decrement: (productId: string) => void
  clearCart: () => void

  openCartDrawer: () => void
  closeCartDrawer: () => void
  toggleCartDrawer: () => void

  openQuickView: (productId: string) => void
  closeQuickView: () => void

  pushToast: (toast: Omit<Toast, 'id'> & { ttlMs?: number }) => void
  dismissToast: (toastId: string) => void

  // Helpers (selectors are computed in components)
  getProductById: (productId: string) => Product | undefined
}

function safeId() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c: any = typeof crypto !== 'undefined' ? crypto : undefined
  if (c?.randomUUID) return c.randomUUID()
  return `t_${Math.random().toString(16).slice(2)}_${Date.now()}`
}

function getCartLines(cart: CartItemsById, products: Product[]): CartLine[] {
  return Object.entries(cart)
    .map(([productId, quantity]) => {
      const product = products.find((p) => p.id === productId)
      if (!product || quantity <= 0) return null
      return {
        product,
        quantity,
        lineTotal: product.price * quantity,
      }
    })
    .filter(Boolean) as CartLine[]
}

function getCartTotalItems(cart: CartItemsById) {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0)
}

function getCartTotalPrice(cart: CartItemsById, products: Product[]) {
  return getCartLines(cart, products).reduce((sum, line) => sum + line.lineTotal, 0)
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      products: productCatalog,
      cart: {},
      ui: {
        isCartDrawerOpen: false,
        quickViewProductId: null,
      },
      toasts: [],

      addToCart: (productId, qty = 1) => {
        const nextQty = Math.max(1, qty)
        const { cart } = get()

        set({
          cart: {
            ...cart,
            [productId]: (cart[productId] ?? 0) + nextQty,
          },
        })

        const product = get().getProductById(productId)
        get().pushToast({
          title: 'Added to cart',
          message: product ? product.title : 'Item',
          variant: 'success',
          ttlMs: 2400,
        })
      },

      removeFromCart: (productId) => {
        const { cart } = get()
        if (!(productId in cart)) return

        const next = { ...cart }
        delete next[productId]
        set({ cart: next })
      },

      setQuantity: (productId, qty) => {
        const normalized = Math.max(0, Math.floor(qty))
        const { cart } = get()

        if (normalized <= 0) {
          const next = { ...cart }
          delete next[productId]
          set({ cart: next })
          return
        }

        set({
          cart: {
            ...cart,
            [productId]: normalized,
          },
        })
      },

      increment: (productId) => {
        const { cart } = get()
        get().setQuantity(productId, (cart[productId] ?? 0) + 1)
      },

      decrement: (productId) => {
        const { cart } = get()
        get().setQuantity(productId, (cart[productId] ?? 0) - 1)
      },

      clearCart: () => {
        set({ cart: {} })
      },

      openCartDrawer: () => set({ ui: { ...get().ui, isCartDrawerOpen: true } }),
      closeCartDrawer: () => set({ ui: { ...get().ui, isCartDrawerOpen: false } }),
      toggleCartDrawer: () => set({ ui: { ...get().ui, isCartDrawerOpen: !get().ui.isCartDrawerOpen } }),

      openQuickView: (productId) => set({ ui: { ...get().ui, quickViewProductId: productId } }),
      closeQuickView: () => set({ ui: { ...get().ui, quickViewProductId: null } }),

      pushToast: ({ title, message, variant, ttlMs = 2500 }) => {
        const id = safeId()
        set({
          toasts: [...get().toasts, { id, title, message, variant }],
        })

        window.setTimeout(() => {
          set({
            toasts: get().toasts.filter((t) => t.id !== id),
          })
        }, ttlMs)
      },

      dismissToast: (toastId) => {
        set({ toasts: get().toasts.filter((t) => t.id !== toastId) })
      },

      getProductById: (productId) => get().products.find((p) => p.id === productId),
    }),
    {
      name: 'shop_store_v1',
      partialize: (state) => ({ cart: state.cart }),
      version: 1,
    },
  ),
)

// Convenience selectors (keep calculations co-located with store logic)
export const shopSelectors = {
  cartLines: (state: ShopState) => getCartLines(state.cart, state.products),
  cartTotalItems: (state: ShopState) => getCartTotalItems(state.cart),
  cartTotalPrice: (state: ShopState) => getCartTotalPrice(state.cart, state.products),
}

