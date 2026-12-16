import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { demonstrationDeliveryOptions } from '../data/delivery.js'

export const useDeliveryStore = create(
  persist(
    (set, get) => ({
      options: demonstrationDeliveryOptions,
      saveOption: (option) => {
        const next = { ...option, fee: Math.max(0, Math.round(Number(option.fee) || 0)) }
        set({
          options: option.id
            ? get().options.map((item) => item.id === option.id ? next : item)
            : [...get().options, { ...next, id: `delivery-${Date.now()}` }],
        })
      },
      removeOption: (id) => set({ options: get().options.filter((item) => item.id !== id) }),
      restoreDefaults: () => set({ options: demonstrationDeliveryOptions }),
    }),
    {
      name: 'velora.delivery.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
