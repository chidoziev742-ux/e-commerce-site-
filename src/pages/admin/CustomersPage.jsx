import { Link } from 'react-router-dom'
import { qualifies } from '../../services/businessSummary'
import { useState } from 'react'
import { Button, Drawer } from '../../components/common/CommonComponents'
import { DataTable, FilterControls, PageHeading, TableSearch } from '../../components/admin/AdminComponents'
import { useOrderStore } from '../../stores/orderStore'
import { formatNaira } from '../../utils/format'
import styles from './AdminPages.module.css'
const naira = (value) => formatNaira(value)

export function CustomersPage() {
  const orders = useOrderStore((state) => state.orders)
  const [search, setSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const map = Object.create(null)
  orders.filter(qualifies).sort((a,b) => b.createdAt.localeCompare(a.createdAt)).forEach((order) => {
    const key = order.customer.email.toLowerCase()
    if (!map[key]) map[key] = { id: key, name: order.customer.name, email: order.customer.email, phone: order.customer.phone, orders: [], total: 0 }
    map[key].orders.push(order)
    map[key].total += order.total
  })
  const customers = Object.values(map).filter((customer) => `${customer.name} ${customer.email}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <div>
      <PageHeading eyebrow="Customer records" title="Customers" />
      <FilterControls><TableSearch value={search} onChange={setSearch} placeholder="Search customers" /></FilterControls>
      <DataTable columns={[
        { key: 'name', label: 'Customer' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' },
        { key: 'orderCount', label: 'Orders', render: (_, customer) => customer.orders.length },
        { key: 'total', label: 'Spending', render: (_, customer) => naira(customer.total) },
        { key: 'recent', label: 'Most recent', render: (_, customer) => new Date(customer.orders[0].createdAt).toLocaleDateString('en-NG') },
        { key: 'actions', label: 'Actions', render: (_, customer) => <Button variant="secondary" onClick={() => setSelectedCustomer(customer)}>View</Button> },
      ]} rows={customers} />
      <Drawer open={Boolean(selectedCustomer)} title="Customer details" onClose={() => setSelectedCustomer(null)}>
        {selectedCustomer && (
          <div>
            <h2>{selectedCustomer.name}</h2>
            <p>{selectedCustomer.email}</p>
            <p>{selectedCustomer.phone}</p>
            <p><strong>{selectedCustomer.orders.length}</strong> qualifying orders · <strong>{naira(selectedCustomer.total)}</strong> spent</p>
            <h3>Order history</h3>
            {selectedCustomer.orders.map((order) => (
              <article className={styles.detailCard} key={order.id} style={{ marginBottom: '12px' }}>
                <strong>{order.reference}</strong>
                <p>{naira(order.total)} · {order.status}</p>
                <small>{new Date(order.createdAt).toLocaleDateString("en-GB")}</small><br />
                <Link to={"/admin/orders?order=" + encodeURIComponent(order.reference)}>View order →</Link>
              </article>
            ))}
          </div>
        )}
      </Drawer>
    </div>
  )
}


export default CustomersPage

