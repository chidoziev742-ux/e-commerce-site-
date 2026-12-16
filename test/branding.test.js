import test from 'node:test'
import assert from 'node:assert/strict'
import { defaultSettings, migrateBranding } from '../src/stores/settingsStore.js'

test('legacy settings upgrade only exact default fields', () => {
  const old = { storeName: 'Velora', tagline: 'A modern lifestyle shopping experience', logoUrl: '/mine.png', announcement: 'Custom notice', accentColor: '#123456' }
  const migrated = migrateBranding(old)
  assert.equal(migrated.storeName, 'Elite China Hub')
  assert.equal(migrated.tagline, 'Your Trusted Eye in China')
  for (const key of ['logoUrl', 'announcement', 'accentColor']) assert.equal(migrated[key], old[key])
  assert.equal(old.storeName, 'Velora')
})

test('custom brand survives repeated migration', () => {
  const custom = { ...defaultSettings, storeName: 'Sample', tagline: 'My tagline', supportPhone: 'demo' }
  assert.deepEqual(migrateBranding(migrateBranding(custom)), custom)
})

test('v3 restores default colours independently without changing saved copy', () => {
  const saved = { storeName: 'Velora', primaryColor: '#142538', accentColor: '#B28A44' }
  const upgraded = migrateBranding(saved, 3)
  assert.equal(upgraded.primaryColor, '#24211F')
  assert.equal(upgraded.accentColor, '#A58B5D')
  assert.equal(upgraded.storeName, saved.storeName)
  assert.equal(migrateBranding({ ...saved, primaryColor: '#333333' }, 3).primaryColor, '#333333')
  assert.equal(migrateBranding({ ...saved, accentColor: '#EEEEEE' }, 3).accentColor, '#EEEEEE')
})

test('pre-navy custom colours survive the palette restoration', () => {
  const custom = { ...defaultSettings, primaryColor: '#142538', accentColor: '#B28A44' }
  assert.deepEqual(migrateBranding(custom, 2), custom)
})
