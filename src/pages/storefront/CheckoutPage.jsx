import { useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Badge, Button, Card, EmptyState, Input, Select, Textarea } from '../../components/common/CommonComponents'
import { useCartStore } from '../../stores/cartStore'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { getCartDetails, validateCoupon, getDeliveryOptions, calculateDelivery } from '../../services/commerceService'
import { finalizeDemoOrder } from '../../services/orderService'
import { formatNaira } from '../../utils/format'
import styles from './StorefrontPages.module.css'

const nigeriaStates = ['Lagos', 'Ogun', 'Oyo', 'Osun', 'Ondo', 'Ekiti', 'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Nasarawa', 'Niger', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'FCT']

function createCheckoutAttemptId() {
  if (globalThis.crypto?.randomUUID) return `checkout-${globalThis.crypto.randomUUID()}`
  return `checkout-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function CheckoutPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const items = useCartStore((state) => state.items)
  const products = useCatalogueStore((state) => state.products)
  const categories = useCatalogueStore((state) => state.categories)
  const details = useMemo(() => getCartDetails(items, products, categories), [items, products, categories])
  const [couponCode] = useState(searchParams.get('coupon') || '')
  const [processing, setProcessing] = useState(false)
  const processingRef = useRef(false)
  const [errors, setErrors] = useState({})
  const [paymentMethod, setPaymentMethod] = useState('Paystack')
  const [paymentOutcome, setPaymentOutcome] = useState('success')
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '' })
  const [deliveryAddress, setDeliveryAddress] = useState({ addressLine1: '', addressLine2: '', city: '', state: 'Lagos', postalCode: '' })
  const [orderNotes, setOrderNotes] = useState('')
  const checkoutAttemptId = useRef(null)

  const deliveryOptions = useMemo(() => getDeliveryOptions(deliveryAddress.state), [deliveryAddress.state])
  const [deliveryOptionId, setDeliveryOptionId] = useState(deliveryOptions[0]?.id || '')
  const effectiveDeliveryOptionId = deliveryOptions.some((option) => option.id === deliveryOptionId)
    ? deliveryOptionId
    : deliveryOptions[0]?.id || ''
  const delivery = calculateDelivery(deliveryAddress.state, effectiveDeliveryOptionId)
  const coupon = validateCoupon(couponCode, details.subtotal)
  const discount = coupon.ok ? coupon.discount : 0
  const total = Math.max(0, details.subtotal - discount + (delivery?.fee || 0))
  const [reviewedTotal, setReviewedTotal] = useState(total)
  const payableNeedsReview = reviewedTotal !== total

  if (!details.lines.length) {
    return <EmptyState title="Checkout unavailable" description="Your cart is empty or contains no valid items." action={<Button onClick={() => navigate('/shop')}>Browse shop</Button>} />
  }

  const fillDemo = () => {
    setCustomer({ name: 'Ada Demo', email: 'ada.demo@example.com', phone: '+2348000000001' })
    setDeliveryAddress({ addressLine1: '10 Demo Avenue', addressLine2: '', city: 'Ikeja', state: 'Lagos', postalCode: '100001' })
  }

  const validate = () => {
    const next = {}
    if (!customer.name.trim()) next.name = 'Enter a demonstration name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) next.email = 'Enter a valid demo email format.'
    if (!customer.phone.trim()) next.phone = 'Enter a demo phone number.'
    if (!deliveryAddress.addressLine1.trim()) next.addressLine1 = 'Enter a delivery address.'
    if (!deliveryAddress.city.trim()) next.city = 'Enter a city.'
    if (!deliveryAddress.state) next.state = 'Select a state.'
    if (!delivery) next.deliveryOptionId = 'Select an estimated delivery method.'
    if (!paymentMethod) next.paymentMethod = 'Select a simulated payment method.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submitOrder = async (event) => {
    event.preventDefault()
    if (processingRef.current || processing || !validate()) return
    if (payableNeedsReview) {
      setErrors({ payment: 'The payable amount changed. Review the updated order total before confirming.' })
      return
    }
    processingRef.current = true
    setProcessing(true)
    await new Promise((resolve) => window.setTimeout(resolve, 450))
    // A fresh attempt identifier is created for every submission unless the
    // same attempt is being safely resumed, so a failed or cancelled payment
    // can never poison a later retry through the operation journal.
    const storedAttempt = window.sessionStorage.getItem('velora.checkout.attempt')
    const attemptId = storedAttempt && !checkoutAttemptId.current
      ? storedAttempt
      : createCheckoutAttemptId()
    checkoutAttemptId.current = attemptId
    window.sessionStorage.setItem('velora.checkout.attempt', attemptId)
    const result = finalizeDemoOrder({
      customer,
      deliveryAddress,
      deliveryOptionId: delivery.id,
      couponCode,
      paymentMethod,
      paymentOutcome,
      orderNotes,
      checkoutAttemptId: attemptId,
    })
    setProcessing(false)
    processingRef.current = false
    if (result.ok) {
      window.sessionStorage.removeItem('velora.checkout.attempt')
      navigate(`/order-confirmation/${result.order.reference}`, { replace: true })
    } else {
      // Clear the spent attempt so the next submission starts fresh.
      window.sessionStorage.removeItem('velora.checkout.attempt')
      checkoutAttemptId.current = null
      setErrors({ payment: result.message })
    }
  }

  return (
    <form className={styles.checkoutPage} onSubmit={submitOrder} noValidate>
      <header className={styles.categoryIntro}>
        <p className="eyebrow">Simulated checkout</p>
        <h1>Complete your demonstration order</h1>
        <p><strong>Do not enter real personal or payment information.</strong> This prototype does not process payments or deliver products.</p>
        <Button type="button" variant="secondary" onClick={fillDemo}>Fill demo details</Button>
      </header>

      {errors.payment && <div className={styles.cartIssues} role="alert">{errors.payment}</div>}
      <div className={styles.checkoutLayout}>
        <div className={styles.checkoutSections}>
          <Card className={styles.checkoutSection}>
            <h2>1. Customer information</h2>
            <div className={styles.formGrid}>
              <Input id="customer-name" label="Full name" value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} error={errors.name} required />
              <Input id="customer-email" label="Email address" type="email" value={customer.email} onChange={(event) => setCustomer({ ...customer, email: event.target.value })} error={errors.email} required />
              <Input id="customer-phone" label="Phone number" value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} error={errors.phone} required />
            </div>
          </Card>

          <Card className={styles.checkoutSection}>
            <h2>2. Delivery information</h2>
            <div className={styles.formGrid}>
              <Input id="address-line" label="Address" value={deliveryAddress.addressLine1} onChange={(event) => setDeliveryAddress({ ...deliveryAddress, addressLine1: event.target.value })} error={errors.addressLine1} required />
              <Input id="address-line-2" label="Address line 2" value={deliveryAddress.addressLine2} onChange={(event) => setDeliveryAddress({ ...deliveryAddress, addressLine2: event.target.value })} />
              <Input id="city" label="City" value={deliveryAddress.city} onChange={(event) => setDeliveryAddress({ ...deliveryAddress, city: event.target.value })} error={errors.city} required />
              <Select id="state" label="State" value={deliveryAddress.state} onChange={(event) => {
                const nextState = event.target.value
                const nextOptions = getDeliveryOptions(nextState)
                setDeliveryAddress({ ...deliveryAddress, state: nextState })
                setDeliveryOptionId(nextOptions[0]?.id || '')
              }} options={nigeriaStates.map((state) => ({ value: state, label: state }))} error={errors.state} />
              <Input id="postal-code" label="Postal code" value={deliveryAddress.postalCode} onChange={(event) => setDeliveryAddress({ ...deliveryAddress, postalCode: event.target.value })} />
              <Textarea id="order-notes" label="Optional notes" value={orderNotes} onChange={(event) => setOrderNotes(event.target.value)} placeholder="Fictional delivery note" />
            </div>
            <fieldset className={styles.paymentChoices}>
              <legend>Estimated delivery method</legend>
              {deliveryOptions.map((option) => (
                <label key={option.id} className={styles.paymentChoice}>
                  <input type="radio" name="delivery" value={option.id} checked={deliveryOptionId === option.id} onChange={(event) => setDeliveryOptionId(event.target.value)} />
                  <span><strong>{option.name}</strong><small>{option.estimatedMinDays}–{option.estimatedMaxDays} working days · {formatNaira(option.fee)}</small></span>
                </label>
              ))}
            </fieldset>
            {errors.deliveryOptionId && <p className={styles.fieldError}>{errors.deliveryOptionId}</p>}
          </Card>

          <Card className={styles.checkoutSection}>
            <h2>3. Simulated payment</h2>
            <p className={styles.demoNotice}>No real money will move. Do not enter card or bank credentials.</p>
            <fieldset className={styles.paymentChoices}>
              <legend>Payment provider</legend>
              {['Paystack', 'Flutterwave', 'Bank transfer'].map((method) => (
                <label key={method} className={styles.paymentChoice}>
                  <input type="radio" name="payment-method" value={method} checked={paymentMethod === method} onChange={(event) => setPaymentMethod(event.target.value)} />
                  <span><strong>{method}</strong><small>Demonstration simulation only</small></span>
                </label>
              ))}
            </fieldset>
            <label className={styles.outcomeSelect}>Demo outcome
              <select value={paymentOutcome} onChange={(event) => setPaymentOutcome(event.target.value)}>
                <option value="success">Successful payment</option>
                <option value="failed">Failed payment</option>
                <option value="cancelled">Cancelled payment</option>
              </select>
            </label>
          </Card>
        </div>

        <aside className={styles.orderSummary}>
          <h2>4. Order review</h2>
          <div className={styles.checkoutItems}>
            {details.lines.map((line) => (
              <div key={`${line.productId}-${line.variantId || 'base'}`}><span><strong>{line.productName}</strong>{line.variantName && <small>{line.variantName}</small>}<small>Qty {line.quantity}</small></span><strong>{formatNaira(line.lineTotal)}</strong></div>
            ))}
          </div>
          <dl className={styles.summaryRows}>
            <div><dt>Subtotal</dt><dd>{formatNaira(details.subtotal)}</dd></div>
            <div><dt>Discount {coupon.ok && coupon.coupon ? `(${coupon.coupon.code})` : ''}</dt><dd>-{formatNaira(discount)}</dd></div>
            <div><dt>Estimated delivery</dt><dd>{delivery ? formatNaira(delivery.fee) : 'Select state'}</dd></div>
            <div className={styles.summaryTotal}><dt>Total</dt><dd>{formatNaira(total)}</dd></div>
          </dl>
          {payableNeedsReview && <Button type="button" variant="secondary" onClick={() => setReviewedTotal(total)}>Review updated total: {formatNaira(total)}</Button>}
          <Button type="submit" disabled={processing || details.issues.length > 0 || payableNeedsReview}>{processing ? 'Processing demo payment…' : 'Place demonstration order'}</Button>
        </aside>
      </div>
    </form>
  )
}

export default CheckoutPage
