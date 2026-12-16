import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { demonstrationCoupons } from '../data/discounts.js'

export const useDiscountStore = create(
  persist(
    (set, get) => ({
      coupons: demonstrationCoupons,
      saveCoupon: (coupon) => {
        const normalized = coupon.code.trim().toUpperCase()
        if (get().coupons.some((item) => item.code.toUpperCase() === normalized && item.id !== coupon.id)) {
          return { ok: false, message: 'A coupon with this code already exists.' }
        }
        const next = { ...coupon, code: normalized }
        set({
          coupons: coupon.id
            ? get().coupons.map((item) => item.id === coupon.id ? next : item)
            : [...get().coupons, { ...next, id: `coupon-${Date.now()}-${Math.random().toString(36).slice(2, 7)}` }],
        })
        return { ok: true, message: 'Coupon saved.' }
      },
      removeCoupon: (id) => set({ coupons: get().coupons.filter((item) => item.id !== id) }),
      restoreDefaults: () => set({ coupons: demonstrationCoupons }),
    }),
    {
      name: 'velora.discounts.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
