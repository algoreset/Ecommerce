import { useShopStore } from '../store/shopStore'

export function useProducts() {
  const products = useShopStore((state) => state.products)
  const getProductById = useShopStore((state) => state.getProductById)

  return { products, getProductById }
}

