import { useSettingsStore } from '../../stores/settingsStore'
import { Printer } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, EmptyState, SectionHeading } from '../../components/common/CommonComponents'
import { useOrderStore } from '../../stores/orderStore'
import { formatNaira } from '../../utils/format'
import styles from './StorefrontPages.module.css'

function OrderConfirmationPage() {
  const name = useSettingsStore(state => state.settings.storeName)
  const { reference } = useParams()
  const order = useOrderStore((state) => state.orders.find((item) => item.reference === reference))

  if (!order) {
    return <EmptyState title="Order not found" description="This reference is not available in this browser." action={<Link to="/track-order"><Button>Track another order</Button></Link>} />
  }

  return (
    <div className={styles.confirmationPage}>
      <header className={styles.confirmationHeader}>
        <strong>{name} · Receipt</strong>
        <Badge tone="success">Demonstration order placed</Badge>
        <h1>Thank you, {order.customer.name}</h1>
        <p>Your simulated payment was successful. No real money or goods were processed.</p>
        <strong>Reference: {order.reference}</strong>
        <div><Link to="/shop"><Button>Continue shopping</Button></Link><Link to={`/track-order?reference=${encodeURIComponent(order.reference)}&email=${encodeURIComponent(order.customer.email)}`}><Button variant="secondary">Track order</Button></Link><Button variant="ghost" onClick={() => window.print()}><Printer size={18} /> Print receipt</Button></div>
      </header>

      <div className={styles.confirmationLayout}>
        <section>
          <SectionHeading eyebrow="Purchase" title="Purchased products" />
          <div className={styles.confirmationItems}>
            {order.items.map((item) => (
              <article key={`${item.productId}-${item.variantId || 'base'}`}>
                <img src={item.imageUrl} alt={item.name} onError={(event) => { event.currentTarget.src = '/product-fallback.svg' }} />
                <div><strong>{item.name}</strong>{item.variantName && <small>{item.variantName}</small>}<small>Quantity: {item.quantity}</small></div>
                <strong>{formatNaira(item.lineTotal)}</strong>
              </article>
            ))}
          </div>
        </section>
        <aside className={styles.orderSummary}>
          <h2>Order summary</h2>
          <dl className={styles.summaryRows}>
            <div><dt>Subtotal</dt><dd>{formatNaira(order.subtotal)}</dd></div>
            <div><dt>Discount</dt><dd>-{formatNaira(order.discount)}</dd></div>
            <div><dt>Delivery</dt><dd>{formatNaira(order.deliveryFee)}</dd></div>
            <div className={styles.summaryTotal}><dt>Total</dt><dd>{formatNaira(order.total)}</dd></div>
          </dl>
          <p><strong>Payment:</strong> {order.paymentMethod} — simulated success</p>
          <p><strong>Delivery:</strong> {order.delivery.optionName}</p>
          <p>{order.delivery.addressLine1}{order.delivery.addressLine2 ? `, ${order.delivery.addressLine2}` : ''}, {order.delivery.city}, {order.delivery.state}</p>
          <p>Estimated: {order.delivery.estimatedMinDays}–{order.delivery.estimatedMaxDays} working days</p>
        </aside>
      </div>
    </div>
  )
}

export default OrderConfirmationPage
