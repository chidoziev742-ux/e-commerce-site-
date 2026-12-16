import { CATALOGUE_VERSION, categories, products, equipment, equipmentProducts } from '../data/catalogue.js'

export const catalogueService = {
  getCategories: () => categories,
  getCategoryBySlug: (slug) => categories.find((category) => category.slug === slug),
  getProducts: () => products,
  getProductBySlug: (slug) => products.find((product) => product.slug === slug),
  getProductsByCategory: (categoryId) => products.filter((product) => product.categoryId === categoryId),
  getVersion: () => CATALOGUE_VERSION,
}

// Add the new range once to existing demo catalogues. Never recreate later deletions.
export function includeEquipment(state) {
  if (state.equipmentSeeded || !state.products.some(item => products.some(seed => seed.id === item?.id))) return state
  const updated = { ...state, equipmentSeeded: true }
  const conflict = (item, other) => item.id === other?.id || item.slug === other?.slug
    || item.name.toLowerCase() === String(other?.name).trim().toLowerCase()
  if (state.categories.some(item => conflict(equipment, item))) return updated
  const additions = equipmentProducts.filter(product => !state.products.some(item => conflict(product, item)))
  if (!additions.length) return updated
  return {
    ...updated,
    categories: [...state.categories, equipment],
    products: [...state.products, ...additions],
  }
}
