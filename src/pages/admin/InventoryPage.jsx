import { useSearchParams } from 'react-router-dom'
import { inventorySummary } from '../../services/businessSummary'
import { useState } from 'react'
import { Button, Drawer, Input, Pagination, Select } from '../../components/common/CommonComponents'
import { DataTable, FilterControls, PageHeading, StatisticGrid, StatusBadge, TableSearch } from '../../components/admin/AdminComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useInventoryStore } from '../../stores/inventoryStore'
import { useAdminSessionStore } from '../../stores/adminSessionStore'
import styles from './AdminPages.module.css'

export function InventoryPage() {
  const products = useCatalogueStore((state) => state.products)
  const setProducts = useCatalogueStore((state) => state.setProducts)
  const threshold = useInventoryStore((state) => state.threshold)
  const setThreshold = useInventoryStore((state) => state.setThreshold)
  const adjustments = useInventoryStore((state) => state.adjustments)
  const addAdjustment = useInventoryStore((state) => state.addAdjustment)
  const operator = useAdminSessionStore((state) => state.operator)
  const [search, setSearch] = useState('')
  const [reason, setReason] = useState('')
  const [params] = useSearchParams()
  const [statusFilter, setStatusFilter] = useState(params.get('stock') || '')
  const [selected, setSelected] = useState(null)
  const [change, setChange] = useState('')
  const [page, setPage] = useState(1)
  const { low, out } = inventorySummary(products, threshold)
  const [inventoryMessage, setInventoryMessage] = useState('')
  const [inventoryError, setInventoryError] = useState('')

  const adjust = (product, variantId, quantity) => {
    const numeric = Number(quantity)
    setInventoryMessage('')
    setInventoryError('')
    if (!change.trim() || !Number(change) || !Number.isSafeInteger(numeric) || numeric < 0) {
      setInventoryError('Enter a non-zero whole adjustment that leaves stock at zero or above.')
      return
    }
    if (!reason.trim()) {
      setInventoryError('Adjustment reason is required.')
      return
    }
    const next = products.map((item) => {
      if (item.id !== product.id) return item
      if (variantId) {
        const previous = item.variations.find((variant) => variant.id === variantId)?.stock || 0
        if (numeric < 0) return item
        addAdjustment({ id: `adj-${Date.now()}-${variantId}`, productId: item.id, variantId, previousQuantity: previous, adjustmentQuantity: numeric - previous, newQuantity: numeric, reason: reason.trim(), timestamp: new Date().toISOString(), operator: operator || 'Demo Administrator' })
        const variations = item.variations.map((variant) => variant.id === variantId ? { ...variant, stock: numeric } : variant)
        return { ...item, variations, availability: variations.some((variant) => variant.stock > 0) ? 'in_stock' : 'out_of_stock' }
      }
      const previous = item.stock
      addAdjustment({ id: `adj-${Date.now()}-${item.id}`, productId: item.id, variantId: null, previousQuantity: previous, adjustmentQuantity: numeric - previous, newQuantity: numeric, reason: reason.trim(), timestamp: new Date().toISOString(), operator: operator || 'Demo Administrator' })
      return { ...item, stock: numeric, availability: numeric > 0 ? 'in_stock' : 'out_of_stock' }
    })
    setProducts(next)
    setSelected(null)
    setInventoryMessage(product.name + ' updated to ' + numeric + ' units.')
  }

  const rows = products.flatMap(product => {
    const units = product.variations?.length ? product.variations : [null]
    return units.map(variant => ({
      id: product.id + ':' + (variant?.id || 'base'), product, variant, stock: variant?.stock ?? product.stock,
    }))
  }).filter(({product, variant, stock}) => {
    if (!(product.name + ' ' + (variant?.name || '') + ' ' + product.slug).toLowerCase().includes(search.trim().toLowerCase())) return false
    if (statusFilter === 'out') return out.includes(product)
    if (statusFilter === 'low') return low.includes(product) && stock <= threshold
    return statusFilter !== 'in' || stock > threshold
  })
  const pages = Math.max(1, Math.ceil(rows.length / 12))
  const current = Math.min(page, pages)
  const result = (selected?.stock || 0) + Number(change)
  return <>
    <PageHeading eyebrow="Stock control" title="Inventory" />
    <StatisticGrid items={[
      { label: 'Products', value: products.length },
      { label: 'Low stock', value: low.length },
      { label: 'Out of stock', value: out.length },
      { label: 'Adjustments', value: adjustments.length },
    ]} />
    <p className={styles.note}>Low stock includes products with a depleted or low variant. Sold-out products are counted separately.</p>
    <FilterControls>
      <TableSearch value={search} onChange={value => { setSearch(value); setPage(1) }} placeholder="Search inventory" />
      <Input id="low-stock-threshold" label="Low-stock threshold" type="number" min="0" value={threshold} onChange={event => setThreshold(event.target.value)} />
      <Select id="inventory-status-filter" label="Stock status" value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }} options={[{ value: '', label: 'All stock' }, { value: 'in', label: 'Above threshold' }, { value: 'low', label: 'Low stock' }, { value: 'out', label: 'Sold-out products' }]} />
    </FilterControls>
    {inventoryMessage && <p role="status">{inventoryMessage}</p>}
    <DataTable columns={[
      {key:'product',label:'Product',render: product => product.name},
      {key:'variant',label:'Variant',render: variant => variant?.name || 'Standard'},
      {key:'stock',label:'Units'},
      {key:'status',label:'Availability',render: (_,row) => <StatusBadge status={row.stock === 0 ? 'Out of stock' : row.stock <= threshold ? 'Low stock' : 'In stock'} />},
      {key:'edit',label:'Stock control',render: (_,row) => <Button variant="secondary" onClick={() => {
        setSelected(row); setReason(''); setChange(''); setInventoryError(''); setInventoryMessage('')
      }}>Adjust</Button>},
    ]} rows={rows.slice((current-1)*12,current*12)} />
    {pages > 1 && <Pagination page={current} totalPages={pages} onChange={setPage} />}
    <Drawer open={Boolean(selected)} title="Adjust stock" onClose={() => setSelected(null)}>
      {selected && <form className={styles.gridForm} onSubmit={event => {
        event.preventDefault()
        adjust(selected.product, selected.variant?.id, result)
      }}>
        <strong>{selected.product.name} · {selected.variant?.name || 'Standard'}</strong>
        <span>Current stock · {selected.stock}</span>
        <Input id="stock-change" label="Change in units" type="number" required value={change} onChange={event => setChange(event.target.value)} helpText="Use 5 to add five units or -5 to remove five." />
        <output>Resulting stock · {result}</output>
        <Input id="adjustment-reason" label="Adjustment reason" required value={reason} onChange={event => setReason(event.target.value)} />
        {inventoryError && <p role="alert" className={styles.errorMessage}>{inventoryError}</p>}
        <Button type="submit">Save adjustment</Button>
      </form>}
    </Drawer>
    <h2>Recent adjustments</h2>
    <DataTable columns={[
      {key:'timestamp',label:'Time',render: value => new Date(value).toLocaleString('en-GB')},
      {key:'productId',label:'Product',render: (id,record) => {
        const product = products.find(item => item.id === id)
        const variant = product?.variations.find(item => item.id === record.variantId)
        return (product?.name || 'Removed product') + (record.variantId ? ' · ' + (variant?.name || 'Removed variant') : '')
      }},
      {key:'previousQuantity',label:'Before'},{key:'adjustmentQuantity',label:'Change'},
      {key:'newQuantity',label:'After'},{key:'reason',label:'Reason'},
    ]} rows={adjustments.slice(0,20)} />
  </>
}

export default InventoryPage
