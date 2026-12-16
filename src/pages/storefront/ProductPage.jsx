import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Breadcrumb, Button, EmptyState, QuantitySelector, RatingDisplay, SectionHeading } from '../../components/common/CommonComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useWishlistStore } from '../../stores/wishlistStore'
import { useCartStore } from '../../stores/cartStore'
import { formatNaira } from '../../utils/format'
import styles from './StorefrontPages.module.css'

function ProductPage() {
  const { slug } = useParams()
  const { categories, products } = useCatalogueStore()
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const wishlistIds = useWishlistStore((state) => state.productIds)
  const addCartItem = useCartStore((state) => state.addItem)
  const product = products.find((item) => item.slug === slug)
  const [selectedVariation, setSelectedVariation] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [notice, setNotice] = useState('')

  const category = product ? categories.find((item) => item.id === product.categoryId) : null
  const currentVariation = product?.variations.find((variation) => variation.id === selectedVariation)
  const currentPrice = currentVariation?.price || product?.price
  const stock = currentVariation?.stock ?? product?.stock ?? 0
  const related = product ? products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id && (item.status || "published") === "published").slice(0, 4) : []

  if (!product) {
    return <EmptyState title="Product not found" description="The requested product is unavailable or no longer in the collection." action={<Link to="/shop"><Button>Browse shop</Button></Link>} />
  }
  if ((product.status || 'published') !== 'published') {
    return <EmptyState title="Product unavailable" description="This product is not currently published." action={<Link to="/shop"><Button>Browse shop</Button></Link>} />
  }
  if ((category?.status || 'active') !== 'active') {
    return <EmptyState title="Product unavailable" description="This product belongs to an inactive demonstration category." action={<Link to="/shop"><Button>Browse active shop</Button></Link>} />
  }

  const discount = product.previousPrice ? Math.round((1 - product.price / product.previousPrice) * 100) : 0

  const addToCart = () => {
    if (stock < 1) return
    if (product.variations.length > 0 && !selectedVariation) {
      setNotice('Select a variation before adding this product.')
      return
    }
    const result = addCartItem(product.id, selectedVariation || null, quantity)
    setNotice(result.message)
  }

  return (
    <div>
      <Breadcrumb className={styles.breadcrumb} items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: category?.name || 'Category', href: category ? `/category/${category.slug}` : '/shop' }, { label: product.name }]} />
      <div className={styles.productPage}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}><img key={selectedImage} src={product.images[selectedImage].url.replace('.webp&crop=', '.webp?crop=')} alt={product.images[selectedImage].alt} onError={(event) => { event.currentTarget.src = '/product-fallback.svg' }} /></div>
          <div className={styles.thumbnails}>{product.images.map((image, index) => <button type="button" key={image.id} className={`${styles.thumbnail} ${selectedImage === index ? styles.thumbnailActive : ''}`} aria-label={`View product image ${index + 1}`} aria-pressed={selectedImage === index} onClick={() => setSelectedImage(index)}><img src={image.url.replace('.webp&crop=', '.webp?crop=')} alt="" onError={(event) => { event.currentTarget.src = '/product-fallback.svg' }} /></button>)}</div>
        </div>
        <section className={styles.purchase}>
          <p className="eyebrow">{category?.name}</p>
          <h1>{product.name}</h1>
          {product.reviewCount > 0 && <small>Sample rating <RatingDisplay value={product.rating} count={product.reviewCount} /></small>}
          <div className={styles.priceRow}><strong>{formatNaira(currentPrice)}</strong>{product.previousPrice && <del>{formatNaira(product.previousPrice)}</del>}{discount > 0 && <Badge tone="danger">Save {discount}%</Badge>}</div>
          <p>{product.shortDescription}</p>
          <Badge tone={stock > 0 ? 'success' : 'neutral'}>{stock > 0 ? `${stock} available` : 'Unavailable'}</Badge>
          {product.variations.length > 0 && (
            <div className={styles.variantGroup}>
              <strong>Select size</strong>
              <div className={styles.variantOptions}>
                {product.variations.map((variation) => (
                  <button key={variation.id} type="button" className={`${styles.variantButton} ${selectedVariation === variation.id ? styles.variantActive : ''}`} disabled={variation.stock < 1} aria-pressed={selectedVariation === variation.id} onClick={() => { setSelectedVariation(variation.id); setQuantity(1) }}>{variation.name}{variation.stock < 1 && ' · Sold out'}</button>
                ))}
              </div>
            </div>
          )}
          {product.availability === 'in_stock' && (
            <QuantitySelector value={quantity} min={1} max={Math.max(stock, 1)} onChange={(value) => setQuantity(Math.min(value, Math.max(stock, 1)))} />
          )}
          <div className={styles.purchaseActions}>
            <Button disabled={stock < 1 || (product.variations.length > 0 && !selectedVariation)} onClick={addToCart}>Add to cart</Button>
            <button type="button" aria-label={`${wishlistIds.includes(product.id) ? 'Remove' : 'Add'} ${product.name} ${wishlistIds.includes(product.id) ? 'from' : 'to'} wishlist`} className={`${styles.purchaseWishlist} ${wishlistIds.includes(product.id) ? styles.wishlistActive : ''}`} onClick={() => toggleWishlist(product.id)}><Heart size={19} fill={wishlistIds.includes(product.id) ? 'currentColor' : 'none'} /></button>
          </div>
          <Link className={styles.bulkLink} to="/sourcing?topic=wholesale">Buying in bulk? Read the wholesale guide →</Link>
          {notice && <p role="status" className="status-note">{notice}</p>}
          <div className={styles.specifications}>
            <strong>Product specifications</strong>
            {Object.entries(product.attributes).map(([name, value]) => <div className={styles.specRow} key={name}><span>{name}</span><strong>{value}</strong></div>)}
          </div>
        </section>
      </div>

      <section className={styles.section}>
        <SectionHeading eyebrow="Product details" title="Description" />
        <p>{product.description}</p>
      </section>

      {product.reviews.length > 0 && <section className={styles.section}>
        <SectionHeading eyebrow="Demonstration reviews" title="Customer feedback" />
        <div className={styles.reviewGrid}>{product.reviews.map((review) => <article className={styles.review} key={review.id}><RatingDisplay value={review.rating} /><p>{review.comment}</p><strong>{review.author}</strong></article>)}</div>
      </section>}

      {related.length > 0 && <section className={styles.section}><SectionHeading eyebrow="You may also like" title="Related products" /><RelatedGrid products={related} wishlistIds={wishlistIds} onWishlist={toggleWishlist} /></section>}
    </div>
  )
}

function RelatedGrid({ products, wishlistIds, onWishlist }) {
  return (
    <div className={styles.productGrid}>{products.map((product) => {
      const saved = wishlistIds.includes(product.id)
      return (
        <article className={styles.productCard} key={product.id}>
          <Link className={styles.productLink} to={`/product/${product.slug}`}><div className={styles.productImage}><img src={product.images[0].url} alt={product.images[0].alt} loading="lazy" onError={(event) => { event.currentTarget.src = '/product-fallback.svg' }} /></div></Link>
          <button type="button" aria-label={`${saved ? 'Remove' : 'Add'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} className={`${styles.wishlist} ${saved ? styles.wishlistActive : ''}`} onClick={() => onWishlist(product.id)}><Heart size={19} fill={saved ? 'currentColor' : 'none'} /></button>
          <div className={styles.productDetails}><Link className={styles.productLink} to={`/product/${product.slug}`}><h3>{product.name}</h3></Link><strong>{formatNaira(product.price)}</strong></div>
        </article>
      )
    })}</div>
  )
}

export default ProductPage
