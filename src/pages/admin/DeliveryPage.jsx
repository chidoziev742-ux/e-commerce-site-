import { useState } from 'react'
import { Button, Input } from '../../components/common/CommonComponents'
import { ActionMenu, DataTable, PageHeading, StatusBadge } from '../../components/admin/AdminComponents'
import { useDeliveryStore } from '../../stores/deliveryStore'
import { formatNaira } from '../../utils/format'
import styles from './AdminPages.module.css'
const kobo = (value) => Math.round(Number(value || 0) * 100)
const naira = (value) => formatNaira(value)

export function DeliveryPage() {
  const options = useDeliveryStore((state) => state.options)
  const saveOption = useDeliveryStore((state) => state.saveOption)
  const removeOption = useDeliveryStore((state) => state.removeOption)
  const restoreDefaults = useDeliveryStore((state) => state.restoreDefaults)
  const [editing, setEditing] = useState(null)
  const [deliveryMessage, setDeliveryMessage] = useState('')
  const blank = { id: '', name: '', regionsText: '', fee: 0, estimatedMinDays: 2, estimatedMaxDays: 5, active: true }
  const save = (event) => {
    event.preventDefault()
    const fee = kobo(editing.fee)
    if (!editing.name.trim() || !editing.regionsText.split(',').some(value => value.trim())) {
      setDeliveryMessage('Enter a method name and at least one region or Nationwide.')
      return
    }
    if (fee < 0) {
      setDeliveryMessage('Delivery fee cannot be negative.')
      return
    }
    if (Number(editing.estimatedMaxDays) < Number(editing.estimatedMinDays)) {
      setDeliveryMessage('Maximum delivery days must not be lower than minimum delivery days.')
      return
    }
    saveOption({
      ...editing,
      name: editing.name.trim(),
      regions: editing.regionsText ? editing.regionsText.split(',').map((item) => item.trim()).filter(Boolean) : [],
      fee,
      estimatedMinDays: Number(editing.estimatedMinDays),
      estimatedMaxDays: Number(editing.estimatedMaxDays),
    })
    setEditing(null)
    setDeliveryMessage('Delivery option saved.')
  }
  return (
    <div>
      <PageHeading eyebrow="Fulfillment" title="Delivery options" action={<Button onClick={() => setEditing(blank)}>Add option</Button>} />
      {deliveryMessage && <p role="status">{deliveryMessage}</p>}
      {editing && <form className={styles.editor} onSubmit={save}>
        <h2>{editing.id ? 'Edit delivery option' : 'Create delivery option'}</h2>
        <div className={styles.gridTwo}>
          <Input autoFocus id="delivery-name" label="Method name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} />
          <Input id="delivery-regions" label="States or regions, comma separated" value={editing.regionsText} onChange={(event) => setEditing({ ...editing, regionsText: event.target.value })} />
          <Input id="delivery-fee" label="Fee (NGN)" type="number" min="0" required value={editing.fee} onChange={(event) => setEditing({ ...editing, fee: event.target.value })} />
          <Input id="delivery-min" label="Minimum working days" type="number" required min="1" value={editing.estimatedMinDays} onChange={(event) => setEditing({ ...editing, estimatedMinDays: event.target.value })} />
          <Input id="delivery-max" label="Maximum working days" type="number" required min="1" value={editing.estimatedMaxDays} onChange={(event) => setEditing({ ...editing, estimatedMaxDays: event.target.value })} />
        </div>
        <label className={styles.checkRow}><input type="checkbox" checked={editing.active} onChange={(event) => setEditing({ ...editing, active: event.target.checked })} /> Active</label>
        <div className={styles.formActions}><Button variant="secondary" type="button" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save option</Button></div>
      </form>}
      <DataTable columns={[
        { key: 'name', label: 'Method' },
        { key: 'regions', label: 'Regions', render: (_, option) => option.regions.join(', ') },
        { key: 'fee', label: 'Charge', render: (_, option) => naira(option.fee) },
        { key: 'period', label: 'Estimate', render: (_, option) => `${option.estimatedMinDays}–${option.estimatedMaxDays} days` },
        { key: 'active', label: 'Status', render: (_, option) => <StatusBadge status={option.active ? 'active' : 'inactive'} /> },
        { key: 'actions', label: 'Actions', render: (_, option) => <ActionMenu label={`Actions for ${option.name}`} actions={[{ label: 'Edit', onClick: () => setEditing({ ...option, fee: option.fee / 100, regionsText: option.regions.join(', ') }) }, { label: 'Deactivate', onClick: () => saveOption({ ...option, active: false }) }, { label: 'Delete', onClick: () => { if (window.confirm(`Delete ${option.name}?`)) removeOption(option.id) } }]} /> },
      ]} rows={options} />
      <div style={{ marginTop: '16px' }}><Button variant="secondary" onClick={() => window.confirm('Replace current delivery methods with demo defaults?') && restoreDefaults()}>Restore demonstration delivery options</Button></div>
    </div>
  )
}


export default DeliveryPage

