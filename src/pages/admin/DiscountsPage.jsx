import { useState } from 'react'
import { Button, Input, Select } from '../../components/common/CommonComponents'
import { ActionMenu, DataTable, PageHeading, StatusBadge } from '../../components/admin/AdminComponents'
import { useDiscountStore } from '../../stores/discountStore'
import { formatNaira } from '../../utils/format'
import styles from './AdminPages.module.css'
const kobo = (value) => Math.round(Number(value || 0) * 100)
const naira = (value) => formatNaira(value)

export function DiscountsPage() {
  const coupons = useDiscountStore((state) => state.coupons)
  const saveCoupon = useDiscountStore((state) => state.saveCoupon)
  const removeCoupon = useDiscountStore((state) => state.removeCoupon)
  const restoreDefaults = useDiscountStore((state) => state.restoreDefaults)
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')
  const blank = { id: '', code: '', name: '', type: 'percentage', value: 10, minimumSubtotal: 0, active: true, expiresAt: '' }
  const save = (event) => {
    event.preventDefault()
    const percentage = editing.type === 'percentage' && (editing.value < 1 || editing.value > 100)
    const fixed = editing.type === 'fixed' && Number(editing.value) < 0
    const invalid = !editing.code.trim() || Number(editing.minimumSubtotal) < 0 || percentage || fixed
    if (invalid) {
      setMessage('Enter a code, valid percentage or non-negative minimum subtotal.')
      return
    }
    const next = {
      ...editing,
      value: editing.type === 'percentage' ? Math.round(Number(editing.value)) : kobo(editing.value),
      minimumSubtotal: kobo(editing.minimumSubtotal),
    }
    const result = saveCoupon(next)
    setMessage(result.message)
    if (result.ok) setEditing(null)
  }
  return (
    <div>
      <PageHeading eyebrow="Promotions" title="Discount coupons" action={<Button onClick={() => setEditing(blank)}>Add coupon</Button>} />
      {message && <p role="status">{message}</p>}
      {editing && <form className={styles.editor} onSubmit={save}>
        <h2>{editing.id ? 'Edit coupon' : 'Create coupon'}</h2>
        <div className={styles.gridTwo}>
          <Input autoFocus id="coupon-code" label="Coupon code" value={editing.code} onChange={(event) => setEditing({ ...editing, code: event.target.value.toUpperCase() })} required />
          <Input id="coupon-name" label="Name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} />
          <Select id="coupon-type" label="Discount type" value={editing.type} onChange={(event) => setEditing({ ...editing, type: event.target.value })} options={[{ value: 'percentage', label: 'Percentage' }, { value: 'fixed', label: 'Fixed NGN amount' }]} />
          <Input id="coupon-value" label={editing.type === 'percentage' ? 'Percentage' : 'Fixed amount (NGN)'} type="number" min="0" required value={editing.value} onChange={(event) => setEditing({ ...editing, value: event.target.value })} />
          <Input id="coupon-minimum" label="Minimum subtotal (NGN)" type="number" min="0" value={editing.minimumSubtotal} onChange={(event) => setEditing({ ...editing, minimumSubtotal: event.target.value })} />
          <Input id="coupon-expiry" label="Optional expiration" type="date" value={editing.expiresAt ? String(editing.expiresAt).slice(0, 10) : ''} onChange={(event) => setEditing({ ...editing, expiresAt: event.target.value })} />
        </div>
        <label className={styles.checkRow}><input type="checkbox" checked={editing.active} onChange={(event) => setEditing({ ...editing, active: event.target.checked })} /> Active</label>
        <div className={styles.formActions}><Button variant="secondary" type="button" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save coupon</Button></div>
      </form>}
      <DataTable columns={[
        { key: 'code', label: 'Code' },
        { key: 'type', label: 'Type' },
        { key: 'value', label: 'Value', render: (_, coupon) => coupon.type === 'percentage' ? `${coupon.value}%` : naira(coupon.value) },
        { key: 'minimumSubtotal', label: 'Minimum', render: (_, coupon) => naira(coupon.minimumSubtotal) },
        { key: 'expiresAt', label: 'Expires', render: value => value ? String(value).slice(0,10) : 'No expiry' },
        { key: 'active', label: 'Status', render: (_, coupon) => <StatusBadge status={coupon.active ? 'active' : 'inactive'} /> },
        { key: 'actions', label: 'Actions', render: (_, coupon) => <ActionMenu label={`Actions for ${coupon.code}`} actions={[{ label: 'Edit', onClick: () => setEditing({ ...coupon, minimumSubtotal: coupon.minimumSubtotal / 100, value: coupon.type === 'percentage' ? coupon.value : coupon.value / 100 }) }, { label: 'Deactivate', onClick: () => saveCoupon({ ...coupon, active: false }) }, { label: 'Delete', onClick: () => { if (window.confirm(`Delete ${coupon.code}?`)) removeCoupon(coupon.id) } }]} /> },
      ]} rows={coupons} />
      <div style={{ marginTop: '16px' }}><Button variant="secondary" onClick={() => window.confirm('Replace all current coupons with demo defaults?') && restoreDefaults()}>Restore demonstration coupons</Button></div>
    </div>
  )
}


export default DiscountsPage

