import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { useState } from 'react'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { Link, NavLink } from 'react-router-dom'
import { useSettingsStore } from '../../stores/settingsStore'
import { appConfig } from '../../config/appConfig'
import { Badge, Container, IconButton, PriceDisplay, RatingDisplay } from '../common/CommonComponents'
import styles from './StorefrontComponents.module.css'

export function AnnouncementBar({ message = 'New arrivals — discover the latest collection' }) {
  const configuredMessage = useSettingsStore((state) => state.settings.announcement)
  return <div className={styles.announcement} role="region" aria-label="Store announcement"><Container><p>{configuredMessage || message}</p></Container></div>
}

export function BrandLogo({ to = '/' }) {
  const settings = useSettingsStore((state) => state.settings)
  const name = settings.storeName || appConfig.name
  return <Link className={styles.brand} to={to}>
    {settings.logoUrl ? <img src={settings.logoUrl} alt={name} /> : <>
      {name === appConfig.name && <img src="/images/globe.webp" alt="" />}
      {name}
    </>}
  </Link>
}

export function SearchField({ value, onChange, onSubmit }) {
  return (
    <form className={styles.search} role="search" onSubmit={(event) => { event.preventDefault(); onSubmit?.(value) }}>
      <Search className={styles.searchIcon} size={18} aria-hidden="true" />
      <label className="sr-only" htmlFor="store-search">Search products</label>
      <input id="store-search" value={value || ''} onChange={(event) => onChange?.(event.target.value)} type="search" placeholder="Search products" />
    </form>
  )
}

export function StorefrontHeader({ cartCount = 0, wishlistCount = 0, onMenu, searchProps }) {
  const categories = useCatalogueStore(state => state.categories)
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.headerInner}>
          <BrandLogo />
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <NavLink to="/shop">Shop</NavLink>
            <details className={styles.menu} onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
            }} onKeyDown={event => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary').focus()
              }
            }}>
              <summary>Categories <ChevronDown size={15} /></summary>
              <div onClick={event => { event.currentTarget.closest('details').open = false }}>
                {categories.filter(item => !item.status || item.status === 'active').map(item =>
                  <NavLink key={item.id} to={'/category/' + item.slug}>{item.name}</NavLink>)}
              </div>
            </details>
            <NavLink to="/sourcing">Sourcing</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
          <div className={styles.actions}>
            <IconButton label="Open mobile navigation" className={styles.mobileMenu} onClick={onMenu}><Menu size={21} /></IconButton>
            <Link to="/wishlist" className={styles.iconBadge} aria-label={`Wishlist with ${wishlistCount} items`}><span className={styles.actionIcon}><Heart size={21} /></span>{wishlistCount > 0 && <span className={styles.badgeCount}>{wishlistCount}</span>}</Link>
            <Link to="/cart" className={styles.iconBadge} aria-label={`Cart with ${cartCount} items`}><span className={styles.actionIcon}><ShoppingBag size={21} /></span>{cartCount > 0 && <span className={styles.badgeCount}>{cartCount}</span>}</Link>
            <Link to="/account" className={styles.actionIcon} aria-label="Account"><User size={20} /></Link>
          </div>
        </div>
        {searchProps && <SearchField {...searchProps} />}
      </Container>
    </header>
  )
}

export function MobileNavigation({ open, links = [], onClose }) {
  if (!open) return null
  return <nav className={styles.mobileNav} aria-label="Mobile navigation">{links.map((link) => <a key={link.href} href={link.href} onClick={onClose}>{link.label}</a>)}</nav>
}

export function CategoryCard({ name, imageUrl, href = '/shop' }) {
  return <a className={styles.categoryCard} href={href} aria-label={`Browse ${name}`}><img src={imageUrl} alt="" /><span>{name}</span></a>
}

export function CategoryGrid({ categories = [] }) {
  return <div className={styles.categoryGrid}>{categories.map((category) => <CategoryCard key={category.id} {...category} />)}</div>
}

export function ProductCard({ product, onWishlist }) {
  return (
    <article className={styles.productCard}>
      <div className={styles.productImage}>
        <img src={product.imageUrl} alt={product.imageAlt || product.name} />
        {product.discount && <Badge tone="danger">{product.discount}% off</Badge>}
        <IconButton label={`Add ${product.name} to wishlist`} className={styles.wishlistButton} onClick={() => onWishlist?.(product)}><Heart size={18} /></IconButton>
      </div>
      <div className={styles.productDetails}>
        <h3 className={styles.productName}>{product.name}</h3>
        {product.rating != null && <RatingDisplay value={product.rating} count={product.reviewCount} />}
        <PriceDisplay price={product.price} previousPrice={product.previousPrice} />
        <Badge tone={product.available ? 'success' : 'neutral'}>{product.available ? 'In stock' : 'Unavailable'}</Badge>
      </div>
    </article>
  )
}

export function ProductGrid({ products = [], onWishlist }) {
  return <div className={styles.productGrid}>{products.map((product) => <ProductCard key={product.id} product={product} onWishlist={onWishlist} />)}</div>
}

export function PromotionalBanner({ eyebrow, title, description, action }) {
  return <section className={styles.banner}><div className={styles.bannerContent}>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2><p>{description}</p>{action}</div></section>
}

export function NewsletterSection({ onSubmit }) {
  const [submitted, setSubmitted] = useState(false)
  return (
    <section className={styles.newsletter} aria-labelledby="newsletter-title">
      <div><p className="eyebrow">Newsletter preview</p><h2 id="newsletter-title">New finds, in your inbox</h2></div>
      {submitted ? (
        <p role="status" className="status-note">Thank you. This preview signup is local and not sent.</p>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); onSubmit?.() }}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Fictional email only" required />
          <button className="button-link" type="submit">Subscribe</button>
        </form>
      )}
    </section>
  )
}

export function StorefrontFooter() {
  const settings = useSettingsStore((state) => state.settings)
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerInner}>
          <div>
            {settings.storeName === appConfig.name && !settings.logoUrl
              ? <img className={styles.fullLogo} src="/images/elite-china-hub-logo.png" alt={settings.storeName} loading="lazy" />
              : <BrandLogo />}
            <p>{settings.description}</p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <div><strong>Shopping</strong><Link to="/shop">All products</Link><Link to="/wishlist">Wishlist</Link><Link to="/cart">Shopping bag</Link></div>
            <div><strong>Customer care</strong><Link to="/account">My orders</Link><Link to="/track-order">Track order</Link><Link to="/faq">FAQ &amp; policies</Link></div>
            <div><strong>Company</strong><Link to="/about">About us</Link><Link to="/sourcing">Sourcing &amp; wholesale</Link><Link to="/contact">Contact</Link>
              {settings.supportEmail && <span>{settings.supportEmail}</span>}
              {settings.supportPhone && <span>{settings.supportPhone}</span>}
              {settings.socialLinks?.filter(url => /^https?:\/\//i.test(url)).map(url => <a key={url} href={url} rel="noreferrer">{url}</a>)}
            </div>
          </nav>
        </div>
        <small>Store preview · Fictional products and simulated payments</small>
      </Container>
    </footer>
  )
}
