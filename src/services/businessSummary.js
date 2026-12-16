import { ORDER_STATUSES } from './adminCorrectionService.js'

export const qualifies = order => order.paymentStatus === 'paid' && order.status !== 'cancelled'
export const stockOf = product => product.variations?.length
  ? product.variations.reduce((sum, item) => sum + item.stock, 0) : product.stock

export function inventorySummary(products, threshold) {
  const low = []
  const out = []
  for (const product of products) {
    if (!stockOf(product)) out.push(product)
    else if (product.variations?.length ? product.variations.some(item => item.stock <= threshold) : product.stock <= threshold) low.push(product)
  }
  return { low, out }
}

function rankUnits(items, key) {
  const totals = new Map()
  for (const item of items) {
    const label = item[key] || 'Not recorded'
    totals.set(label, (totals.get(label) || 0) + item.quantity)
  }
  return Array.from(totals, ([name, units]) => ({ name, units })).sort((a,b) => b.units - a.units)
}

export function businessSummary(orders, from = '', to = '') {
  const filtered = orders.filter(order => {
    const day = order.createdAt.slice(0, 10)
    return (!from || day >= from) && (!to || day <= to)
  }).sort((a,b) => b.createdAt.localeCompare(a.createdAt))
  const paid = filtered.filter(qualifies)
  const revenue = paid.reduce((sum, order) => sum + order.total, 0)
  const daily = new Map()
  for (const order of paid) {
    const day = order.createdAt.slice(0, 10)
    daily.set(day, (daily.get(day) || 0) + order.total)
  }
  const items = paid.flatMap(order => order.items)
  const statuses = ORDER_STATUSES.map(name => ({ name, count: filtered.filter(order => order.status === name).length })).filter(item => item.count)
  let comparison = null
  if (from && to && from <= to) {
    const start = Date.parse(from)
    const previous = start - (Date.parse(to) - start + 86400000)
    const prior = orders.filter(order => qualifies(order) && Date.parse(order.createdAt) >= previous && Date.parse(order.createdAt) < start)
    const base = prior.reduce((sum, order) => sum + order.total, 0)
    if (base && paid.length) comparison = Math.round((revenue - base) / base * 100)
  }
  return {
    filtered, paid, revenue, statuses, comparison, paidCount: paid.length,
    average: paid.length ? Math.round(revenue / paid.length) : 0,
    customers: new Set(paid.map(order => order.customer.email.toLowerCase())).size,
    discounts: paid.filter(order => order.discount > 0).length,
    trend: Array.from(daily, ([day, amount]) => ({ day, amount })).reverse(),
    products: rankUnits(items, 'name'), categories: rankUnits(items, 'categoryName'),
  }
}

export function orderCsv(orders) {
  const header = ['Reference','Date','Customer','Status','Payment','Subtotal','Discount','Delivery','Total']
  const rows = orders.map(o => [o.reference, o.createdAt, o.customer.name, o.status, o.paymentStatus,
    o.subtotal / 100, o.discount / 100, o.deliveryFee / 100, o.total / 100])
  return [header, ...rows].map(row => row.map(value => {
    const text = String(value ?? '')
    const safe = /^[\t\r\n]|^\s*[=+@-]/.test(text) ? "'" + text : text
    return '"' + safe.replaceAll('"', '""') + '"'
  }).join(',')).join('\r\n')
}
