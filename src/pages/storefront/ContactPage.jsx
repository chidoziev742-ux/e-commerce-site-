import { useState } from 'react'
import { Button, Input, Textarea } from '../../components/common/CommonComponents'
import styles from './StorefrontPages.module.css'

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <article className={styles.infoPage}>
      <p className="eyebrow">Customer care</p>
      <h1>Contact Elite China Hub</h1>
      <p>For sourcing or wholesale enquiries, describe the product, quantity and preferred specifications. Use fictional details only. This preview sends no messages.</p>
      {submitted ? <p role="status" className="status-note">Your message was acknowledged locally. No message was sent.</p> : (
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }} style={{ display: 'grid', gap: '16px', maxWidth: '560px' }}>
          <Input id="demo-name" label="Name" placeholder="Your name" required />
          <Input id="demo-email" label="Email" type="email" placeholder="demo@example.com" required />
          <Textarea id="demo-message" label="Message" placeholder="How can we help?" required />
          <Button type="submit">Preview message</Button>
        </form>
      )}
    </article>
  )
}

export default ContactPage
