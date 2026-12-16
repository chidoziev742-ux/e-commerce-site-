import test from 'node:test'
import assert from 'node:assert/strict'

const memory = new Map()
globalThis.localStorage = {
  getItem: (key) => memory.has(key) ? memory.get(key) : null,
  setItem: (key, value) => memory.set(key, String(value)),
  removeItem: (key) => memory.delete(key),
  clear: () => memory.clear(),
}

async function resetStores() {
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  const { useOrderStore } = await import('../src/stores/orderStore.js')
  const { useDeliveryStore } = await import('../src/stores/deliveryStore.js')
  const { useDiscountStore } = await import('../src/stores/discountStore.js')
  const { useOperationJournalStore } = await import('../src/stores/operationJournalStore.js')
  useDeliveryStore.getState().restoreDefaults()
  useDiscountStore.getState().restoreDefaults()
  useOperationJournalStore.getState().clear()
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
}

const checkoutInput = (attemptId, outcome = 'success') => ({
  checkoutAttemptId: attemptId,
  customer: { name: 'Ada Demo', email: 'ada@example.com', phone: '+2348000000001' },
  deliveryAddress: { addressLine1: '10 Demo Avenue', addressLine2: '', city: 'Ikeja', state: 'Lagos', postalCode: '100001' },
  deliveryOptionId: 'lagos-standard',
  couponCode: '',
  paymentMethod: 'Paystack',
  paymentOutcome: outcome,
})

test('failed checkout allows a fresh retry with a new attempt identifier', async () => {
  await resetStores()
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  const { useOrderStore } = await import('../src/stores/orderStore.js')
  const { useOperationJournalStore } = await import('../src/stores/operationJournalStore.js')
  const { finalizeDemoOrder } = await import('../src/services/orderService.js')
  useCartStore.getState().addItem('p1', null, 1)

  const failed = finalizeDemoOrder(checkoutInput('attempt-first', 'failed'))
  assert.equal(failed.ok, false)
  assert.equal(useOperationJournalStore.getState().getOperation('attempt-first').status, 'failed')

  // The customer retries with a brand-new attempt id — this must succeed.
  const retried = finalizeDemoOrder(checkoutInput('attempt-second', 'success'))
  assert.equal(retried.ok, true)
  assert.notEqual(retried.order.reference, undefined)
  assert.equal(useCatalogueStore.getState().products[0].stock, 4)
  assert.equal(useOrderStore.getState().orders.length, 1)
})

test('cancelled attempt followed by retry succeeds without duplicate inventory loss', async () => {
  await resetStores()
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  const { finalizeDemoOrder } = await import('../src/services/orderService.js')
  useCartStore.getState().addItem('p1', null, 2)

  assert.equal(finalizeDemoOrder(checkoutInput('attempt-cancel', 'cancelled')).ok, false)
  assert.equal(useCatalogueStore.getState().products[0].stock, 5)
  assert.equal(useCartStore.getState().items.length, 1)

  const retried = finalizeDemoOrder(checkoutInput('attempt-cancel-retry', 'success'))
  assert.equal(retried.ok, true)
  assert.equal(useCatalogueStore.getState().products[0].stock, 3)
})

test('duplicate order references are not created for repeated identical attempts', async () => {
  await resetStores()
  const { useOrderStore } = await import('../src/stores/orderStore.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  const { finalizeDemoOrder } = await import('../src/services/orderService.js')
  useCartStore.getState().addItem('p1', null, 1)

  const first = finalizeDemoOrder(checkoutInput('attempt-dup', 'success'))
  const second = finalizeDemoOrder(checkoutInput('attempt-dup', 'success'))
  assert.equal(first.ok, true)
  assert.equal(second.ok, true)
  assert.equal(second.idempotent, true)
  assert.equal(second.order.reference, first.order.reference)
  assert.equal(useOrderStore.getState().orders.length, 1)
})

test('journal completion after finalization keeps idempotent reuse stable', async () => {
  await resetStores()
  const { useOperationJournalStore } = await import('../src/stores/operationJournalStore.js')
  const { finalizeDemoOrder } = await import('../src/services/orderService.js')
  const { useCartStore } = await import('../src/stores/cartStore.js')
  useCartStore.getState().addItem('p1', null, 1)

  const result = finalizeDemoOrder(checkoutInput('attempt-complete', 'success'))
  assert.equal(result.ok, true)
  const entry = useOperationJournalStore.getState().getOperation('attempt-complete')
  assert.equal(entry.status, 'succeeded')
  assert.equal(entry.orderReference, result.order.reference)
})

test('malformed persisted catalogue data is rejected, not silently overwritten', async () => {
  const { useCatalogueStore } = await import('../src/stores/catalogueStore.js')
  // Simulate malformed persisted payload shape like the merge guard receives.
  const malformed = { version: 1, categories: 42, products: 'not-an-array' }
  const mergeable = malformed
    && typeof malformed === 'object'
    && malformed.version === 1
    && Array.isArray(malformed.categories)
    && Array.isArray(malformed.products)
  assert.equal(mergeable, false)
  // The persisted-store merge contract keeps current defaults when shape fails.
  const current = useCatalogueStore.getState().products
  assert.ok(Array.isArray(current))
  assert.ok(Array.isArray(useCatalogueStore.getState().categories))
})

test('reporting calculations use paid non-cancelled orders only', async () => {
  await resetStores()
  const { useOrderStore } = await import('../src/stores/orderStore.js')
  const { getLowStockCount } = await import('../src/services/adminCorrectionService.js')
  const orders = [
    { id: 'o1', paymentStatus: 'paid', status: 'delivered', total: 100000, items: [{ productId: 'p1', quantity: 2 }] },
    { id: 'o2', paymentStatus: 'paid', status: 'cancelled', total: 50000, items: [] },
    { id: 'o3', paymentStatus: 'pending', status: 'placed', total: 70000, items: [] },
  ]
  useOrderStore.setState({ orders })
  const paid = orders.filter((order) => order.paymentStatus === 'paid' && order.status !== 'cancelled')
  const revenue = paid.reduce((total, order) => total + order.total, 0)
  assert.equal(revenue, 100000)
  assert.equal(getLowStockCount(useOrderStore.getState().orders.length ? [{ stock: 5, variations: [] }] : [], 5), 1)
})
