import { Link } from 'react-router-dom'
import { useSettingsStore } from '../../stores/settingsStore'
import styles from './StorefrontPages.module.css'

export default function AboutPage() {
  const settings = useSettingsStore(state => state.settings)
  return <article>
    <section className={styles.homeHero}>
      <div className={styles.heroContent}>
        <p className="eyebrow">About {settings.storeName}</p>
        <h1>{settings.tagline}</h1>
        <p>{settings.storeName} brings retail shopping and product sourcing from China together. Browse goods for your home or prepare a buying enquiry for your business.</p>
        <Link to="/shop">Shop the catalogue →</Link>
      </div>
      <img className={styles.heroImage} src="/images/collection.webp" alt="A selection of homeware, accessories and electronics" />
    </section>
    <section className={styles.infoPage}>
      <h2>Product sourcing</h2>
      <p>Looking for a particular design? A reference image, dimensions and material preferences help narrow the search.</p>
      <h2>Procurement and importation</h2>
      <p>Once a product is identified, the next questions concern specifications, budget, destination and delivery terms.</p>
      <h2>Wholesale</h2>
      <p>For larger orders, consider how many units you need in each size, finish or colour. Pricing, minimum quantities and delivery arrangements remain unconfirmed.</p>
      <Link to="/sourcing">Read the sourcing guide →</Link>
    </section>
  </article>
}
