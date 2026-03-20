import { useMemo } from 'react'
import { useShopStore, shopSelectors } from '../store/shopStore'
import type { ShopState } from '../store/shopStore'

export function useCart() {
  // Subscribe to stable slices only.
  // Derived values (like cartLines) are computed with `useMemo` to avoid
  // returning fresh objects/arrays from the Zustand selector snapshot.
  const cartItems = useShopStore((state) => state.cart)
  const products = useShopStore((state) => state.products)

  const addToCart = useShopStore((state) => state.addToCart)
  const removeFromCart = useShopStore((state) => state.removeFromCart)
  const setQuantity = useShopStore((state) => state.setQuantity)
  const increment = useShopStore((state) => state.increment)
  const decrement = useShopStore((state) => state.decrement)
  const clearCart = useShopStore((state) => state.clearCart)

  const cartLines = useMemo(() => {
    return shopSelectors.cartLines({ cart: cartItems, products } as ShopState)
  }, [cartItems, products])

  const totalItems = useMemo(() => {
    return shopSelectors.cartTotalItems({ cart: cartItems, products } as ShopState)
  }, [cartItems, products])

  const totalPrice = useMemo(() => {
    return shopSelectors.cartTotalPrice({ cart: cartItems, products } as ShopState)
  }, [cartItems, products])

  return {
    cartItems,
    cartLines,
    totalItems,
    totalPrice,

    addToCart,
    removeFromCart,
    setQuantity,
    increment,
    decrement,
    clearCart,
  }
}

