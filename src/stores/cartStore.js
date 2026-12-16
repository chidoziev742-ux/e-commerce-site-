import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { useCatalogueStore } from './catalogueStore.js'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (productId, variantId = null, quantity = 1) => {
        const product = useCatalogueStore.getState().products.find((item) => item.id === productId)
        if (!product || (product.status || 'published') !== 'published') return { ok: false, message: 'This product is unavailable.' }
        const category = useCatalogueStore.getState().categories.find((item) => item.id === product.categoryId)
        if ((category?.status || 'active') !== 'active') return { ok: false, message: 'This product category is inactive.' }
        if (product.availability !== 'in_stock') return { ok: false, message: 'This product is unavailable.' }
        if (product.variations.length > 0 && !variantId) return { ok: false, message: 'Select a variation before adding this product.' }
        const variation = variantId ? product.variations.find((item) => item.id === variantId) : null
        if (variantId && !variation) return { ok: false, message: 'The selected variation is unavailable.' }
        const stock = variation?.stock ?? product.stock
        if (stock < 1) return { ok: false, message: 'This item is out of stock.' }
        const normalizedQuantity = Math.max(1, Math.floor(Number(quantity) || 1))
        const existing = get().items.find((item) => item.productId === productId && item.variantId === variantId)
        const nextQuantity = existing ? existing.quantity + normalizedQuantity : normalizedQuantity
        if (nextQuantity > stock) return { ok: false, message: `Only ${stock} item(s) are available.` }
        set({
          items: existing
            ? get().items.map((item) => item === existing ? { ...item, quantity: nextQuantity } : item)
            : [...get().items, { productId, variantId, quantity: normalizedQuantity }],
        })
        return { ok: true, message: `${product.name} added to cart.` }
      },
      removeItem: (productId, variantId = null) => set({
        items: get().items.filter((item) => !(item.productId === productId && item.variantId === variantId)),
      }),
      setQuantity: (productId, variantId = null, quantity = 1) => {
        const product = useCatalogueStore.getState().products.find((item) => item.id === productId)
        if (!product) return { ok: false, message: 'This product is no longer available.' }
        if ((product.status || 'published') !== 'published') return { ok: false, message: 'This product is no longer published.' }
        const category = useCatalogueStore.getState().categories.find((item) => item.id === product.categoryId)
        if ((category?.status || 'active') !== 'active') return { ok: false, message: 'This product category is inactive.' }
        const variation = variantId ? product.variations.find((item) => item.id === variantId) : null
        if (variantId && !variation) return { ok: false, message: 'This variation is no longer available.' }
        const stock = variation?.stock ?? product.stock
        const normalized = Math.max(1, Math.min(stock, Math.floor(Number(quantity) || 1)))
        if (normalized < 1) return { ok: false, message: 'This item is out of stock.' }
        set({
          items: get().items.map((item) =>
            item.productId === productId && item.variantId === variantId
              ? { ...item, quantity: normalized }
              : item,
          ),
        })
        return { ok: true, message: 'Cart quantity updated.' }
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: 'velora.cart.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
