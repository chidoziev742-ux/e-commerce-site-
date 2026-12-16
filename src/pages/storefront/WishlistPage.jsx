import CatalogueCard from './CatalogueCard'
import { Link } from 'react-router-dom'
import { Button, EmptyState } from '../../components/common/CommonComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useWishlistStore } from '../../stores/wishlistStore'
import styles from './StorefrontPages.module.css'

function WishlistPage() {
  const products = useCatalogueStore((state) => state.products)
  const productIds = useWishlistStore((state) => state.productIds)
  const remove = useWishlistStore((state) => state.remove)
  const clear = useWishlistStore((state) => state.clear)
  const categories = useCatalogueStore(state => state.categories)
  const saved = products.filter(product => productIds.includes(product.id)
    && (!product.status || product.status === 'published')
    && categories.some(item => item.id === product.categoryId && (!item.status || item.status === 'active')))

  if (!saved.length) {
    return <EmptyState title="Your wishlist is empty" description="Save products here as you explore the demonstration catalogue." action={<Link to="/shop"><Button>Discover products</Button></Link>} />
  }

  return (
    <div>
      <header className={styles.categoryIntro}><p className="eyebrow">Saved for later</p><h1>My wishlist</h1><p>{saved.length} {saved.length === 1 ? 'item' : 'items'} saved in this browser.</p></header>
      <div className={styles.resultsMeta}><span>Saved products</span><Button variant="secondary" onClick={clear}>Clear wishlist</Button></div>
      <div className={styles.productGrid}>
        {saved.map((product) => (
          <CatalogueCard key={product.id} product={product} saved onWishlist={remove} />
        ))}
      </div>
    </div>
  )
}

export default WishlistPage
