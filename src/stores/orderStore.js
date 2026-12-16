import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { useCatalogueStore } from './catalogueStore.js'
import { canTransitionOrderStatus, restoreCancelledOrderStock } from '../services/adminCorrectionService.js'

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set({ orders: [order, ...get().orders.filter((item) => item.id !== order.id)] }),
      getOrderByReference: (reference) => get().orders.find((order) => order.reference === reference),
      updateOrderStatus: (reference, status) => {
        const order = get().orders.find((item) => item.reference === reference)
        if (!order) return { ok: false, message: 'Order not found.' }
        if (!canTransitionOrderStatus(order.status, status)) {
          return { ok: false, message: `Cannot change order status from ${order.status} to ${status}.` }
        }
        const timelineEntry = {
          status,
          note: `Order status changed to ${status} in the local demonstration.`,
          createdAt: new Date().toISOString(),
        }
        set({
          orders: get().orders.map((item) => item.reference === reference
            ? { ...item, status, updatedAt: timelineEntry.createdAt, timeline: [...item.timeline, timelineEntry] }
            : item),
        })
        return { ok: true, message: `Order moved to ${status}.` }
      },
      cancelOrder: (reference) => {
        const order = get().orders.find((item) => item.reference === reference)
        if (!order || order.stockRestored || !['placed', 'processing'].includes(order.status)) {
          return { ok: false, message: 'This order cannot be cancelled or stock was already restored.' }
        }
        const catalogue = useCatalogueStore.getState()
        const nextProducts = restoreCancelledOrderStock(order, catalogue.products)
        catalogue.setProducts(nextProducts)
        const now = new Date().toISOString()
        set({
          orders: get().orders.map((item) => item.reference === reference
            ? {
                ...item,
                status: 'cancelled',
                stockRestored: true,
                paymentStatus: item.paymentStatus === 'paid' ? 'cancelled' : item.paymentStatus,
                updatedAt: now,
                timeline: [...item.timeline, { status: 'cancelled', note: 'Demonstration cancellation; stock restored once.', createdAt: now }],
              }
            : item),
        })
        return { ok: true, message: 'Order cancelled and stock restoration applied once.' }
      },
      clear: () => set({ orders: [] }),
    }),
    {
      name: 'velora.orders.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
