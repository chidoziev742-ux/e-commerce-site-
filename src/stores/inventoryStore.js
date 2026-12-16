import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useInventoryStore = create(
  persist(
    (set, get) => ({
      threshold: 5,
      adjustments: [],
      setThreshold: (threshold) => set({ threshold: Math.max(0, Math.floor(Number(threshold) || 0)) }),
      addAdjustment: (adjustment) => set({ adjustments: [adjustment, ...get().adjustments].slice(0, 500) }),
      clear: () => set({ threshold: 5, adjustments: [] }),
    }),
    {
      name: 'velora.inventory.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
