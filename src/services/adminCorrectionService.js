export const ORDER_STATUSES = ['placed', 'processing', 'shipped', 'delivered', 'cancelled']

export const ORDER_TRANSITIONS = {
  placed: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
}

export function getAvailableOrderTransitions(status) {
  return ORDER_TRANSITIONS[status] ? [...ORDER_TRANSITIONS[status]] : []
}

export function canTransitionOrderStatus(currentStatus, nextStatus) {
  return Boolean(ORDER_TRANSITIONS[currentStatus]?.includes(nextStatus))
}

export function normalizeText(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').toLowerCase()
}

export function normalizedVariantKey(variant) {
  const selections = variant?.attributeSelections && Object.keys(variant.attributeSelections).length
    ? Object.entries(variant.attributeSelections)
      .map(([name, value]) => [normalizeText(name), normalizeText(value)])
      .sort(([a], [b]) => a.localeCompare(b))
    : [['name', normalizeText(variant?.name)]]
  return JSON.stringify(selections)
}

export function normalizeProductAttributes(attributes) {
  if (Array.isArray(attributes)) {
    return attributes.map((attribute, index) => ({
      id: attribute.id || `attr-${index + 1}`,
      name: String(attribute.name || '').trim(),
      type: ['text', 'number', 'selection'].includes(attribute.type) ? attribute.type : 'text',
      value: attribute.value ?? '',
      variantGenerating: Boolean(attribute.variantGenerating),
      options: Array.isArray(attribute.options)
        ? attribute.options.map((option) => String(option).trim()).filter(Boolean)
        : [],
    }))
  }
  return Object.entries(attributes || {}).map(([name, value], index) => ({
    id: `attr-${index + 1}`,
    name,
    type: 'text',
    value,
    variantGenerating: false,
    options: [],
  }))
}

export function normalizeProductVariants(variants) {
  return (Array.isArray(variants) ? variants : []).map((variant, index) => ({
    id: variant.id || `variant-${index + 1}`,
    name: String(variant.name || `Variant ${index + 1}`).trim(),
    price: Number.isFinite(Number(variant.price)) ? Math.max(0, Math.round(Number(variant.price))) : 0,
    stock: Number.isFinite(Number(variant.stock)) ? Math.max(0, Math.floor(Number(variant.stock))) : 0,
    attributeSelections: variant.attributeSelections && typeof variant.attributeSelections === 'object'
      ? { ...variant.attributeSelections }
      : {},
  }))
}

export function findDuplicateVariant(variants) {
  const seen = new Map()
  for (const variant of normalizeProductVariants(variants)) {
    const key = normalizedVariantKey(variant)
    if (seen.has(key)) return { duplicate: true, key, variant }
    seen.set(key, variant)
  }
  return { duplicate: false }
}

export function fixedCouponDiscount(fixedValueNaira, subtotalKobo) {
  const fixedKobo = Math.max(0, Math.round(Number(fixedValueNaira) * 100))
  return Math.min(fixedKobo, Math.max(0, Number(subtotalKobo) || 0))
}

export function getLowStockCount(products, threshold) {
  return products.filter((product) => {
    if (product.variations?.length) {
      return product.variations.some((variant) => variant.stock <= threshold)
    }
    return Number(product.stock) <= threshold
  }).length
}

export function isCategoryActive(category) {
  return !category || category.status !== 'inactive'
}

export function restoreCancelledOrderStock(order, products) {
  if (!order || order.stockRestored) return products
  return products.map((product) => {
    const purchased = (order.items || []).filter((item) => item.productId === product.id)
    if (!purchased.length) return product
    let nextProduct = product
    purchased.forEach((item) => {
      const quantity = Math.max(0, Math.floor(Number(item.quantity) || 0))
      if (item.variantId) {
        nextProduct = {
          ...nextProduct,
          variations: (nextProduct.variations || []).map((variant) =>
            variant.id === item.variantId
              ? { ...variant, stock: Math.max(0, (Number(variant.stock) || 0) + quantity) }
              : variant,
          ),
        }
      } else {
        nextProduct = {
          ...nextProduct,
          stock: Math.max(0, (Number(nextProduct.stock) || 0) + quantity),
        }
      }
    })
    const available = nextProduct.variations?.length
      ? nextProduct.variations.some((variant) => variant.stock > 0)
      : nextProduct.stock > 0
    return { ...nextProduct, availability: available ? 'in_stock' : 'out_of_stock' }
  })
}

export function validStock(value) {
  return String(value).trim() !== '' && Number.isSafeInteger(Number(value)) && Number(value) >= 0
}

export function validSelections(variants, definitions) {
  return variants.every(variant => definitions.every(field => {
    if (!field.variantGenerating) return true
    const value = String(variant.attributeSelections?.[field.name] ?? '').trim()
    return value && (field.type !== 'selection' || field.options.includes(value))
  }))
}
