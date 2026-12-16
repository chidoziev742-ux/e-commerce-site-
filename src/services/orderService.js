import { useCatalogueStore } from '../stores/catalogueStore.js'
import { useCartStore } from '../stores/cartStore.js'
import { useOrderStore } from '../stores/orderStore.js'
import { getCartDetails, validateCoupon, calculateDelivery } from './commerceService.js'
import { useOperationJournalStore } from '../stores/operationJournalStore.js'

function collisionId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export function createOrderReference(date = new Date()) {
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, '')
  return `VEL-${datePart}-${collisionId()}`
}

export function finalizeDemoOrder({ customer, deliveryAddress, deliveryOptionId, couponCode, paymentMethod, paymentOutcome, checkoutAttemptId }) {
  const attemptId = checkoutAttemptId || `checkout-${Date.now()}-${collisionId()}`
  const journal = useOperationJournalStore.getState()
  const prior = journal.getOperation(attemptId)
  if (prior?.status === 'succeeded') {
    const existing = useOrderStore.getState().getOrderByReference(prior.orderReference)
    if (existing) return { ok: true, order: existing, idempotent: true }
  }
  if (prior?.status === 'pending') {
    // Pending journal entries are recoverable: continue the same attempt once
    // the browser can revalidate catalogue, coupon and delivery state.
  }
  if (prior?.status === 'failed') {
    return { ok: false, message: prior.message || 'This checkout attempt has already failed.', idempotent: true }
  }
  journal.beginOperation({
    attemptId,
    paymentOutcome,
    paymentMethod,
  })
  if (paymentOutcome !== 'success') {
    const message = paymentOutcome === 'failed'
      ? 'The simulated payment failed. Your cart and inventory were not changed.'
      : 'The simulated payment was cancelled. Your cart and inventory were not changed.'
    journal.failOperation(attemptId, message)
    return {
      ok: false,
      message,
    }
  }

  const catalogue = useCatalogueStore.getState()
  const cart = useCartStore.getState()
  const details = getCartDetails(cart.items, catalogue.products, catalogue.categories)
  if (!details.lines.length || details.issues.length) {
    const message = 'Your cart contains unavailable or invalid items. Please review it before checkout.'
    journal.failOperation(attemptId, message)
    return { ok: false, message }
  }

  const delivery = calculateDelivery(deliveryAddress.state, deliveryOptionId)
  if (!delivery) {
    const message = 'Select a valid delivery method for this state.'
    journal.failOperation(attemptId, message)
    return { ok: false, message }
  }
  const couponResult = validateCoupon(couponCode, details.subtotal)
  if (!couponResult.ok) {
    journal.failOperation(attemptId, couponResult.message)
    return { ok: false, message: couponResult.message }
  }

  const now = new Date()
  const reference = createOrderReference(now)
  const discount = couponResult.discount
  const total = Math.max(0, details.subtotal - discount + delivery.fee)
  const order = {
    id: `order-${collisionId().toLowerCase()}-${Date.now()}`,
    reference,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
    },
    delivery: {
      addressLine1: deliveryAddress.addressLine1.trim(),
      addressLine2: deliveryAddress.addressLine2?.trim() || '',
      city: deliveryAddress.city.trim(),
      state: deliveryAddress.state,
      postalCode: deliveryAddress.postalCode?.trim() || '',
      country: 'Nigeria',
      optionId: delivery.id,
      optionName: delivery.name,
      fee: delivery.fee,
      estimatedMinDays: delivery.estimatedMinDays,
      estimatedMaxDays: delivery.estimatedMaxDays,
    },
    items: details.lines.map((line) => ({
      productId: line.productId,
      variantId: line.variantId,
      name: line.productName,
      variantName: line.variantName,
      imageUrl: line.imageUrl,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
      lineTotal: line.lineTotal,
      categoryId: useCatalogueStore.getState().products.find((product) => product.id === line.productId)?.categoryId || null,
      categoryName: useCatalogueStore.getState().categories.find((category) =>
        category.id === useCatalogueStore.getState().products.find((product) => product.id === line.productId)?.categoryId,
      )?.name || null,
    })),
    subtotal: details.subtotal,
    discount,
    deliveryFee: delivery.fee,
    total,
    currency: 'NGN',
    paymentMethod,
    paymentStatus: 'paid',
    paymentReference: `SIM-${collisionId()}`,
    status: 'placed',
    timeline: [{
      status: 'placed',
      note: 'Demo order placed successfully.',
      createdAt: now.toISOString(),
    }],
  }

  const nextProducts = catalogue.products.map((product) => {
    const purchased = details.lines.filter((line) => line.productId === product.id)
    if (!purchased.length) return product
    let nextProduct = product
    purchased.forEach((line) => {
      if (line.variantId) {
        nextProduct = {
          ...nextProduct,
          variations: nextProduct.variations.map((variation) =>
            variation.id === line.variantId
              ? { ...variation, stock: Math.max(0, variation.stock - line.quantity) }
              : variation,
          ),
        }
      } else {
        nextProduct = { ...nextProduct, stock: Math.max(0, nextProduct.stock - line.quantity) }
      }
    })
    const stockAvailable = nextProduct.variations.length
      ? nextProduct.variations.some((variation) => variation.stock > 0)
      : nextProduct.stock > 0
    return {
      ...nextProduct,
      stock: nextProduct.variations.length ? nextProduct.stock : Math.max(0, nextProduct.stock),
      availability: stockAvailable ? 'in_stock' : 'out_of_stock',
    }
  })

  const previousProducts = catalogue.products
  const previousCartItems = [...cart.items]
  const previousOrders = useOrderStore.getState().orders
  try {
    catalogue.setProducts(nextProducts)
    useOrderStore.getState().addOrder(order)
    useCartStore.getState().clear()
  } catch {
    catalogue.setProducts(previousProducts)
    useOrderStore.setState({ orders: previousOrders })
    useCartStore.setState({ items: previousCartItems })
    const message = 'The order could not be finalized consistently. No intended inventory or cart changes were retained.'
    journal.failOperation(attemptId, message)
    return { ok: false, message }
  }
  journal.completeOperation(attemptId, order.reference)
  return { ok: true, order, attemptId }
}
