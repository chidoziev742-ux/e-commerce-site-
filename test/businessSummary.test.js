import test from 'node:test'
import assert from 'node:assert/strict'
import { businessSummary, inventorySummary, orderCsv } from '../src/services/businessSummary.js'
import { validStock, validSelections, findDuplicateVariant } from '../src/services/adminCorrectionService.js'

const order = (day, total, status = 'placed') => ({
  createdAt: '2026-10-' + day + 'T12:00:00.000Z', total, subtotal: total, discount: 0, deliveryFee: 0,
  status, paymentStatus: 'paid', customer: { name: 'Demo', email: 'demo@example.com' },
  items: [{ name: 'Lamp', quantity: 2, categoryName: 'Original category' }],
})

test('UTC sales summaries exclude cancellations and unpaid orders and compare equal periods', () => {
  const rows = [order(10, 10000), order(11, 10000), order(11, 5000), order(11, 4000,'cancelled'), { ...order(11, 3000), paymentStatus:'pending' }]
  const data = businessSummary(rows,'2026-10-11','2026-10-11')
  assert.equal(data.revenue, 15000)
  assert.equal(data.average, 7500)
  assert.equal(data.filtered.length, 4)
  assert.equal(data.comparison, 50)
  assert.equal(data.customers, 1)
  assert.deepEqual(data.trend, [{ day: '2026-10-11', amount: 15000 }])
  assert.deepEqual(data.categories, [{ name: 'Original category', units: 4 }])
  assert.equal(businessSummary(rows).comparison, null)
})

test('missing historical categories are never guessed', () => {
  const data = businessSummary([{ ...order(12,500), items: [{ name: 'Desk', quantity: 1 }] }])
  assert.equal(data.categories[0].name, 'Not recorded')
})

test('CSV protects formulas including leading whitespace and escapes quotes', () => {
  const csv = orderCsv([{ ...order(12,500), customer: { name: ' =SUM(1,2)"' } }])
  assert.ok(csv.includes("' =SUM(1,2)"))
  assert.ok(csv.includes('"""'))
})

test('inventory alerts separate sold-out products from low variants', () => {
  const mixed = { stock: 0, variations: [{stock: 0},{stock: 12}] }
  const sold = { stock: 0 }
  assert.deepEqual(inventorySummary([mixed,sold,{stock:10}],5),{low:[mixed],out:[sold]})
  for (const value of ['',-1,1.5,Infinity]) assert.equal(validStock(value),false)
})

test('distinct name-only variants remain editable and option choices must be valid', () => {
  assert.equal(findDuplicateVariant([{name:'S'},{name:'M'}]).duplicate,false)
  assert.equal(findDuplicateVariant([{name:'S'},{name:' s '}]).duplicate,true)
  assert.equal(validSelections([{attributeSelections:{Size:'L'}}],[{variantGenerating:true,type:'selection',name:'Size',options:['S']}]),false)
})
