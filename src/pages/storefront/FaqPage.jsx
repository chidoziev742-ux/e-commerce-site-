import styles from './StorefrontPages.module.css'

function FaqPage() {
  return (
    <article className={styles.infoPage}>
      <p className="eyebrow">Help</p>
      <h1>Frequently asked questions</h1>
      <div className={styles.faq}>
        <details className={styles.faqItem}><summary>How do sourcing and wholesale work?</summary><p>Start with a product description, specifications and quantity. Minimum orders, pricing, delivery and returns policies are still to be confirmed.</p></details>
        <details className={styles.faqItem} open><summary>Is this a live store?</summary><p>No. This is an Elite China Hub preview with demonstration products and data.</p></details>
        <details className={styles.faqItem}><summary>Can I place a real order?</summary><p>Not at this stage. Checkout simulates payment and delivery. You can find demo receipts in My orders on this browser.</p></details>
        <details className={styles.faqItem}><summary>Does my wishlist persist?</summary><p>Wishlist selections persist in this browser using LocalStorage.</p></details>
        <details className={styles.faqItem}><summary>Are prices live Nigerian Naira prices?</summary><p>No. Prices are realistic fictional examples and are not connected to a commercial catalogue.</p></details>
      </div>
    </article>
  )
}

export default FaqPage
