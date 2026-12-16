import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, EmptyState, QuantitySelector } from '../../components/common/CommonComponents'
import { useCartStore } from '../../stores/cartStore'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { getCartDetails, validateCoupon } from '../../services/commerceService'
import { formatNaira } from '../../utils/format'
import styles from './StorefrontPages.module.css'

function CartPage() {
  const navigate = useNavigate()
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const clear = useCartStore((state) => state.clear)
  const products = useCatalogueStore((state) => state.products)
  const categories = useCatalogueStore((state) => state.categories)
  const [couponInput, setCouponInput] = useState('')
  const [appliedCode, setAppliedCode] = useState('')
  const [couponMessage, setCouponMessage] = useState('')

  const details = useMemo(() => getCartDetails(items, products, categories), [items, products, categories])
  const couponResult = validateCoupon(appliedCode, details.subtotal)
  const discount = couponResult.ok ? couponResult.discount : 0

  const applyCoupon = (event) => {
    event.preventDefault()
    const result = validateCoupon(couponInput, details.subtotal)
    if (!result.ok) {
      setCouponMessage(result.message)
      setAppliedCode('')
      return
    }
    setAppliedCode(couponInput.trim().toUpperCase())
    setCouponMessage(`${couponInput.trim().toUpperCase()} applied.`)
  }

  if (!details.lines.length) {
    return <EmptyState title="Your cart is empty" description="Discover the collection and add a product." action={<Link to="/shop"><Button>Continue shopping</Button></Link>} />
  }

  return (
    <div className={styles.cartPage}>
      <header className={styles.categoryIntro}>
        <p className="eyebrow">Shopping cart</p>
        <h1>Your bag</h1>
        <p>{details.quantity} {details.quantity === 1 ? 'item' : 'items'} in your cart.</p>
      </header>
      {details.issues.length > 0 && (
        <div className={styles.cartIssues} role="alert">
          {details.issues.map((issue) => <p key={issue.productId}>{issue.message}</p>)}
        </div>
      )}
      <div className={styles.cartLayout}>
        <section className={styles.cartLines} aria-label="Cart items">
          {details.lines.map((line) => (
            <article className={styles.cartLine} key={`${line.productId}-${line.variantId || 'base'}`}>
              <Link to={`/product/${products.find((product) => product.id === line.productId)?.slug}`}>
                <img src={line.imageUrl} alt={line.imageAlt} onError={(event) => { event.currentTarget.src = '/product-fallback.svg' }} />
              </Link>
              <div className={styles.cartLineDetails}>
                <Link to={`/product/${products.find((product) => product.id === line.productId)?.slug}`}><h2>{line.productName}</h2></Link>
                {line.variantName && <p>Variation: {line.variantName}</p>}
                <strong>{formatNaira(line.unitPrice)} each</strong>
                <QuantitySelector value={line.quantity} min={1} max={line.stock} onChange={(quantity) => setQuantity(line.productId, line.variantId, quantity)} />
                <button className={styles.textAction} type="button" onClick={() => removeItem(line.productId, line.variantId)}>Remove</button>
              </div>
              <strong className={styles.lineTotal}>{formatNaira(line.lineTotal)}</strong>
            </article>
          ))}
          <div className={styles.cartFooterActions}><Link to="/shop"><Button variant="secondary">Continue shopping</Button></Link><Button variant="ghost" onClick={clear}>Clear cart</Button></div>
        </section>
        <aside className={styles.orderSummary}>
          <h2>Order summary</h2>
          <form className={styles.couponForm} onSubmit={applyCoupon}>
            <label htmlFor="coupon">Promo code</label>
            <div><input id="coupon" value={couponInput} onChange={(event) => setCouponInput(event.target.value)} placeholder="WELCOME10" /><Button type="submit" variant="secondary">Apply</Button></div>
            {couponMessage && <p role="status" className={styles.couponMessage}>{couponMessage}</p>}
          </form>
          {appliedCode && <Button variant="ghost" onClick={() => { setAppliedCode(''); setCouponInput(''); setCouponMessage('Coupon removed.') }}>Remove {appliedCode}</Button>}
          <dl className={styles.summaryRows}>
            <div><dt>Subtotal</dt><dd>{formatNaira(details.subtotal)}</dd></div>
            <div><dt>Discount</dt><dd>-{formatNaira(discount)}</dd></div>
            <div><dt>Delivery</dt><dd>Calculated at checkout</dd></div>
            <div className={styles.summaryTotal}><dt>Estimated total</dt><dd>{formatNaira(Math.max(0, details.subtotal - discount))}</dd></div>
          </dl>
          <Button disabled={details.issues.length > 0} onClick={() => navigate(`/checkout${appliedCode ? `?coupon=${encodeURIComponent(appliedCode)}` : ''}`)}>Proceed to checkout</Button>
        </aside>
      </div>
    </div>
  )
}

export default CartPage
