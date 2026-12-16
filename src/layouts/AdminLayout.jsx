import { useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, Package, Layers, Boxes, Users, TicketPercent, Truck, ChartColumn, Settings, Menu, PanelLeft, LogOut, Store, CircleUserRound } from 'lucide-react'
import { Drawer, IconButton } from '../components/common/CommonComponents'
import { useAdminSessionStore } from '../stores/adminSessionStore'
import { useSettingsStore } from '../stores/settingsStore'
import { appConfig } from '../config/appConfig'
import styles from './AdminLayout.module.css'

const groups = [
  ['Workspace', [
    ['/admin', 'Overview', LayoutDashboard], ['/admin/orders', 'Orders', ShoppingBag],
    ['/admin/products', 'Products', Package], ['/admin/categories', 'Categories', Layers],
    ['/admin/inventory', 'Inventory', Boxes], ['/admin/customers', 'Customers', Users],
  ]],
  ['Management', [
    ['/admin/discounts', 'Discounts', TicketPercent], ['/admin/delivery', 'Delivery', Truck],
    ['/admin/reports', 'Reports', ChartColumn], ['/admin/settings', 'Settings', Settings],
  ]],
]

function Navigation({ close }) {
  const { storeName, logoUrl } = useSettingsStore(state => state.settings)
  const logout = useAdminSessionStore(state => state.logout)
  const logo = logoUrl || (storeName === appConfig.name && '/images/globe.webp')
  return <div className={styles.navigation}>
    <Link to="/admin" onClick={close} className={styles.brand} aria-label={storeName}>
      {logo ? <img src={logo} alt="" /> : <Store />}
      <span>{storeName}<small>Business Suite</small></span>
    </Link>
    <nav aria-label="Administration">
      {groups.map(([group, links]) => <section key={group}>
        <h2>{group}</h2>
        {links.map(([path, label, Icon]) => <NavLink end key={path} to={path} onClick={close} aria-label={label} title={label}>
          <Icon size={19} aria-hidden="true" /><span>{label}</span>
        </NavLink>)}
      </section>)}
    </nav>
    <button type="button" onClick={logout} title="Sign out" aria-label="Sign out"><LogOut size={19} /><span>Sign out</span></button>
  </div>
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const { authenticated, operator } = useAdminSessionStore()
  const [collapsed, setCollapsed] = useState(false)
  const [open, setOpen] = useState(false)
  if (pathname.replace(/\/$/, '') === '/admin/login') return <main><Outlet /></main>
  if (!authenticated) return <Navigate to="/admin/login" replace />
  const title = groups.flatMap(([, links]) => links).find(([url]) => url === pathname)?.[1]
  return <div className={styles.shell} data-collapsed={collapsed}>
    <aside className={styles.sidebar}><Navigation /></aside>
    <Drawer open={open} title="Navigation" onClose={() => setOpen(false)}>
      <Navigation close={() => setOpen(false)} />
    </Drawer>
    <div className={styles.workspace}>
      <header className={styles.top}>
        <IconButton label="Open navigation" className={styles.mobile} onClick={() => setOpen(true)}><Menu /></IconButton>
        <IconButton label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className={styles.desktop} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}><PanelLeft size={19} /></IconButton>
        <span className={styles.crumb}>Business Suite / <strong>{title}</strong></span>
        <Link to="/"><Store size={17} /> View store</Link>
        <span className={styles.profile}><CircleUserRound size={21} /><span>{operator || 'Demo session'}</span></span>
      </header>
      <main key={pathname} className={styles.main}><Outlet /></main>
    </div>
  </div>
}
