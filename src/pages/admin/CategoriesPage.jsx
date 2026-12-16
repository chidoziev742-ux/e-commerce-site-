import { useState } from 'react'
import { Button, Input, Select, Textarea } from '../../components/common/CommonComponents'
import { ActionMenu, DataTable, PageHeading, StatusBadge } from '../../components/admin/AdminComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import styles from './AdminPages.module.css'
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export function CategoriesPage() {
  const categories = useCatalogueStore((state) => state.categories)
  const setCategories = useCatalogueStore((state) => state.setCategories)
  const products = useCatalogueStore((state) => state.products)
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')
  const blank = { id: '', name: '', slug: '', description: '', imageUrl: '', status: 'active', displayOrder: 1, attributesText: '' }
  const save = (event) => {
    event.preventDefault()
    const slug = editing.slug ? slugify(editing.slug) : slugify(editing.name)
    if (!slug || !editing.name.trim() || categories.some((category) => category.slug === slug && category.id !== editing.id)) {
      setMessage('Category name is required and the slug must be unique.')
      return
    }
    const attributeDefinitions = (editing.attributesText || '').split('\n').map((line) => line.trim()).filter(Boolean).map((line, index) => ({ id: `${slug}-attribute-${index + 1}`, name: line, type: 'text', required: false }))
    const next = { ...editing, slug, name: editing.name.trim(), displayOrder: Math.max(1, Number(editing.displayOrder) || 1), attributeDefinitions }
    setCategories(editing.id ? categories.map((category) => category.id === editing.id ? next : category) : [...categories, { ...next, id: `cat-${slug}-${Date.now()}` }])
    setEditing(null)
    setMessage('Category saved.')
  }
  const remove = (category) => {
    if (products.some((product) => product.categoryId === category.id)) {
      setMessage('This category contains products. Reassign products before deletion.')
      return
    }
    if (window.confirm(`Delete category "${category.name}"?`)) {
      setCategories(categories.filter((item) => item.id !== category.id))
      setMessage('Category deleted.')
    }
  }
  return (
    <div>
      <PageHeading eyebrow="Navigation" title="Categories" action={<Button onClick={() => setEditing(blank)}>Add category</Button>} />
      {message && <p role="status">{message}</p>}
      {editing && <form className={styles.editor} onSubmit={save}>
        <h2>{editing.id ? 'Edit category' : 'Create category'}</h2>
        <div className={styles.gridTwo}>
          <Input autoFocus id="category-name" label="Category name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} required />
          <Input id="category-slug" label="Unique slug" value={editing.slug} onChange={(event) => setEditing({ ...editing, slug: event.target.value })} />
          <Textarea id="category-description" label="Description" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} />
          <Input id="category-image" label="Category image URL" value={editing.imageUrl} onChange={(event) => setEditing({ ...editing, imageUrl: event.target.value })} />
          <Input id="category-order" label="Display order" type="number" min="1" value={editing.displayOrder} onChange={(event) => setEditing({ ...editing, displayOrder: event.target.value })} />
          <Select id="category-status" label="Status" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value })} options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} />
          <Textarea id="category-attributes" label="Category attribute names, one per line" value={editing.attributesText ?? (editing.attributeDefinitions || []).map((attribute) => attribute.name).join('\n')} onChange={(event) => setEditing({ ...editing, attributesText: event.target.value })} />
        </div>
        <div className={styles.formActions}><Button variant="secondary" type="button" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save category</Button></div>
      </form>}
      <DataTable
        columns={[
          { key: 'name', label: 'Category', render: (name, category) => <span className={styles.productCell}><img alt="" src={category.imageUrl || '/product-fallback.svg'} onError={event => { event.currentTarget.src = '/product-fallback.svg' }} />{name}</span> },
          { key: 'description', label: 'Description' },
          { key: 'displayOrder', label: 'Order', render: value => value || 'Default' },
          { key: 'products', label: 'Products', render: (_, category) => products.filter((product) => product.categoryId === category.id).length },
          { key: 'status', label: 'Status', render: (_, category) => <StatusBadge status={category.status || 'active'} /> },
          { key: 'actions', label: 'Actions', render: (_, category) => <ActionMenu label={`Actions for ${category.name}`} actions={[{ label: 'Edit', onClick: () => setEditing({ ...blank, ...category, attributesText: (category.attributeDefinitions || []).map(item => item.name).join('\n') }) }, { label: 'Delete', onClick: () => remove(category) }]} /> },
        ]}
        rows={[...categories].sort((a,b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity))}
      />
    </div>
  )
}


export default CategoriesPage

