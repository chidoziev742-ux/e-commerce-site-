import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState, SectionHeading } from '../../components/common/CommonComponents'
import { useOrderStore } from '../../stores/orderStore'
import { formatNaira } from '../../utils/format'
import styles from './StorefrontPages.module.css'

function AccountPage() {
  const orders = useOrderStore((state) => state.orders)

  return (
    <div className={styles.infoPage}>
      <p className="eyebrow">My account</p>
      <h1>My local orders</h1>
      <p>Order history is stored only in this browser. This presentation account is not secure authentication.</p>
      {orders.length === 0 ? (
        <EmptyState title="No orders yet" description="Complete a checkout to begin your local order history." action={<Link to="/shop"><Button>Browse shop</Button></Link>} />
      ) : (
        <section className={styles.section}>
          <SectionHeading eyebrow="Order history" title="Recent orders" />
          <div className={styles.accountOrders}>
            {orders.map((order) => (
              <article key={order.id}>
                <div><strong>{order.reference}</strong><Badge tone="info">{order.status}</Badge></div>
                <p>{new Date(order.createdAt).toLocaleString('en-NG')} · {order.items.length} {order.items.length === 1 ? 'item' : 'items'}</p>
                <strong>{formatNaira(order.total)}</strong>
                <div><Link to={`/order-confirmation/${order.reference}`}><Button variant="secondary">View</Button></Link><Link to={`/track-order?reference=${encodeURIComponent(order.reference)}&email=${encodeURIComponent(order.customer.email)}`}><Button variant="ghost">Track</Button></Link></div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default AccountPage
