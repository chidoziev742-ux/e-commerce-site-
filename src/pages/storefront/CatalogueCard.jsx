import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Badge, Button } from '../../components/common/CommonComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useCartStore } from '../../stores/cartStore'
import { formatNaira } from '../../utils/format'
import styles from './StorefrontPages.module.css'

export default function CatalogueCard({ product, saved, onWishlist }) {
  const category = useCatalogueStore((state) => state.categories.find((item) => item.id === product.categoryId))
  const addCartItem = useCartStore((state) => state.addItem)
  const [cartMessage, setCartMessage] = useState('')
  const discount = product.previousPrice ? Math.round((1 - product.price / product.previousPrice) * 100) : 0
  return (
    <article className={styles.productCard}>
      <Link className={styles.productLink} to={`/product/${product.slug}`}>
        <div className={styles.productImage}>
          <img src={product.images[0].url} alt={product.images[0].alt} loading="lazy" onError={(event) => { event.currentTarget.src = '/product-fallback.svg' }} />
          {discount > 0 && <Badge className={styles.discount} tone="danger">-{discount}%</Badge>}
        </div>
      </Link>
      <button type="button" aria-label={`${saved ? 'Remove' : 'Add'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} className={`${styles.wishlist} ${saved ? styles.wishlistActive : ''}`} onClick={() => onWishlist(product.id)}>
        <Heart size={19} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
      <div className={styles.productDetails}>
        <span className={styles.meta}>{category?.name}</span>
        <Link className={styles.productLink} to={`/product/${product.slug}`}><h3>{product.name}</h3></Link>
        <div className={styles.meta}><strong>{formatNaira(product.price)}</strong>{product.previousPrice && <del>{formatNaira(product.previousPrice)}</del>}</div>
        <Badge tone={product.availability === 'in_stock' ? 'success' : 'neutral'}>{product.availability === 'in_stock' ? 'In stock' : 'Unavailable'}</Badge>
        {product.variations.length === 0
          ? <Button disabled={product.availability !== 'in_stock'} onClick={() => setCartMessage(addCartItem(product.id).message)}>Add to cart</Button>
          : <Link className={styles.options} to={`/product/${product.slug}`}>Select options →</Link>}
        {cartMessage && <span role="status" className={styles.meta}>{cartMessage}</span>}
      </div>
    </article>
  )
}

