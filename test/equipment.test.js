import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { categories, products, equipment, equipmentProducts } from '../src/data/catalogue.js'
import { includeEquipment } from '../src/services/catalogueService.js'

test('new equipment has unique references, local photography and valid stock', () => {
  assert.equal(new Set(products.map(item => item.id)).size, products.length)
  assert.equal(new Set(products.map(item => item.slug)).size, products.length)
  for (const item of equipmentProducts) {
    assert.ok(categories.some(category => category.id === item.categoryId))
    assert.ok(item.stock > 0 && Number.isSafeInteger(item.price) && item.price > 0)
    assert.ok(existsSync(new URL('../public' + item.images[0].url, import.meta.url)))
  }
})

test('existing catalogue keeps edits, skips conflicts and respects later deletions', () => {
  const custom = { ...equipmentProducts[0], id: 'mine', price: 10000 }
  const saved = { categories: categories.filter(item => item !== equipment), products: [{ ...products[0], stock: 1 }, custom] }
  const next = includeEquipment(saved)
  assert.equal(next.products.length, saved.products.length + equipmentProducts.length - 1)
  assert.equal(next.products[0].stock, 1)
  assert.equal(next.products[1], custom)
  assert.equal(saved.products.length, 2)
  const deleted = { ...next, products: saved.products }
  assert.equal(includeEquipment(deleted), deleted)
  assert.equal(includeEquipment({ ...saved, categories: [equipment] }).products, saved.products)
})
