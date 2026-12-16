import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { Button, Input } from '../../components/common/CommonComponents'
import { BrandLogo } from '../../components/storefront/StorefrontComponents'
import { useAdminSessionStore } from '../../stores/adminSessionStore'
import styles from './AdminPages.module.css'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const login = useAdminSessionStore(state => state.login)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async event => {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      await new Promise(resolve => requestAnimationFrame(resolve))
      login('Demo Administrator')
      navigate('/admin', { replace: true })
    } catch {
      setError('Unable to open the demo. Check browser storage and try again.')
      setBusy(false)
    }
  }
  return <div className={styles.loginPage}>
    <div className={styles.loginPhoto} />
    <section className={styles.loginCard}>
      <BrandLogo />
      <p className="eyebrow">Business Suite</p>
      <h1>Welcome back</h1>
      <p>Manage your catalogue, orders and stock in one place.</p>
      <form onSubmit={submit} aria-busy={busy}>
        <Input id="demo-admin-email" label="Demo email" type="email" value="demo.admin@example.com" readOnly />
        <Input id="demo-admin-password" label="Demo password" type="password" value="demo-only" readOnly autoComplete="off" />
        <p className={styles.demoNotice}>Simulated access. Use the prefilled demo account. Changes stay in this browser.</p>
        {error && <p role="alert">{error}</p>}
        <Button type="submit" disabled={busy}>{busy ? 'Opening workspace…' : 'Enter demo administration'} <ArrowRight size={17} /></Button>
      </form>
      <Link to="/"><ArrowLeft size={16} /> Return to store</Link>
    </section>
  </div>
}

export default AdminLoginPage
