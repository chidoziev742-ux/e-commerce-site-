import { ArrowRight, Globe2, PackageSearch, ShoppingBag, Boxes } from 'lucide-react'
import CatalogueCard from './CatalogueCard'
import { Link } from 'react-router-dom'
import { SectionHeading } from '../../components/common/CommonComponents'
import { NewsletterSection } from '../../components/storefront/StorefrontComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useWishlistStore } from '../../stores/wishlistStore'
import { useSettingsStore } from '../../stores/settingsStore'
import styles from './StorefrontPages.module.css'

function HomePage() {
  const { categories, products } = useCatalogueStore()
  const activeCategories = categories.filter((category) => (category.status || 'active') === 'active')
  const visibleProducts = products.filter((product) => {
    const category = categories.find((item) => item.id === product.categoryId)
    return category && (category.status || 'active') === 'active' && (product.status || 'published') === 'published'
  })
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const wishlistIds = useWishlistStore((state) => state.productIds)
  const settings = useSettingsStore((state) => state.settings)

  const priority = ['cat-appliances-tools', 'cat-electronics', 'cat-home', 'cat-bags', 'cat-beauty', 'cat-fashion', 'cat-shoes']
  const rank = item => priority.indexOf(item.id) < 0 ? priority.length : priority.indexOf(item.id)
  const ordered = activeCategories.sort((a,b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity) || rank(a) - rank(b))
  const picks = flag => ordered.flatMap(category => visibleProducts.filter(item =>
    item.categoryId === category.id && item[flag] && (flag !== 'newArrival' || !item.featured) && item.availability === 'in_stock'
  ).sort((a,b) => Number(b.images[0].url.startsWith('/')) - Number(a.images[0].url.startsWith('/'))).slice(0,1)).slice(0,4)

  const collections = ['featured', 'newArrival'].map(flag => ({ flag, items: picks(flag) }))

  return (
    <div className={styles.page}>
      <section className={styles.homeHero}>
        <div className={styles.heroContent}>
          <p className="eyebrow">Retail · Sourcing · Wholesale</p>
          <h1>From China<br /><em>to you.</em></h1>
          <p>Shop electronics, appliances and everyday goods from China. Buying for your business? Explore sourcing and wholesale with {settings.storeName}.</p>
          <div className={styles.heroActions}>
            <Link to="/shop">Shop products <ArrowRight size={18} /></Link>
            <Link to="/sourcing">Source a product →</Link>
          </div>
        </div>
        <img className={styles.heroImage} fetchPriority="high" src="/images/china-port.webp" alt="Container ship alongside port cranes at sunset in an illustrated Chinese harbour" />
      </section>
      <div className={styles.highlights}>
        {[
          [ShoppingBag, 'Retail shopping', '/shop'],
          [PackageSearch, 'Product sourcing', '/sourcing'],
          [Globe2, 'Procurement', '/sourcing?topic=procurement'],
          [Boxes, 'Wholesale', '/sourcing?topic=wholesale'],
        ].map(([Icon, label, href]) =>
          <Link key={label} className={styles.highlight} to={href}><Icon size={23} strokeWidth={1.5} />{label}</Link>)}
      </div>
      <section className={styles.section}>
        <SectionHeading eyebrow="Explore the catalogue" title="Shop by category" action={<Link to="/shop">View all →</Link>} />
        <div className={styles.categoryGrid}>
          {ordered.map(category => (
            <Link key={category.id} className={styles.categoryCard} to={'/category/' + category.slug}>
              <img src={category.imageUrl} alt="" loading="lazy" onError={event => { event.currentTarget.src = '/product-fallback.svg' }} />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.trade}>
        <div className={styles.story}>
          <p className="eyebrow">Sourcing for businesses</p>
          <h2>Stocking your shop?</h2>
          <p>Start with a product photo or a list of specifications. For a bulk order, include the quantity per model, packaging preferences and destination.</p>
          <Link to="/sourcing?topic=wholesale">Plan a wholesale enquiry →</Link>
        </div>
        <img src="/images/collection.webp" alt="A sample assortment of electronics, accessories and home goods" loading="lazy" />
      </section>
      {collections.filter(({ items }) => items.length).map(({ flag, items }) => (
          <section key={flag} className={styles.section}>
            <SectionHeading eyebrow={flag === 'featured' ? 'For home and business' : 'Latest additions'} title={flag === 'featured' ? 'Featured products' : 'New arrivals'} action={<Link to={flag === 'featured' ? '/shop?sort=popularity' : '/shop?sort=newest'}>View all →</Link>} />
            <div className={styles.productGrid}>{items.map(product =>
              <CatalogueCard key={product.id} product={product} saved={wishlistIds.includes(product.id)} onWishlist={toggleWishlist} />
            )}</div>
          </section>
      ))}
      <NewsletterSection />
    </div>
  )
}

export default HomePage
