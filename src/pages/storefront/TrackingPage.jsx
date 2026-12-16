import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Badge, Button, Input } from '../../components/common/CommonComponents'
import { useOrderStore } from '../../stores/orderStore'
import styles from './StorefrontPages.module.css'

const statusLabels = {
  placed: 'Order placed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

function TrackingPage() {
  const [searchParams] = useSearchParams()
  const [reference, setReference] = useState(searchParams.get('reference') || '')
  const [email, setEmail] = useState(searchParams.get('email') || '')
  const [searched, setSearched] = useState(Boolean(searchParams.get('reference') && searchParams.get('email')))
  const [error, setError] = useState('')
  const orders = useOrderStore((state) => state.orders)

  const result = searched ? orders.find((item) =>
    item.reference.toLowerCase() === reference.trim().toLowerCase()
    && item.customer.email.toLowerCase() === email.trim().toLowerCase(),
  ) : null

  const submit = (event) => {
    event.preventDefault()
    setSearched(true)
    const match = orders.find((item) =>
      item.reference.toLowerCase() === reference.trim().toLowerCase()
      && item.customer.email.toLowerCase() === email.trim().toLowerCase(),
    )
    setError(match ? '' : 'No order matched this browser reference and email address.')
  }

  return (
    <div className={styles.infoPage}>
      <p className="eyebrow">Local demonstration</p>
      <h1>Track an order</h1>
      <p>Orders can only be retrieved from this browser. No real shipment or delivery is tracked.</p>
      <form className={styles.trackingForm} onSubmit={submit}>
        <Input id="order-reference" label="Order reference" value={reference} onChange={(event) => setReference(event.target.value)} placeholder="VEL-20261216-XXXXXX" required />
        <Input id="order-email" label="Email address" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ada.demo@example.com" required />
        <Button type="submit">Find demonstration order</Button>
      </form>
      {searched && error && <p className={styles.fieldError} role="alert">{error}</p>}
      {result && (
        <section className={styles.trackingResult}>
          <div><strong>{result.reference}</strong><Badge tone="info">{statusLabels[result.status] || result.status}</Badge></div>
          <ol className={styles.timeline}>
            {result.timeline.map((entry, index) => (
              <li key={`${entry.status}-${index}`}><strong>{statusLabels[entry.status] || entry.status}</strong><span>{new Date(entry.createdAt).toLocaleString('en-NG')}</span><p>{entry.note}</p></li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}

export default TrackingPage
