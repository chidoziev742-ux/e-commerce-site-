import { includeEquipment } from '../services/catalogueService.js'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { CATALOGUE_VERSION, categories, products } from '../data/catalogue.js'

export const useCatalogueStore = create(
  persist(
    (set) => ({
      version: CATALOGUE_VERSION,
      equipmentSeeded: true,
      categories,
      products,
      setProducts: (nextProducts) => set({ products: nextProducts }),
      setCategories: (nextCategories) => set({ categories: nextCategories }),
    }),
    {
      name: 'velora.catalogue.v1',
      storage: createJSONStorage(() => localStorage),
      version: CATALOGUE_VERSION,
      merge: (persisted, current) => {
        if (
          !persisted ||
          persisted.version !== CATALOGUE_VERSION ||
          !Array.isArray(persisted.categories) ||
          !Array.isArray(persisted.products)
        ) {
          return current
        }
        return { ...current, ...includeEquipment(persisted) }
      },
    },
  ),
)
