import { useCatalogueStore } from '../stores/catalogueStore'
import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnnouncementBar, MobileNavigation, StorefrontHeader, StorefrontFooter } from '../components/storefront/StorefrontComponents'
import { Drawer } from '../components/common/CommonComponents'
import { useCartStore } from '../stores/cartStore'
import { useWishlistStore } from '../stores/wishlistStore'

const storefrontLinks = [
  ['/', 'Home'],
  ['/shop', 'Shop'],
  ['/wishlist', 'Wishlist'],
  ['/cart', 'Cart'],
  ['/account', 'My orders'],
  ['/track-order', 'Track order'],
  ['/sourcing', 'Sourcing & wholesale'],
  ['/about', 'About us'],
  ['/contact', 'Contact'],
  ['/faq', 'FAQ'],
]

function StorefrontLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const categories = useCatalogueStore(state => state.categories)
  const location = useLocation()
  const isCatalogue = ['/shop', '/search'].includes(location.pathname)
  const navigate = useNavigate()
  const cartItems = useCartStore((state) => state.items)
  const wishlistIds = useWishlistStore((state) => state.productIds)
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  return (
    <div className="app-shell">
      <AnnouncementBar />
      <StorefrontHeader
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onMenu={() => setMobileOpen((value) => !value)}
        searchProps={!isCatalogue && {
          value: search,
          onChange: setSearch,
          onSubmit: (value) => navigate(value.trim() ? `/shop?q=${encodeURIComponent(value.trim())}` : '/shop'),
        }}
      />
      <Drawer
        open={mobileOpen}
        title="Navigation"
        onClose={() => setMobileOpen(false)}
      >
        <MobileNavigation
          open
          links={storefrontLinks.map(([href, label]) => ({ href, label })).concat(categories.filter(item => !item.status || item.status === 'active').map(item => ({ href: '/category/' + item.slug, label: item.name })))}
          onClose={() => setMobileOpen(false)}
        />
      </Drawer>
      <main className="main-content">
        <Outlet key={location.pathname + (isCatalogue ? new URLSearchParams(location.search).get('q') : '')} />
      </main>
      <StorefrontFooter />
    </div>
  )
}

export default StorefrontLayout
