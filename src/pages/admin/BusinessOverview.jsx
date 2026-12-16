import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wallet, ShoppingBag, Users, Receipt, Download, ArrowUpRight, ChartNoAxesCombined, PackagePlus } from 'lucide-react'
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Button, Input } from '../../components/common/CommonComponents'
import { PageHeading, StatisticGrid, StatusBadge } from '../../components/admin/AdminComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useInventoryStore } from '../../stores/inventoryStore'
import { useOrderStore } from '../../stores/orderStore'
import { businessSummary, inventorySummary, orderCsv } from '../../services/businessSummary'
import { formatNaira } from '../../utils/format'
import styles from './AdminPages.module.css'

const colors = { placed: '#ab884e', processing: '#766c90', shipped: '#46758d', delivered: '#387361', cancelled: '#aa5442' }
const compact = new Intl.NumberFormat('en-NG', { notation: 'compact', maximumFractionDigits: 1 })
const dayLabel = value => new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

function download(orders) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([orderCsv(orders)], { type: 'text/csv;charset=utf-8' }))
  link.download = 'elite-china-hub-orders.csv'
  link.click()
  URL.revokeObjectURL(link.href)
}

function Ranking({ title, data, report }) {
  return <section className={styles.chartCard}>
    <h2>{title}</h2>
    {data.length ? (report ? data : data.slice(0,5)).map(row => <div className={styles.rank} key={row.name}>
      <span>{row.name}</span><strong>{row.units} sold</strong>
      <meter min="0" max={data[0].units} value={row.units} aria-label={row.name} />
    </div>) : <p>No paid sales in this period.</p>}
  </section>
}

export default function BusinessOverview({ report = false }) {
  const orders = useOrderStore(state => state.orders)
  const { products, categories } = useCatalogueStore()
  const threshold = useInventoryStore(state => state.threshold)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const invalid = from && to && from > to
  const data = businessSummary(orders, from, to)
  const { low, out } = inventorySummary(products, threshold)
  const pending = orders.filter(o => ['placed','processing'].includes(o.status))
  const active = products.filter(p => (p.status || 'published') === 'published' && categories.some(c => c.id === p.categoryId && (c.status || 'active') === 'active'))
  return <>
    <PageHeading eyebrow={report ? 'Performance' : 'Business Suite'} title={report ? 'Sales reports' : 'Overview'} action={report
      ? <Button disabled={Boolean(invalid || !data.filtered.length)} onClick={() => download(data.filtered)}><Download size={17} />Export orders CSV</Button>
      : <Link className="button-link" to="/admin/products?new=1"><PackagePlus size={17} /> Add product</Link>} />
    <div className={styles.dateBar}>
      <Input id="report-from" label="From" type="date" value={from} onChange={event => setFrom(event.target.value)} />
      <Input id="report-to" label="To" type="date" value={to} onChange={event => setTo(event.target.value)} />
      <Button variant="secondary" onClick={() => { setFrom(''); setTo('') }}>All dates</Button>
    </div>
    {invalid ? <p role="alert">Choose an end date on or after the start date.</p> : <>
      <StatisticGrid items={[
        { label: 'Total revenue', value: formatNaira(data.revenue), icon: Wallet, change: data.comparison == null ? data.paidCount + (data.paidCount === 1 ? ' paid order' : ' paid orders') : data.comparison + '% vs prior period' },
        { label: 'Total orders', value: data.filtered.length, icon: ShoppingBag, change: 'All statuses' },
        { label: 'Average order', value: formatNaira(data.average), icon: Receipt, change: 'Per paid order' },
        { label: 'Customers', value: data.customers, icon: Users, change: 'Unique buyers' },
      ]} />
      <p className={styles.note}>Dates use UTC. Revenue includes delivery and excludes cancelled and unpaid orders. {data.discounts} {data.discounts === 1 ? 'paid order used' : 'paid orders used'} a discount.</p>
      <div className={styles.charts}>
        <section className={styles.chartCard}>
          <h2>{data.trend.length === 1 ? 'Revenue by order · ' + dayLabel(data.trend[0].day) : 'Revenue by sales day'}</h2>
          {data.trend.length === 1 ? <div className={styles.salesList}>
            {data.paid.map(order => <Link key={order.id} to={'/admin/orders?order=' + encodeURIComponent(order.reference)}>
              <span>{order.items[0]?.name || order.reference}{order.items.length > 1 && ' + ' + (order.items.length - 1) + ' more'}</span>
              <strong>{formatNaira(order.total)}</strong>
              <small>{order.reference}</small>
              <span className={styles.bar}><span style={{width: (data.revenue ? order.total / data.revenue * 100 : 0) + '%'}} /></span>
            </Link>)}
          </div> : data.trend.length ? <>
            <div className={styles.chartWrap}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.trend} margin={{ top: 14, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#eae5dd" strokeDasharray="4 4" />
                  <XAxis dataKey="day" tickFormatter={dayLabel} tickLine={false} axisLine={false} minTickGap={20} />
                  <YAxis width={70} tickFormatter={value => '₦' + compact.format(value / 100)} axisLine={false} tickLine={false} />
                  <Tooltip formatter={value => [formatNaira(value), 'Revenue']} />
                  <Area isAnimationActive={false} type="linear" dataKey="amount" stroke="#8a692f" strokeWidth={2.5} fill="#e6d4ac" fillOpacity={0.42} dot={{ r: 4, fill: '#8a692f' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <details><summary>Daily totals</summary>{data.trend.map(d => <p key={d.day}>{d.day} · {formatNaira(d.amount)}</p>)}</details>
          </> : <div className={styles.blank}><ChartNoAxesCombined size={34} /><strong>No sales in this period</strong><span>Paid demo orders will appear here.</span><Link to="/shop">Open shop →</Link></div>}
        </section>
        <section className={styles.chartCard}>
          <h2>Order status</h2>
          {data.statuses.length ? <>
            <div className={styles.ring}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart><Pie isAnimationActive={false} data={data.statuses} dataKey="count" nameKey="name" innerRadius="66%" outerRadius="94%">
                  {data.statuses.map(row => <Cell key={row.name} fill={colors[row.name]} />)}
                </Pie><Tooltip /></PieChart>
              </ResponsiveContainer>
              <strong>{data.filtered.length}</strong>
            </div>
            {data.statuses.map(row => <div className={styles.line} key={row.name}><StatusBadge status={row.name} /><strong>{row.count}</strong></div>)}
          </> : <div className={styles.blank}><ShoppingBag size={30} /><strong>No orders yet</strong><span>Order stages will appear after checkout.</span></div>}
        </section>
      </div>
      <section className={styles.operations}>
        <h2>Store activity <small>Current · all dates</small></h2>
        <div>{[['Pending orders',pending.length,'orders?status=pending'],['Active products',active.length,'products'],['Low stock',low.length,'inventory?stock=low'],['Out of stock',out.length,'inventory?stock=out']].map(([label,count,path]) =>
          <Link key={label} to={'/admin/' + path}><span>{label}</span><strong>{count}</strong><ArrowUpRight size={16} /></Link>)}</div>
      </section>
      <div className={styles.dashboardGrid}>
        {!report && <>
          <section className={styles.chartCard}><h2>Recent orders</h2>
            {!data.filtered.length && <p>No orders for the selected dates.</p>}
            {data.filtered.slice(0,5).map(order => <Link className={styles.line} key={order.id} to={'/admin/orders?order=' + encodeURIComponent(order.reference)}>
              <span>{order.customer.name}<small>{order.reference}</small></span><strong>{formatNaira(order.total)}</strong>
            </Link>)}
            <Link to="/admin/orders">Manage orders →</Link>
          </section>
          <section className={styles.chartCard}><h2>Stock alerts</h2>
            {![...out,...low].length && <p>No stock alerts at this threshold.</p>}
            {[...out,...low].slice(0,5).map(product => <div className={styles.line} key={product.id}>{product.name}<StatusBadge status={out.includes(product) ? 'Out of stock' : 'Low stock'} /></div>)}
            <Link to="/admin/inventory">Review inventory →</Link>
          </section>
        </>}
        <Ranking title="Best-selling products" data={data.products} report={report} />
        <Ranking title="Category performance" data={data.categories} report={report} />
      </div>
    </>}
  </>
}
