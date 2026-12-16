import { useState } from 'react'
import {
  Badge, Breadcrumb, Button, Card, Checkbox, ConfirmationDialog,
  Container, Drawer, EmptyState, ErrorState, Input, LoadingSpinner,
  Modal, Pagination, QuantitySelector, Radio, RatingDisplay,
  SectionHeading, Select, Skeleton, Textarea, Toast,
} from '../components/common/CommonComponents'
import { ActionMenu, DataTable, FilterControls, FormSection, ImageUploadPreview, PageHeading, StatisticGrid, StatusBadge, TableSearch } from '../components/admin/AdminComponents'
import { CategoryGrid, NewsletterSection, ProductGrid, PromotionalBanner, StorefrontFooter } from '../components/storefront/StorefrontComponents'
import styles from './DesignSystemPreview.module.css'

const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="750"%3E%3Crect width="600" height="750" fill="%23DCCBB9"/%3E%3Ctext x="300" y="360" text-anchor="middle" fill="%2324211F" font-family="Georgia" font-size="34"%3EFictional%3C/text%3E%3Ctext x="300" y="405" text-anchor="middle" fill="%2324211F" font-family="Georgia" font-size="34"%3EElite China Hub Product%3C/text%3E%3C/svg%3E'

const previewProducts = [
  { id: '1', name: 'Solace Linen Dress', price: 48000, previousPrice: 52000, discount: 8, rating: 4.8, reviewCount: 24, available: true, imageUrl: placeholderImage },
  { id: '2', name: 'Sable Day Bag', price: 36500, rating: 4.6, reviewCount: 18, available: true, imageUrl: placeholderImage },
  { id: '3', name: 'Noir Perfume', price: 29900, previousPrice: null, discount: null, rating: 4.9, reviewCount: 31, available: false, imageUrl: placeholderImage },
  { id: '4', name: 'Atelier Candle', price: 18500, rating: 4.7, reviewCount: 12, available: true, imageUrl: placeholderImage },
]

function DesignSystemPreview() {
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const tableRows = [
    { id: 'VEL-10001', customer: 'Ada Demo', total: '₦44,700', status: 'Paid' },
    { id: 'VEL-10002', customer: 'Tobi Demo', total: '₦28,900', status: 'Processing' },
  ]

  return (
    <div className={styles.preview}>
      <header className={styles.previewHeader}>
        <Container className={styles.previewHeaderInner}><strong>Elite China Hub Design Preview</strong><Badge tone="warning">Development only</Badge></Container>
      </header>
      <Container className={styles.previewContent}>
        <section className={styles.section}>
          <SectionHeading eyebrow="Foundation" title="Brand colours" />
          <div className={styles.swatches}>
            {[['Charcoal', '#24211F', '#24211F'], ['Ivory', '#F8F4ED', '#F8F4ED'], ['Muted Gold', '#A58B5D', '#A58B5D'], ['Sand', '#DCCBB9', '#DCCBB9'], ['White', '#FFFFFF', '#FFFFFF']].map(([name, value, background]) => <div key={name} className={styles.swatch} style={{ background, color: name === 'Charcoal' ? '#FFFFFF' : '#24211F' }}><strong>{name}</strong><br />{value}</div>)}
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading eyebrow="Typography" title="Editorial and functional type" />
          <div className={styles.typeShowcase}><h1 className={styles.editorial}>The Quiet Luxury of Everyday Living</h1><h2>Modern collection heading</h2><p>Clean, readable body text for product information, checkout guidance and administration workflows.</p><p className={styles.editorial}>Editorial serif text for selected headings.</p></div>
        </section>

        <section className={styles.section}>
          <SectionHeading eyebrow="Controls" title="Buttons and form components" />
          <div className={styles.controlGrid}>
            <Card><div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="accent">Accent</Button><Button variant="danger">Danger</Button><Button disabled>Disabled</Button></div></Card>
            <Card><div style={{ display: 'grid', gap: '16px' }}><Input id="preview-name" label="Name" placeholder="Fictional customer" helpText="Demonstration field only" /><Textarea id="preview-note" label="Note" placeholder="Add a fictional note" /><Select id="preview-select" label="Category" options={[{ value: 'fashion', label: 'Fashion' }, { value: 'beauty', label: 'Beauty' }]} /><div><Checkbox label="Subscribe" /><Radio name="preview" label="Standard preview" /></div></div></Card>
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading eyebrow="Commerce" title="Cards and status components" action={<Badge tone="info">NGN</Badge>} />
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Preview' }]} />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBlock: '16px' }}><Badge tone="success">In stock</Badge><Badge tone="warning">Low stock</Badge><Badge tone="danger">Out of stock</Badge><StatusBadge status="Paid" /><StatusBadge status="Processing" /><StatusBadge status="Cancelled" /></div>
          <RatingDisplay value={4.8} count={24} />
          <ProductGrid products={previewProducts} />
        </section>

        <section className={styles.section}>
          <SectionHeading eyebrow="Overlays" title="Dialog, drawer and notifications" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}><Button onClick={() => setModalOpen(true)}>Open modal</Button><Button variant="secondary" onClick={() => setDrawerOpen(true)}>Open drawer</Button><Button variant="accent" onClick={() => setToastOpen(true)}>Show toast</Button><Button variant="danger" onClick={() => setConfirmOpen(true)}>Confirm action</Button></div>
          <div style={{ display: 'grid', gap: '16px', marginTop: '16px' }}><LoadingSpinner /><Skeleton height={120} /><EmptyState title="No items yet" description="This is a reusable empty state." /><ErrorState title="Preview unavailable" description="This is a reusable error state." /></div>
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <Pagination page={2} totalPages={5} onChange={() => undefined} />
        </section>

        <section className={styles.section}>
          <SectionHeading eyebrow="Storefront" title="Presentation components" />
          <CategoryGrid categories={[{ id: '1', name: 'Fashion', imageUrl: placeholderImage }, { id: '2', name: 'Beauty', imageUrl: placeholderImage }]} />
          <PromotionalBanner eyebrow="Fictional preview" title="The considered collection" description="Demonstration promotional content." action={<Button variant="accent">Explore preview</Button>} />
          <NewsletterSection />
        </section>

        <section className={styles.section}>
          <SectionHeading eyebrow="Administration" title="Professional data components" />
          <StatisticGrid items={[{ label: 'Sales', value: '₦284k', change: '+12%', tone: 'success' }, { label: 'Orders', value: '48', change: 'Demo', tone: 'info' }, { label: 'Customers', value: '32', change: 'Demo', tone: 'info' }, { label: 'Low stock', value: '5', change: 'Review', tone: 'warning' }]} />
          <FilterControls><TableSearch /><Select id="preview-filter" options={[{ value: 'all', label: 'All statuses' }, { value: 'paid', label: 'Paid' }]} /><Button variant="secondary">Filter</Button></FilterControls>
          <DataTable columns={[{ key: 'id', label: 'Reference' }, { key: 'customer', label: 'Customer' }, { key: 'total', label: 'Total' }, { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> }, { key: 'actions', label: 'Actions', render: (_, row) => <ActionMenu label={`Actions for ${row.id}`} actions={[{ label: 'View preview' }]} /> }]} rows={tableRows} />
          <div className={styles.adminGrid}><FormSection legend="Product image"><ImageUploadPreview src={placeholderImage} /></FormSection><FormSection legend="Product details"><Input id="preview-product-name" label="Name" value="Solace Linen Dress" readOnly /><Input id="preview-sku" label="SKU" value="VEL-DEMO-001" readOnly /></FormSection></div>
        </section>
      </Container>
      <StorefrontFooter />

      <Modal open={modalOpen} title="Preview modal" onClose={() => setModalOpen(false)} footer={<><Button variant="secondary" onClick={() => setModalOpen(false)}>Close</Button><Button onClick={() => setModalOpen(false)}>Done</Button></>}><p>This dialog demonstrates keyboard dismissal and focus behavior.</p></Modal>
      <Drawer open={drawerOpen} title="Preview drawer" onClose={() => setDrawerOpen(false)}><p>Responsive demonstration drawer.</p></Drawer>
      <ConfirmationDialog open={confirmOpen} title="Confirm demonstration" message="This is a visual preview; no record will be changed." confirmLabel="Confirm preview" onConfirm={() => setConfirmOpen(false)} onClose={() => setConfirmOpen(false)} />
      <Toast open={toastOpen} tone="success" message="Demonstration notification" onClose={() => setToastOpen(false)} />
    </div>
  )
}

export default DesignSystemPreview
