import { useState } from 'react'
import { Button, ConfirmationDialog, Input, Textarea } from '../../components/common/CommonComponents'
import { PageHeading } from '../../components/admin/AdminComponents'
import { useCartStore } from '../../stores/cartStore'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useDeliveryStore } from '../../stores/deliveryStore'
import { useDiscountStore } from '../../stores/discountStore'
import { defaultSettings, useSettingsStore } from '../../stores/settingsStore'
import { useAdminSessionStore } from '../../stores/adminSessionStore'
import { useInventoryStore } from '../../stores/inventoryStore'
import { useOperationJournalStore } from '../../stores/operationJournalStore'
import { useOrderStore } from '../../stores/orderStore'
import { useWishlistStore } from '../../stores/wishlistStore'
import { categories as defaultCategories, products as defaultProducts } from '../../data/catalogue'
import styles from './AdminPages.module.css'

export function SettingsPage() {
  const settings = useSettingsStore((state) => state.settings)
  const updateSettings = useSettingsStore((state) => state.updateSettings)
  const restoreBranding = useSettingsStore((state) => state.restoreDefaults)
  const clearOrders = useOrderStore((state) => state.clear)
  const clearCart = useCartStore((state) => state.clear)
  const clearWishlist = useWishlistStore((state) => state.clear)
  const clearInventory = useInventoryStore((state) => state.clear)
  const clearOperations = useOperationJournalStore((state) => state.clear)
  const restoreDiscounts = useDiscountStore((state) => state.restoreDefaults)
  const restoreDelivery = useDeliveryStore((state) => state.restoreDefaults)
  const setCatalogueProducts = useCatalogueStore((state) => state.setProducts)
  const setCatalogueCategories = useCatalogueStore((state) => state.setCategories)
  const logout = useAdminSessionStore((state) => state.logout)
  const [draft, setDraft] = useState(settings)
  const [message, setMessage] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const validHex = (value) => /^#[0-9A-F]{6}$/i.test(value)
  const save = (event) => {
    event.preventDefault()
    if (!draft.storeName.trim() || !validHex(draft.primaryColor) || !validHex(draft.accentColor)) {
      setMessage('Store name and six-digit hex colours are required.')
      return
    }
    updateSettings({ ...draft, storeName: draft.storeName.trim() })
    setMessage('Branding and store settings saved.')
  }

  const fullReset = () => {
    setCatalogueProducts(defaultProducts)
    setCatalogueCategories(defaultCategories)
    clearOrders()
    clearCart()
    clearWishlist()
    clearInventory()
    clearOperations()
    restoreDiscounts()
    restoreDelivery()
    restoreBranding()
    setDraft(defaultSettings)
    logout()
    setConfirmReset(false)
    setMessage('Elite China Hub demonstration data reset.')
  }

  const clearOnlyOrders = () => {
    if (window.confirm('Clear orders and checkout history? Stock levels will stay unchanged.')) {
      clearOperations()
      clearOrders()
      setMessage('Demonstration orders cleared.')
    }
  }

  return (
    <div>
      <PageHeading eyebrow="Configuration" title="Store settings" />
      {message && <p role="status">{message}</p>}
      <form className={styles.editor} onSubmit={save}>
        <div className={styles.preview} style={{ borderColor: draft.accentColor }}>
          {(draft.logoUrl || draft.storeName === defaultSettings.storeName) && <img src={draft.logoUrl || '/images/globe.webp'} alt="" />}
          <div><strong>{draft.storeName}</strong><span>{draft.tagline}</span></div>
          <i style={{ background: draft.primaryColor }} /><i style={{ background: draft.accentColor }} />
        </div>
        <h2>Store identity</h2>
        <div className={styles.settingsGrid}>
          <Input id="store-name" label="Store name" value={draft.storeName} onChange={(event) => setDraft({ ...draft, storeName: event.target.value })} />
          <Input id="store-tagline" label="Tagline" value={draft.tagline} onChange={(event) => setDraft({ ...draft, tagline: event.target.value })} />
          <Input id="store-logo" label="Logo URL" value={draft.logoUrl} onChange={(event) => setDraft({ ...draft, logoUrl: event.target.value })} />
          <Input id="store-primary" label="Primary brand colour" type="color" value={draft.primaryColor} onChange={(event) => setDraft({ ...draft, primaryColor: event.target.value })} />
          <Input id="store-accent" label="Accent brand colour" type="color" value={draft.accentColor} onChange={(event) => setDraft({ ...draft, accentColor: event.target.value })} />
        </div>
        <h2>Storefront messages</h2>
        <div className={styles.settingsGrid}>
          <Input id="store-announcement" label="Announcement message" value={draft.announcement} onChange={(event) => setDraft({ ...draft, announcement: event.target.value })} />
          <Textarea id="store-description" label="Store description" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
        </div>
        <h2>Contact and social links</h2>
        <div className={styles.settingsGrid}>
          <Input id="store-email" label="Support email" type="email" value={draft.supportEmail} onChange={(event) => setDraft({ ...draft, supportEmail: event.target.value })} />
          <Input id="store-phone" label="Support phone" value={draft.supportPhone} onChange={(event) => setDraft({ ...draft, supportPhone: event.target.value })} />
          <Textarea id="store-social" label="Social links, one per line" value={(draft.socialLinks || []).join('\n')} onChange={(event) => setDraft({ ...draft, socialLinks: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean) })} />
        </div>
        <div className={styles.formActions}><Button variant="secondary" type="button" onClick={() => { if (!window.confirm('Restore the default identity, colours, messages and contact details?')) return; restoreBranding(); setDraft(defaultSettings); setMessage('Default branding restored.') }}>Restore default branding</Button><Button type="submit">Save settings</Button></div>
      </form>
      <section className={styles.dangerZone}>
        <h2>Demonstration data management</h2>
        <p>These actions affect only this store in this browser. A full reset also removes custom products, coupons, delivery options and branding, then signs you out.</p>
        <div className={styles.resetGrid}>
          <Button variant="secondary" onClick={clearOnlyOrders}>Clear demonstration orders</Button>
          <Button variant="secondary" onClick={() => { if (!window.confirm('Remove all items from the shopping cart?')) return; clearCart(); setMessage('Cart cleared.') }}>Clear cart</Button>
          <Button variant="secondary" onClick={() => { if (!window.confirm('Remove all saved wishlist items?')) return; clearWishlist(); setMessage('Wishlist cleared.') }}>Clear wishlist</Button>
          <Button variant="danger" onClick={() => setConfirmReset(true)}>Restore full demonstration reset</Button>
        </div>
      </section>
      <ConfirmationDialog open={confirmReset} title="Restore full demonstration reset" message="This restores the original catalogue, clears orders, cart, wishlist and inventory history, and restores defaults. It does not remove unrelated browser data." confirmLabel="Reset demonstration" onConfirm={fullReset} onClose={() => setConfirmReset(false)} />
    </div>
  )
}


export default SettingsPage

