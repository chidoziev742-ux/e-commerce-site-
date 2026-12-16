import { useDiscountStore } from '../stores/discountStore.js'
import { useDeliveryStore } from '../stores/deliveryStore.js'

export function getCartDetails(items, products, categories = []) {
  const lines = []
  const issues = []
  let subtotal = 0
  let quantity = 0

  items.forEach((item) => {
    const product = products.find((entry) => entry.id === item.productId)
    if (!product) {
      issues.push({ productId: item.productId, message: 'A product in your cart is no longer available.' })
      return
    }
    if ((product.status || 'published') !== 'published') {
      issues.push({ productId: item.productId, message: `${product.name} is no longer published.` })
      return
    }
    const category = categories.find((entry) => entry.id === product.categoryId)
    if ((category?.status || 'active') !== 'active') {
      issues.push({ productId: item.productId, message: `${product.name} belongs to an inactive category.` })
      return
    }
    const variation = item.variantId
      ? product.variations.find((entry) => entry.id === item.variantId)
      : null
    if (item.variantId && !variation) {
      issues.push({ productId: item.productId, message: `${product.name} has an unavailable variation.` })
      return
    }
    const stock = variation?.stock ?? product.stock
    const price = variation?.price ?? product.price
    if (product.availability !== 'in_stock' || stock < 1) {
      issues.push({ productId: item.productId, message: `${product.name} is currently unavailable.` })
      return
    }
    const safeQuantity = Math.min(Math.max(1, Math.floor(item.quantity || 1)), stock)
    if (safeQuantity !== item.quantity) {
      issues.push({ productId: item.productId, message: `The quantity for ${product.name} was adjusted to available stock.` })
    }
    const lineTotal = price * safeQuantity
    subtotal += lineTotal
    quantity += safeQuantity
    lines.push({
      productId: product.id,
      variantId: item.variantId,
      productName: product.name,
      variantName: variation?.name || null,
      imageUrl: product.images[0]?.url,
      imageAlt: product.images[0]?.alt,
      unitPrice: price,
      quantity: safeQuantity,
      lineTotal,
      stock,
    })
  })

  return { lines, issues, subtotal, quantity }
}

export function validateCoupon(code, subtotal) {
  if (!code) return { ok: true, coupon: null, discount: 0 }
  const coupon = useDiscountStore.getState().coupons.find((item) => item.code === code.trim().toUpperCase())
  if (!coupon) return { ok: false, message: 'This demonstration coupon is not valid.' }
  if (!coupon.active) return { ok: false, message: 'This coupon is inactive.' }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) return { ok: false, message: 'This coupon has expired.' }
  if (subtotal < coupon.minimumSubtotal) {
    return { ok: false, message: `The subtotal must be at least ${new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(coupon.minimumSubtotal / 100)}.` }
  }
  const discount = coupon.type === 'percentage'
    ? Math.round(subtotal * coupon.value / 100)
    : Math.min(coupon.value, subtotal)
  return { ok: true, coupon, discount: Math.max(0, discount) }
}

export function getDeliveryOptions(state) {
  return useDeliveryStore.getState().options.filter((option) =>
    option.active && (option.regions.includes(state) || option.regions.includes('Nationwide')),
  )
}

export function calculateDelivery(state, optionId) {
  const option = getDeliveryOptions(state).find((entry) => entry.id === optionId)
  return option || null
}
