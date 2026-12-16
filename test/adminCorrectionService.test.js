import test from 'node:test'
import assert from 'node:assert/strict'
import {
  canTransitionOrderStatus,
  fixedCouponDiscount,
  findDuplicateVariant,
  getLowStockCount,
  normalizeProductVariants,
  normalizedVariantKey,
  restoreCancelledOrderStock,
} from '../src/services/adminCorrectionService.js'

test('allows only approved order transitions', () => {
  assert.equal(canTransitionOrderStatus('placed', 'processing'), true)
  assert.equal(canTransitionOrderStatus('placed', 'cancelled'), true)
  assert.equal(canTransitionOrderStatus('processing', 'shipped'), true)
  assert.equal(canTransitionOrderStatus('processing', 'cancelled'), true)
  assert.equal(canTransitionOrderStatus('shipped', 'delivered'), true)
  assert.equal(canTransitionOrderStatus('placed', 'shipped'), false)
  assert.equal(canTransitionOrderStatus('processing', 'placed'), false)
  assert.equal(canTransitionOrderStatus('cancelled', 'processing'), false)
  assert.equal(canTransitionOrderStatus('delivered', 'processing'), false)
  assert.equal(canTransitionOrderStatus('unknown', 'processing'), false)
})

test('detects duplicate variants independently of price', () => {
  const result = findDuplicateVariant([
    { id: 'a', name: 'Small', price: 1000, stock: 2, attributeSelections: { Size: 'Small', Colour: 'Ivory' } },
    { id: 'b', name: 'Small', price: 2000, stock: 3, attributeSelections: { Size: 'Small', Colour: 'Ivory' } },
  ])
  assert.equal(result.duplicate, true)
})

test('normalizes variant combinations for stable duplicate keys', () => {
  const left = normalizedVariantKey({ name: 'Ivory / Small', attributeSelections: { Size: ' Small ', Colour: 'Ivory' } })
  const right = normalizedVariantKey({ name: 'Ivory / Small', attributeSelections: { Colour: 'Ivory', Size: 'Small' } })
  assert.equal(left, right)
})

test('normalizes variant prices and negative stock safely', () => {
  assert.deepEqual(normalizeProductVariants([{ id: 'v1', name: 'A', price: -100, stock: -4 }])[0], {
    id: 'v1',
    name: 'A',
    price: 0,
    stock: 0,
    attributeSelections: {},
  })
})

test('fixed coupon Naira to kobo conversion is capped by subtotal', () => {
  assert.equal(fixedCouponDiscount(5000, 800000), 500000)
  assert.equal(fixedCouponDiscount(5000, 200000), 200000)
})

test('low-stock reporting includes base and variant stock', () => {
  const count = getLowStockCount([
    { stock: 3, variations: [] },
    { stock: 50, variations: [{ stock: 2 }, { stock: 20 }] },
    { stock: 40, variations: [{ stock: 10 }] },
  ], 5)
  assert.equal(count, 2)
})

test('restores base product stock exactly once', () => {
  const order = {
    stockRestored: false,
    items: [{ productId: 'p1', variantId: null, quantity: 3 }],
  }
  const products = [{ id: 'p1', stock: 4, variations: [], availability: 'in_stock' }]
  const restored = restoreCancelledOrderStock(order, products)
  assert.equal(restored[0].stock, 7)
  assert.equal(restoreCancelledOrderStock({ ...order, stockRestored: true }, restored)[0].stock, 7)
})

test('restores variant stock exactly once and leaves archived or missing products safe', () => {
  const order = {
    stockRestored: false,
    items: [
      { productId: 'p1', variantId: 'v1', quantity: 2 },
      { productId: 'missing', variantId: null, quantity: 5 },
    ],
  }
  const products = [{ id: 'p1', stock: 0, status: 'archived', variations: [{ id: 'v1', stock: 1 }] }]
  const restored = restoreCancelledOrderStock(order, products)
  assert.equal(restored[0].variations[0].stock, 3)
  assert.equal(restored[0].availability, 'in_stock')
  assert.equal(restored.length, 1)
})
