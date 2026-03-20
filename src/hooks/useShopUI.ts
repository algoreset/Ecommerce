import { useShopStore } from '../store/shopStore'

export function useShopUI() {
  // Subscribe to primitives/functions individually to keep the Zustand
  // snapshot stable (avoid returning a newly-created object from the selector).
  const isCartDrawerOpen = useShopStore(
    (state) => state.ui.isCartDrawerOpen,
  )
  const quickViewProductId = useShopStore(
    (state) => state.ui.quickViewProductId,
  )

  const openCartDrawer = useShopStore((state) => state.openCartDrawer)
  const closeCartDrawer = useShopStore((state) => state.closeCartDrawer)
  const toggleCartDrawer = useShopStore((state) => state.toggleCartDrawer)

  const openQuickView = useShopStore((state) => state.openQuickView)
  const closeQuickView = useShopStore((state) => state.closeQuickView)

  return {
    isCartDrawerOpen,
    quickViewProductId,

    openCartDrawer,
    closeCartDrawer,
    toggleCartDrawer,

    openQuickView,
    closeQuickView,
  }
}

