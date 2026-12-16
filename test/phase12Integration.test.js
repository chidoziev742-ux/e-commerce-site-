import test from 'node:test'
import assert from 'node:assert/strict'

const memory = new Map()
globalThis.localStorage = {
  getItem: (key) => memory.has(key) ? memory.get(key) : null,
  setItem: (key, value) => memory.set(key, String(value)),
  removeItem: (key) => memory.delete(key),
  clear: () => memory.clear(),
}

test('operation journal prevents repeated successful attempt reuse', async () => {
  const { useOperationJournalStore } = await import('../src/stores/operationJournalStore.js')
  useOperationJournalStore.getState().clear()
  const journal = useOperationJournalStore.getState()
  journal.beginOperation({ attemptId: 'attempt-1', paymentMethod: 'Paystack' })
  journal.completeOperation('attempt-1', 'VEL-TEST-1')
  const completed = useOperationJournalStore.getState().getOperation('attempt-1')
  assert.equal(completed.status, 'succeeded')
  assert.equal(completed.orderReference, 'VEL-TEST-1')
})

test('cart details reject unpublished and inactive category products', async () => {
  const { getCartDetails } = await import('../src/services/commerceService.js')
  const items = [{ productId: 'p1', variantId: null, quantity: 1 }]
  const products = [{ id: 'p1', name: 'Demo', status: 'draft', availability: 'in_stock', stock: 2, variations: [], price: 10000, images: [] }]
  const categories = [{ id: 'c1', status: 'active' }]
  const unpublished = getCartDetails(items, [{ ...products[0], categoryId: 'c1' }], categories)
  assert.equal(unpublished.lines.length, 0)
  assert.match(unpublished.issues[0].message, /no longer published/)

  const inactive = getCartDetails(items, [{ ...products[0], status: 'published', categoryId: 'c1' }], [{ id: 'c1', status: 'inactive' }])
  assert.equal(inactive.lines.length, 0)
  assert.match(inactive.issues[0].message, /inactive category/)
})

test('shared coupon and delivery stores are editable and checkout consumes them', async () => {
  const [{ useDiscountStore }, { useDeliveryStore }, { validateCoupon, calculateDelivery }] = await Promise.all([
    import('../src/stores/discountStore.js'),
    import('../src/stores/deliveryStore.js'),
    import('../src/services/commerceService.js'),
  ])
  useDiscountStore.getState().restoreDefaults()
  useDeliveryStore.getState().restoreDefaults()

  const fixed = useDiscountStore.getState().coupons.find((coupon) => coupon.code === 'VELORA5000')
  const couponResult = validateCoupon('VELORA5000', 3000000)
  assert.equal(couponResult.ok, true)
  assert.equal(couponResult.discount, fixed.value)

  useDeliveryStore.getState().saveOption({
    id: 'lagos-standard',
    name: 'Lagos Standard',
    regions: ['Lagos'],
    fee: 123456,
    estimatedMinDays: 2,
    estimatedMaxDays: 3,
    active: true,
  })
  assert.equal(calculateDelivery('Lagos', 'lagos-standard').fee, 123456)
})

test('catalogue and cart stores share current product and category data', async () => {
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  useCartStore.getState().clear()
  useCatalogueStore.setState({
    categories: [{ id: 'c1', name: 'Test', slug: 'test', status: 'active' }],
    products: [{ id: 'p1', name: 'Test Product', slug: 'test-product', categoryId: 'c1', status: 'published', availability: 'in_stock', stock: 3, variations: [], price: 250000, images: [{ url: '/fallback', alt: 'Test' }], attributes: {} }],
  })
  const added = useCartStore.getState().addItem('p1', null, 2)
  assert.equal(added.ok, true)
  assert.equal(useCartStore.getState().items[0].quantity, 2)

  useCatalogueStore.setState((state) => ({
    categories: [{ ...state.categories[0], status: 'inactive' }],
  }))
  const blocked = useCartStore.getState().addItem('p1', null, 1)
  assert.equal(blocked.ok, false)
})

test('successful order finalization is idempotent and reduces stock once', async () => {
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  const { useOrderStore } = await import('../src/stores/orderStore.js')
  const { useDeliveryStore } = await import('../src/stores/deliveryStore.js')
  const { useDiscountStore } = await import('../src/stores/discountStore.js')
  const { finalizeDemoOrder } = await import('../src/services/orderService.js')
  useDiscountStore.getState().restoreDefaults()
  useDeliveryStore.getState().restoreDefaults()
  useOrderStore.getState().clear()
  useCartStore.getState().clear()
  useCatalogueStore.setState({
    categories: [{ id: 'c1', name: 'Test', slug: 'test', status: 'active' }],
    products: [{
      id: 'p1', name: 'Test Product', slug: 'test-product', categoryId: 'c1',
      status: 'published', availability: 'in_stock', stock: 5, variations: [],
      price: 100000, images: [{ id: 'i1', url: '/fallback', alt: 'Test' }],
      attributes: {},
    }],
  })
  useCartStore.getState().addItem('p1', null, 2)
  const input = {
    checkoutAttemptId: 'attempt-success-1',
    customer: { name: 'Ada Demo', email: 'ada@example.com', phone: '+2348000000001' },
    deliveryAddress: { addressLine1: '10 Demo Avenue', addressLine2: '', city: 'Ikeja', state: 'Lagos', postalCode: '100001' },
    deliveryOptionId: 'lagos-standard',
    couponCode: '',
    paymentMethod: 'Paystack',
    paymentOutcome: 'success',
  }
  const first = finalizeDemoOrder(input)
  const second = finalizeDemoOrder(input)
  assert.equal(first.ok, true)
  assert.equal(second.ok, true)
  assert.equal(second.idempotent, true)
  assert.equal(useCatalogueStore.getState().products[0].stock, 3)
  assert.equal(useCartStore.getState().items.length, 0)
  assert.equal(useOrderStore.getState().orders.length, 1)
})

test('failed and cancelled payments preserve stock and cart', async () => {
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  const { useOrderStore } = await import('../src/stores/orderStore.js')
  const { useDeliveryStore } = await import('../src/stores/deliveryStore.js')
  const { finalizeDemoOrder } = await import('../src/services/orderService.js')
  useDeliveryStore.getState().restoreDefaults()
  useOrderStore.getState().clear()
  useCartStore.getState().clear()
  useCatalogueStore.setState({
    categories: [{ id: 'c1', name: 'Test', slug: 'test', status: 'active' }],
    products: [{ id: 'p1', name: 'Test Product', categoryId: 'c1', status: 'published', availability: 'in_stock', stock: 5, variations: [], price: 100000, images: [] }],
  })
  useCartStore.getState().addItem('p1', null, 1)
  const base = {
    customer: { name: 'Ada Demo', email: 'ada@example.com', phone: '+2348000000001' },
    deliveryAddress: { addressLine1: '10 Demo Avenue', city: 'Ikeja', state: 'Lagos' },
    deliveryOptionId: 'lagos-standard',
    paymentMethod: 'Paystack',
  }
  for (const outcome of ['failed', 'cancelled']) {
    const result = finalizeDemoOrder({ ...base, checkoutAttemptId: `attempt-${outcome}`, paymentOutcome: outcome })
    assert.equal(result.ok, false)
  }
  assert.equal(useCatalogueStore.getState().products[0].stock, 5)
  assert.equal(useCartStore.getState().items.length, 1)
  assert.equal(useOrderStore.getState().orders.length, 0)
})
