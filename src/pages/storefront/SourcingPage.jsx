import { Link, useSearchParams } from 'react-router-dom'
import styles from './StorefrontPages.module.css'

const guides = [
  {
    key: 'sourcing', label: 'Product sourcing', title: 'Find the right product',
    intro: 'A specific description makes it easier to compare options from China. Start with the features you need and the ones you can change.',
    example: 'I’m looking for a rechargeable desk fan in white. I need a sample with a USB-C charging port before deciding on a larger order.',
    checklist: ['Product name or reference image', 'Size, material and essential features', 'Sample quantity and target unit price'],
  },
  {
    key: 'procurement', label: 'Procurement', title: 'Compare the full cost',
    intro: 'A unit price is only part of an import budget. Ask which costs are included before comparing offers or committing to an order.',
    example: 'I’m comparing 20 electric kettles for a guesthouse. Please separate product, packaging and freight costs and confirm the plug type.',
    checklist: ['Model, quantity and technical requirements', 'Packaging, inspection and freight costs', 'Destination, delivery terms and applicable duties'],
  },
  {
    key: 'wholesale', label: 'Wholesale', title: 'Plan a bulk order',
    intro: 'Break down the order by model, size or colour. Ask whether the minimum quantity applies to each option or to the whole order.',
    example: 'I’m stocking a homeware shop with 60 desk fans, split evenly between black and white. Can the colours share one minimum order?',
    checklist: ['Units per model, colour or size', 'Minimum quantities and price breaks', 'Carton sizes, labelling and destination'],
  },
]

export default function SourcingPage() {
  const [params] = useSearchParams()
  const guide = guides.find(item => item.key === params.get('topic')) || guides[0]
  return <article>
    <header className={styles.guideHeader}>
      <p className="eyebrow">Buying for your business</p>
      <h1>Sourcing from China</h1>
      <nav aria-label="Buying guides">
        {guides.map(item => <Link key={item.key} to={'/sourcing?topic=' + item.key}
          aria-current={item === guide ? 'page' : 'false'}>{item.label}</Link>)}
      </nav>
    </header>
    <section className={styles.guide} aria-live="polite">
      <div>
        <h2>{guide.title}</h2>
        <p>{guide.intro}</p>
        <h3>What to include</h3>
        <ul>{guide.checklist.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <aside className={styles.story}>
        <p className="eyebrow">Example enquiry</p>
        <blockquote>“{guide.example}”</blockquote>
        <Link to="/contact">Preview an enquiry →</Link>
      </aside>
    </section>
    <p className={styles.demoNotice}>This guide is for demonstration only. Supplier arrangements, pricing, minimum orders and shipping terms are unconfirmed.</p>
  </article>
}
