import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { Button, Input, Pagination, Select } from '../../components/common/CommonComponents'
import { ActionMenu, DataTable, FilterControls, PageHeading, StatusBadge, TableSearch } from '../../components/admin/AdminComponents'
import { useOrderStore } from '../../stores/orderStore'
import { getAvailableOrderTransitions } from '../../services/adminCorrectionService'
import { formatNaira } from '../../utils/format'
import styles from './AdminPages.module.css'
const naira = (value) => formatNaira(value)

export function OrdersPage() {
  const [params] = useSearchParams()
  const orders = useOrderStore((state) => state.orders)
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus)
  const cancelOrder = useOrderStore((state) => state.cancelOrder)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState(params.get('status') || '')
  const [paymentFilter, setPaymentFilter] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const pageSize = 10
  const [reference, setReference] = useState(params.get('order'))
  const selected = orders.find(order => order.reference === reference)
  const setSelected = order => setReference(order.reference)
  const [message, setMessage] = useState('')
  const filtered = orders.filter((order) => {
    if (search && !`${order.reference} ${order.customer.name} ${order.customer.email}`.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter === 'pending' ? !['placed', 'processing'].includes(order.status) : statusFilter && order.status !== statusFilter) return false
    if (paymentFilter && order.paymentStatus !== paymentFilter) return false
    if (dateFrom && order.createdAt.slice(0, 10) < dateFrom) return false
    if (dateTo && order.createdAt.slice(0, 10) > dateTo) return false
    return true
  }).sort((a, b) => sort === 'oldest'
    ? a.createdAt.localeCompare(b.createdAt)
    : sort === 'total-high'
      ? b.total - a.total
      : b.createdAt.localeCompare(a.createdAt))
  const orderPageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safeOrderPage = Math.min(page, orderPageCount)
  const pagedOrders = filtered.slice((safeOrderPage - 1) * pageSize, safeOrderPage * pageSize)
  const changeStatus = (order, status) => {
    if (status === 'cancelled' && !window.confirm('Cancel this order and restore its stock? This cannot be undone.')) return
    const result = status === 'cancelled' ? cancelOrder(order.reference) : updateOrderStatus(order.reference, status)
    setMessage(result.message)
    if (result.ok) setSelected(order)
  }
  return (
    <div className={styles.orders}>
      <PageHeading eyebrow="Fulfillment" title="Orders" />
      {message && <p role="status">{message}</p>}
      {!selected && <>
      <FilterControls>
        <TableSearch value={search} onChange={value => { setSearch(value); setPage(1) }} placeholder="Search reference or customer" />
        <Select id="order-status-filter" label="Fulfilment" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }} options={[{ value: '', label: 'All statuses' }, { value: 'pending', label: 'Awaiting fulfilment' }, { value: 'placed', label: 'Placed' }, { value: 'processing', label: 'Processing' }, { value: 'shipped', label: 'Shipped' }, { value: 'delivered', label: 'Delivered' }, { value: 'cancelled', label: 'Cancelled' }]} />
        <Select id="order-payment-filter" label="Payment" value={paymentFilter} onChange={(event) => { setPaymentFilter(event.target.value); setPage(1) }} options={[{ value: '', label: 'All payments' }, { value: 'paid', label: 'Paid' }, { value: 'pending', label: 'Pending' }, { value: 'cancelled', label: 'Cancelled' }]} />
        <Input id="order-date-from" label="Date from" type="date" value={dateFrom} onChange={(event) => { setDateFrom(event.target.value); setPage(1) }} />
        <Input id="order-date-to" label="Date to" type="date" value={dateTo} onChange={(event) => { setDateTo(event.target.value); setPage(1) }} />
        <Select id="order-sort" label="Sort" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1) }} options={[{ value: 'newest', label: 'Newest' }, { value: 'oldest', label: 'Oldest' }, { value: 'total-high', label: 'Highest total' }]} />
      </FilterControls>
      <DataTable
        columns={[
          { key: 'reference', label: 'Reference', render: (value, order) => <button className={styles.reference} onClick={() => setSelected(order)}>{value}<small>{new Date(order.createdAt).toLocaleDateString('en-GB')}</small></button> },
          { key: 'customer', label: 'Customer', render: (_, order) => order.customer.name },
          { key: 'total', label: 'Total', render: (_, order) => naira(order.total) },
          { key: 'paymentStatus', label: 'Payment', render: (_, order) => <StatusBadge status={order.paymentStatus} /> },
          { key: 'status', label: 'Order', render: (_, order) => <StatusBadge status={order.status} /> },
          { key: 'actions', label: 'Actions', render: (_, order) => <ActionMenu label={`Actions for ${order.reference}`} actions={[
            { label: 'View', onClick: () => setSelected(order) },
            ...getAvailableOrderTransitions(order.status).map((status) => ({
              label: status === 'cancelled' ? 'Cancel' : status.charAt(0).toUpperCase() + status.slice(1),
              onClick: () => changeStatus(order, status),
            })),
          ]} /> },
        ]}
        rows={pagedOrders}
      />
      {filtered.length > 0 && <Pagination page={safeOrderPage} totalPages={orderPageCount} onChange={setPage} />}
      </>}
      {selected && <Button variant="secondary" onClick={() => { setReference(null); setMessage('') }}>← All orders</Button>}
      {selected && (
        <div className={styles.detailGrid} style={{ marginTop: '24px' }}>
          <section className={styles.detailCard}>
            <h2>{selected.reference}</h2>
            <p>{new Date(selected.createdAt).toLocaleString('en-GB')}</p>
            <p>{selected.delivery?.optionName} · {selected.delivery?.addressLine1}, {selected.delivery?.city}, {selected.delivery?.state}</p>
            <p>Simulated payment · {selected.paymentMethod} · <StatusBadge status={selected.paymentStatus} /> · {selected.paymentReference}</p>
            <p>{selected.customer.name} · {selected.customer.email} · {selected.customer.phone}</p>
            <div className={styles.orderItems}>
              {selected.items.map((item) => <article className={styles.orderItem} key={`${item.productId}-${item.variantId || 'base'}`}><img src={item.imageUrl} alt="" onError={event => { event.currentTarget.src = "/product-fallback.svg" }} /><div><strong>{item.name}</strong>{item.variantName && <p>{item.variantName}</p>}<span>Qty {item.quantity} × {naira(item.unitPrice)}</span></div><strong>{naira(item.lineTotal)}</strong></article>)}
            </div>
          </section>
          <aside className={styles.detailCard}>
            <h2>Fulfillment</h2>
            <StatusBadge status={selected.status} />
            <dl className={styles.summaryRows}>
              <div><dt>Subtotal</dt><dd>{naira(selected.subtotal)}</dd></div>
              <div><dt>Discount</dt><dd>-{naira(selected.discount)}</dd></div>
              <div><dt>Delivery</dt><dd>{naira(selected.deliveryFee)}</dd></div>
              <div><dt>Total</dt><dd>{naira(selected.total)}</dd></div>
            </dl>
            {getAvailableOrderTransitions(selected.status).length > 0
              ? <select aria-label="Update fulfilment" className={styles.statusSelect} value="" onChange={(event) => event.target.value && changeStatus(selected, event.target.value)}>
                  <option value="">Choose available status</option>
                  {getAvailableOrderTransitions(selected.status).map((status) => <option key={status} value={status}>{status === 'cancelled' ? 'Cancel' : status.charAt(0).toUpperCase() + status.slice(1)}</option>)}
                </select>
              : <p className={styles.fieldError}>No further status changes are available.</p>}
            <Button variant="secondary" onClick={() => window.print()}>Print demonstration receipt</Button>
            <h3>Status history</h3>
            <ol className={styles.timeline}>{selected.timeline.map((entry, index) => <li key={`${entry.status}-${index}`}><strong>{entry.status}</strong><p>{entry.note}</p><small>{new Date(entry.createdAt).toLocaleString('en-GB')}</small></li>)}</ol>
          </aside>
        </div>
      )}
    </div>
  )
}


export default OrdersPage

