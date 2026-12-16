import { useSearchParams } from 'react-router-dom'
import { stockOf } from '../../services/businessSummary'
import { useState } from 'react'
import { Button, Input, Select, Textarea, Pagination } from '../../components/common/CommonComponents'
import { ActionMenu, DataTable, FilterControls, FormSection, ImageUploadPreview, PageHeading, StatusBadge, TableSearch } from '../../components/admin/AdminComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useOrderStore } from '../../stores/orderStore'
import { formatNaira } from '../../utils/format'
import { validStock, validSelections, findDuplicateVariant, normalizeProductAttributes, normalizeProductVariants } from '../../services/adminCorrectionService'
import styles from './AdminPages.module.css'
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const kobo = (value) => Math.round(Number(value || 0) * 100)
const naira = (value) => formatNaira(value)

export function ProductsPage() {
  const products = useCatalogueStore((state) => state.products)
  const setProducts = useCatalogueStore((state) => state.setProducts)
  const categories = useCatalogueStore((state) => state.categories)
  const orders = useOrderStore((state) => state.orders)
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sort, setSort] = useState('name')
  const [page, setPage] = useState(1)
  const pageSize = 10
  const [params] = useSearchParams()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const blank = {
    id: '', name: '', slug: '', categoryId: categories.find(item => item.status !== 'inactive')?.id || '', shortDescription: '',
    description: '', price: '', previousPrice: '', stock: '0', status: 'published',
    featured: false, trending: false, newArrival: false,
    attributes: [
      { id: 'attr-collection', name: 'Collection', type: 'selection', value: 'Signature', variantGenerating: false, options: ['Signature', 'Seasonal'] },
      { id: 'attr-finish', name: 'Finish', type: 'text', value: 'Natural', variantGenerating: false, options: [] },
    ],
    images: [],
    variations: [],
  }

  const [editing, setEditing] = useState(() => params.has('new') ? blank : null)
  const openNew = () => setEditing({ ...blank })
  const openEdit = (product) => setEditing({
    ...blank,
    ...product,
    price: (product.price / 100).toString(),
    previousPrice: product.previousPrice ? (product.previousPrice / 100).toString() : '',
    stock: product.stock.toString(),
    attributes: normalizeProductAttributes(product.attributeDefinitions || product.attributes),
    images: (product.images || []).map((image, index) => ({ ...image, position: index })),
    variations: normalizeProductVariants(product.variations).map((variant) => ({
      ...variant,
      price: variant.price / 100,
    })),
  })

  const updateAttribute = (attributeId, changes) => setEditing({
    ...editing,
    attributes: editing.attributes.map((attribute) => attribute.id === attributeId ? { ...attribute, ...changes } : attribute),
  })
  const addAttribute = () => setEditing({
    ...editing,
    attributes: [...editing.attributes, {
      id: `attr-${Date.now()}`,
      name: '',
      type: 'text',
      value: '',
      variantGenerating: false,
      options: [],
    }],
  })
  const removeAttribute = (attributeId) => setEditing({
    ...editing,
    attributes: editing.attributes.filter((attribute) => attribute.id !== attributeId),
  })
  const updateVariant = (variantId, changes) => setEditing({
    ...editing,
    variations: editing.variations.map((variant) => variant.id === variantId ? { ...variant, ...changes } : variant),
  })
  const addVariant = () => setEditing({
    ...editing,
    variations: [...editing.variations, {
      id: `${slugify(editing.name || 'variant')}-${Date.now()}`,
      name: '',
      price: editing.price || 0,
      stock: 0,
      attributeSelections: {},
    }],
  })
  const removeVariant = (variantId) => setEditing({
    ...editing,
    variations: editing.variations.filter((variant) => variant.id !== variantId),
  })
  const updateImage = (imageId, changes) => setEditing({
    ...editing,
    images: editing.images.map((image) => image.id === imageId ? { ...image, ...changes } : image),
  })
  const addImage = () => setEditing({
    ...editing,
    images: [...editing.images, { id: `image-${Date.now()}`, url: '', alt: `Fictional Elite China Hub ${editing.name}`, position: editing.images.length }],
  })

  const saveProduct = (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    if (!editing.name.trim() || !editing.categoryId) {
      setError('Name and category are required.')
      return
    }
    const slug = editing.slug ? slugify(editing.slug) : slugify(editing.name)
    if (!slug || products.some((product) => product.slug === slug && product.id !== editing.id)) {
      setError('A product with this slug already exists.')
      return
    }
    const price = kobo(editing.price)
    const previousPrice = editing.previousPrice ? kobo(editing.previousPrice) : null
    if (!Number.isFinite(price) || price < 0 || (previousPrice !== null && previousPrice <= price)) {
      setError('Enter a valid current price and previous price.')
      return
    }
    if (!validStock(editing.stock) || editing.variations.some(item => !validStock(item.stock) || !item.name.trim() || item.price === '')) {
      setError('Give every variant a name and price. Stock must be a non-negative whole number.')
      return
    }
    const stock = Number(editing.stock)
    const attributesArray = editing.attributes.map((attribute) => ({
      ...attribute,
      name: String(attribute.name || '').trim(),
      value: String(attribute.value ?? '').trim(),
      options: (attribute.options || []).map(value => value.trim()).filter(Boolean),
    }))
    if (attributesArray.some(attribute => !attribute.name || (attribute.type === 'selection' && (!attribute.options.length || new Set(attribute.options).size !== attribute.options.length)))) {
      setError('Each attribute needs a name and selection attributes need one or more distinct options.')
      return
    }
    if (new Set(attributesArray.map(field => field.name.toLowerCase())).size !== attributesArray.length ||
      !validSelections(editing.variations, attributesArray)) {
      setError('Use unique attribute names and choose a valid option for each variant.')
      return
    }
    const attributes = Object.create(null)
    attributesArray.forEach((attribute) => { attributes[attribute.name] = attribute.type === "selection" ? (attribute.options.includes(attribute.value) ? attribute.value : attribute.options[0]) : attribute.value })
    const images = editing.images.map((image, index) => ({
      id: image.id || `${slug}-image-${index + 1}`,
      url: String(image.url || '').trim(),
      alt: String(image.alt || `Fictional Elite China Hub ${editing.name}`).trim(),
      position: index,
    })).filter((image) => image.url)
    const variations = editing.variations.map((variant, index) => ({
      id: variant.id || `${slug}-variant-${index + 1}`,
      name: String(variant.name || `Variant ${index + 1}`).trim(),
      price: kobo(variant.price),
      stock: Math.max(0, Math.floor(Number(variant.stock) || 0)),
      attributeSelections: attributesArray.some(field => field.variantGenerating)
        ? Object.fromEntries(attributesArray.filter(field => field.variantGenerating).map(field => [field.name, variant.attributeSelections?.[field.name]]))
        : editing.attributeDefinitions ? {} : variant.attributeSelections || {},
    }))
    if (variations.some((variant) => variant.price < 0 || variant.stock < 0)) {
      setError('Variation prices and stock cannot be negative.')
      return
    }
    const duplicateVariant = findDuplicateVariant(variations)
    if (duplicateVariant.duplicate) {
      setError('Variation combinations must be unique.')
      return
    }
    const nextProduct = {
      id: editing.id || `prod-${slug}-${Date.now()}`,
      name: editing.name.trim(),
      slug,
      categoryId: editing.categoryId,
      shortDescription: editing.shortDescription.trim(),
      description: editing.description.trim(),
      price,
      previousPrice,
      stock,
      availability: (variations.length ? variations.some(variant => variant.stock > 0) : stock > 0) ? 'in_stock' : 'out_of_stock',
      status: editing.status,
      featured: Boolean(editing.featured),
      trending: Boolean(editing.trending),
      newArrival: Boolean(editing.newArrival),
      attributes,
      attributeDefinitions: attributesArray,
      variations,
      images: images.length ? images : [{ id: `${slug}-fallback`, url: '/product-fallback.svg', alt: `Fictional Elite China Hub ${editing.name}` }],
      rating: editing.rating ?? 0,
      reviewCount: editing.reviewCount || 0,
      reviews: editing.reviews || [],
      createdAt: editing.createdAt || new Date().toISOString(),
    }
    setProducts(editing.id ? products.map((product) => product.id === editing.id ? nextProduct : product) : [nextProduct, ...products])
    setMessage(editing.id ? 'Product updated.' : 'Product created.')
    setEditing(null)
  }

  const duplicate = (product) => {
    const duplicateId = `${product.id}-copy-${Date.now()}`
    setProducts([{ ...product, id: duplicateId, name: `${product.name} Copy`, slug: `${product.slug}-copy-${Date.now().toString().slice(-5)}`, status: 'draft', availability: 'out_of_stock' }, ...products])
    setMessage('Product duplicated as draft.')
  }

  const archive = (product) => {
    setProducts(products.map((item) => item.id === product.id ? { ...item, status: 'archived', availability: 'out_of_stock' } : item))
    setMessage('Product archived.')
  }

  const filtered = products.filter((product) => {
    if (search && !`${product.name} ${product.slug}`.toLowerCase().includes(search.toLowerCase())) return false
    if (categoryId && product.categoryId !== categoryId) return false
    if (statusFilter && (product.status || 'published') !== statusFilter) return false
    return true
  }).sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price
    if (sort === 'price-high') return b.price - a.price
    if (sort === 'stock') return stockOf(a) - stockOf(b)
    return a.name.localeCompare(b.name)
  })
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  return (
    <div>
      <PageHeading eyebrow="Catalogue" title="Products" action={!editing && <Button onClick={openNew}>Add product</Button>} />
      {message && <p className={styles.message} role="status">{message}</p>}
      {error && <p className={styles.errorMessage} role="alert">{error}</p>}
      {editing && (
        <form className={styles.editor} onSubmit={saveProduct}>
          <h2>{editing.id ? 'Edit product' : 'Create product'}</h2>
          <h3>Product information</h3>
          <div className={styles.gridTwo}>
            <Input autoFocus id="product-name" label="Product name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} required />
            <Input id="product-slug" label="Product URL name" helpText="Leave blank to generate from the name." value={editing.slug} onChange={(event) => setEditing({ ...editing, slug: event.target.value })} />
            <Select id="product-category" label="Category" value={editing.categoryId} onChange={(event) => setEditing({ ...editing, categoryId: event.target.value })} options={categories.filter((category) => (category.status || 'active') === 'active').map((category) => ({ value: category.id, label: category.name }))} />
            <Select id="product-status" label="Publication status" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value })} options={[{ value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }, { value: 'archived', label: 'Archived' }]} />
          </div>
          <h3>Pricing and inventory</h3>
          <div className={styles.gridTwo}>
            <Input id="product-price" label="Current price (NGN)" type="number" min="0" value={editing.price} onChange={(event) => setEditing({ ...editing, price: event.target.value })} required />
            <Input id="product-previous" label="Previous price (NGN)" type="number" min="0" value={editing.previousPrice} onChange={(event) => setEditing({ ...editing, previousPrice: event.target.value })} />
            <Input id="product-stock" label="Base stock" required helpText="When variants exist, their quantities determine availability." type="number" min="0" value={editing.stock} onChange={(event) => setEditing({ ...editing, stock: event.target.value })} />
          </div>
          <div className={styles.gridTwo}>
            <Textarea id="product-short" label="Short description" value={editing.shortDescription} onChange={(event) => setEditing({ ...editing, shortDescription: event.target.value })} />
            <Textarea id="product-description" label="Detailed description" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} />
          </div>
          <FormSection legend="Attributes">
            <p>Describe features such as material or colour. Select “Use for variants” to offer choices.</p>
            {editing.attributes.map((attribute) => (
              <div className={styles.variantRow} key={attribute.id}>
                <Input id={`attribute-name-${attribute.id}`} label="Attribute name" value={attribute.name} onChange={(event) => updateAttribute(attribute.id, { name: event.target.value })} />
                <Select id={`attribute-type-${attribute.id}`} label="Type" value={attribute.type} onChange={(event) => updateAttribute(attribute.id, { type: event.target.value })} options={[{ value: 'text', label: 'Text' }, { value: 'number', label: 'Number' }, { value: 'selection', label: 'Selection' }]} />
                {attribute.type === 'selection'
                  ? <Input id={`attribute-options-${attribute.id}`} label="Options, comma separated" value={(attribute.options || []).join(', ')} onChange={(event) => updateAttribute(attribute.id, { options: event.target.value.split(',').map(item => item.trimStart()) })} />
                  : <Input id={`attribute-value-${attribute.id}`} label="Value" type={attribute.type === 'number' ? 'number' : 'text'} value={attribute.value} onChange={(event) => updateAttribute(attribute.id, { value: event.target.value })} />}
                <label className={styles.checkRow}><input type="checkbox" checked={Boolean(attribute.variantGenerating)} onChange={(event) => updateAttribute(attribute.id, { variantGenerating: event.target.checked })} /> Use for variants</label>
                <Button variant="ghost" type="button" onClick={() => removeAttribute(attribute.id)}>Remove</Button>
              </div>
            ))}
            <Button variant="secondary" type="button" onClick={addAttribute}>Add attribute</Button>
          </FormSection>
          <FormSection legend="Variants">
            <p>Set a price and stock level for each option customers can buy.</p>
            {editing.variations.map((variant) => (
              <div className={styles.variantRow} key={variant.id}>
                <Input id={`variant-name-${variant.id}`} label="Variant name" required value={variant.name} onChange={(event) => updateVariant(variant.id, { name: event.target.value })} />
                <Input id={`variant-price-${variant.id}`} label="Variant price (NGN)" type="number" min="0" value={variant.price} onChange={(event) => updateVariant(variant.id, { price: event.target.value })} />
                <Input id={`variant-stock-${variant.id}`} label="Variant stock" required type="number" min="0" value={variant.stock} onChange={(event) => updateVariant(variant.id, { stock: event.target.value })} />
                {editing.attributes.filter((attribute) => attribute.variantGenerating).map((attribute) => (
                  attribute.type === 'selection'
                    ? <Select key={attribute.id} id={`variant-${variant.id}-${attribute.id}`} label={attribute.name} value={variant.attributeSelections?.[attribute.name] || ''} onChange={(event) => updateVariant(variant.id, { attributeSelections: { ...(variant.attributeSelections || {}), [attribute.name]: event.target.value } })} options={[{ value: '', label: 'Choose an option' }, ...attribute.options.filter(Boolean).map(option => ({ value: option, label: option }))]} />
                    : <Input key={attribute.id} id={`variant-${variant.id}-${attribute.id}`} label={attribute.name} type={attribute.type === 'number' ? 'number' : 'text'} value={variant.attributeSelections?.[attribute.name] || ''} onChange={(event) => updateVariant(variant.id, { attributeSelections: { ...(variant.attributeSelections || {}), [attribute.name]: event.target.value } })} />
                ))}
                <Button variant="ghost" type="button" onClick={() => removeVariant(variant.id)}>Remove</Button>
              </div>
            ))}
            <Button variant="secondary" type="button" onClick={addVariant}>Add variant</Button>
          </FormSection>
          <FormSection legend="Product images">
            <p>The first image appears in search and category listings. Add a description for screen readers.</p>
            {editing.images.map((image, index) => (
              <div className={styles.gridTwo} key={image.id}>
                <Input id={`image-url-${image.id}`} label={`Image ${index + 1} URL`} value={image.url} onChange={(event) => updateImage(image.id, { url: event.target.value })} />
                <Input id={`image-alt-${image.id}`} label="Alternative text" value={image.alt || ''} onChange={(event) => updateImage(image.id, { alt: event.target.value })} />
                {image.url && <ImageUploadPreview src={image.url} label={image.alt || 'Product image preview'} />}
                <div className={styles.formActions}>
                  <Button variant="secondary" type="button" disabled={index === 0} onClick={() => setEditing({ ...editing, images: editing.images.map((item, itemIndex) => itemIndex === index ? editing.images[index - 1] : itemIndex === index - 1 ? editing.images[index] : item) })}>Move up</Button>
                  <Button variant="secondary" type="button" disabled={index === editing.images.length - 1} onClick={() => setEditing({ ...editing, images: editing.images.map((item, itemIndex) => itemIndex === index ? editing.images[index + 1] : itemIndex === index + 1 ? editing.images[index] : item) })}>Move down</Button>
                  <Button variant="ghost" type="button" onClick={() => setEditing({ ...editing, images: editing.images.filter((item) => item.id !== image.id) })}>Remove</Button>
                </div>
              </div>
            ))}
            <Button variant="secondary" type="button" onClick={addImage}>Add image URL</Button>
          </FormSection>
          <h3>Storefront placement</h3>
          <div className={styles.checkRow}>
            <label><input type="checkbox" checked={editing.featured} onChange={(event) => setEditing({ ...editing, featured: event.target.checked })} /> Featured</label>
            <label><input type="checkbox" checked={editing.trending} onChange={(event) => setEditing({ ...editing, trending: event.target.checked })} /> Trending</label>
            <label><input type="checkbox" checked={editing.newArrival} onChange={(event) => setEditing({ ...editing, newArrival: event.target.checked })} /> New arrival</label>
          </div>
          <div className={styles.formActions}>{error && <p>{error}</p>}<Button variant="secondary" type="button" onClick={() => { setEditing(null); setError('') }}>Cancel</Button><Button type="submit">Save product</Button></div>
        </form>
      )}
      {!editing && <>
      <FilterControls>
        <TableSearch value={search} onChange={value => { setSearch(value); setPage(1) }} placeholder="Search products" />
        <Select id="product-category-filter" label="Category" value={categoryId} onChange={(event) => { setCategoryId(event.target.value); setPage(1) }} options={[{ value: '', label: 'All categories' }, ...categories.map((category) => ({ value: category.id, label: category.name }))]} />
        <Select id="product-status-filter" label="Publication" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }} options={[{ value: '', label: 'All statuses' }, { value: 'published', label: 'Published' }, { value: 'draft', label: 'Draft' }, { value: 'archived', label: 'Archived' }]} />
        <Select id="product-sort" label="Sort" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1) }} options={[{ value: 'name', label: 'Name' }, { value: 'price-low', label: 'Price low' }, { value: 'price-high', label: 'Price high' }, { value: 'stock', label: 'Stock low' }]} />
      </FilterControls>
      <DataTable
        columns={[
          { key: 'image', label: 'Product', render: (_, product) => <span className={styles.productCell}><img loading="lazy" onError={event => { event.currentTarget.src = "/product-fallback.svg" }} className={styles.productTableThumb} src={product.images?.[0]?.url || '/product-fallback.svg'} alt="" /> {product.name}</span> },
          { key: 'category', label: 'Category', render: (_, product) => categories.find((category) => category.id === product.categoryId)?.name || 'Unassigned' },
          { key: 'price', label: 'Price', render: (_, product) => naira(product.price) },
          { key: 'stock', label: 'Stock', render: (_, product) => stockOf(product) ? stockOf(product) + ' units' : <StatusBadge status="Out of stock" /> },
          { key: 'status', label: 'Status', render: (_, product) => <StatusBadge status={product.status || 'published'} /> },
          { key: 'actions', label: 'Actions', render: (_, product) => <ActionMenu label={`Actions for ${product.name}`} actions={[
            { label: 'Edit', onClick: () => openEdit(product) },
            { label: 'Duplicate', onClick: () => duplicate(product) },
            { label: product.status === 'archived' ? 'Restore' : 'Publish', onClick: () => setProducts(products.map((item) => item.id === product.id ? { ...item, status: 'published', availability: stockOf(item) > 0 ? 'in_stock' : 'out_of_stock' } : item)) },
            { label: 'Archive', onClick: () => archive(product) },
            { label: 'Delete', onClick: () => {
              const hasHistory = orders.some((order) => order.items.some((item) => item.productId === product.id))
              if (hasHistory) {
                setMessage('This product has historical order references and must be archived instead.')
                return
              }
              if (window.confirm(`Delete ${product.name}?`)) {
                setProducts(products.filter((item) => item.id !== product.id))
                setMessage('Product deleted.')
              }
            } },
          ]} /> },
        ]}
        rows={paged}
      />
      {filtered.length > 0 && <Pagination page={safePage} totalPages={pageCount} onChange={setPage} />}
      </>}
    </div>
  )
}


export default ProductsPage

