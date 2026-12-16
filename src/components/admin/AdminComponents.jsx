import { MoreHorizontal, Search } from 'lucide-react'
import { useState } from 'react'
import { Badge, Card, IconButton, Modal } from '../common/CommonComponents'
import styles from './AdminComponents.module.css'

export function AdminTopNavigation({ title = 'Administration', children }) {
  return <header className={styles.topNav}><strong>{title}</strong><div>{children}</div></header>
}

export function PageHeading({ eyebrow, title, action }) {
  return <header className={styles.pageHeading}><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1></div>{action}</header>
}

export function StatisticCard({ label, value, icon: Icon, change, tone = 'neutral' }) {
  return <Card className={styles.statCard}><span>{Icon && <Icon size={18} />}{label}</span><strong className={styles.statValue}>{value}</strong>{change && <Badge tone={tone}>{change}</Badge>}</Card>
}

export function StatisticGrid({ items = [] }) {
  return <div className={styles.statsGrid}>{items.map((item) => <StatisticCard key={item.label} {...item} />)}</div>
}

export function TableSearch({ value, onChange, placeholder = 'Search records' }) {
  return <label className={styles.searchBox}><Search size={17} /><span className="sr-only">{placeholder}</span><input type="search" className={styles.search} value={value || ''} onChange={(event) => onChange?.(event.target.value)} placeholder={placeholder} /></label>
}

export function FilterControls({ children }) {
  return <div className={styles.toolbar}>{children}</div>
}

export function DataTable({ columns = [], rows = [], rowKey = 'id' }) {
  if (!rows.length) return <div className={styles.empty} role="status"><strong>No records to show</strong><p>Try a different filter or add a record to get started.</p></div>
  return (
    <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Scrollable records">
      <table className={styles.table}>
        <thead><tr>{columns.map((column) => <th key={column.key} scope="col">{column.label}</th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row[rowKey]}>{columns.map((column) => <td key={column.key}>{column.render ? column.render(row[column.key], row) : row[column.key]}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export function StatusBadge({ status }) {
  const normalized = String(status).toLowerCase()
  const tone = ['paid', 'active', 'published', 'delivered', 'in stock'].includes(normalized) ? 'success' : ['placed', 'pending', 'processing', 'draft', 'low', 'low stock'].includes(normalized) ? 'warning' : ['cancelled', 'archived', 'failed', 'out of stock'].includes(normalized) ? 'danger' : normalized === 'shipped' ? 'info' : 'neutral'
  return <Badge tone={tone}>{normalized.charAt(0).toUpperCase() + normalized.slice(1)}</Badge>
}

export function FormSection({ legend, children }) {
  return <fieldset className={styles.formSection}><legend>{legend}</legend>{children}</fieldset>
}

export function ImageUploadPreview({ src, label = 'Fictional image preview' }) {
  return <div className={styles.preview}>{src ? <img src={src} alt={label} onError={event => { event.currentTarget.src = "/product-fallback.svg" }} /> : <span>{label}</span>}</div>
}

export function ActionMenu({ actions = [], label = 'Record actions' }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <IconButton label={label} onClick={() => setOpen(true)} aria-haspopup="dialog"><MoreHorizontal size={20} /></IconButton>
      <Modal open={open} title={label} onClose={() => setOpen(false)}>
        <div className={styles.menuPanel}>{actions.map(action =>
          <button type="button" key={action.label} onClick={() => { setOpen(false); action.onClick?.() }}>{action.label}</button>
        )}</div>
      </Modal>
    </>
  )
}
