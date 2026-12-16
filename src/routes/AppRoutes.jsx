import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'

import StorefrontLayout from '../layouts/StorefrontLayout'
import NotFoundPage from '../pages/NotFoundPage'
import { LoadingSpinner } from '../components/common/CommonComponents'
import HomePage from '../pages/storefront/HomePage'

// Design-system preview is development-only and excluded from production routing.
const DesignSystemPreview = import.meta.env.DEV
  ? lazy(() => import('../pages/DesignSystemPreview'))
  : null

// Secondary storefront routes load lazily to keep the first paint light.
const ShopPage = lazy(() => import('../pages/storefront/ShopPage'))
const CategoryPage = lazy(() => import('../pages/storefront/CategoryPage'))
const ProductPage = lazy(() => import('../pages/storefront/ProductPage'))
const WishlistPage = lazy(() => import('../pages/storefront/WishlistPage'))
const CartPage = lazy(() => import('../pages/storefront/CartPage'))
const CheckoutPage = lazy(() => import('../pages/storefront/CheckoutPage'))
const AccountPage = lazy(() => import('../pages/storefront/AccountPage'))
const TrackingPage = lazy(() => import('../pages/storefront/TrackingPage'))
const SourcingPage = lazy(() => import('../pages/storefront/SourcingPage'))
const AboutPage = lazy(() => import('../pages/storefront/AboutPage'))
const ContactPage = lazy(() => import('../pages/storefront/ContactPage'))
const FaqPage = lazy(() => import('../pages/storefront/FaqPage'))
const OrderConfirmationPage = lazy(() => import('../pages/storefront/OrderConfirmationPage'))

// Administration modules, including the reporting charts, load on demand
// so Recharts is never part of the initial storefront bundle.
const AdminLayout = lazy(() => import('../layouts/AdminLayout'))
const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage'))
const DashboardPage = lazy(() => import('../pages/admin/DashboardPage'))
const ProductsPage = lazy(() => import('../pages/admin/ProductsPage'))
const CategoriesPage = lazy(() => import('../pages/admin/CategoriesPage'))
const InventoryPage = lazy(() => import('../pages/admin/InventoryPage'))
const OrdersPage = lazy(() => import('../pages/admin/OrdersPage'))
const CustomersPage = lazy(() => import('../pages/admin/CustomersPage'))
const DiscountsPage = lazy(() => import('../pages/admin/DiscountsPage'))
const DeliveryPage = lazy(() => import('../pages/admin/DeliveryPage'))
const ReportsPage = lazy(() => import('../pages/admin/ReportsPage'))
const SettingsPage = lazy(() => import('../pages/admin/SettingsPage'))

function RouteLoading() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '40vh' }} role="status" aria-live="polite">
      <LoadingSpinner label="Loading page" />
    </div>
  )
}

function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoading />}>
    <Routes>
      {DesignSystemPreview && (
        <Route path="/__design-system" element={<DesignSystemPreview />} />
      )}
      <Route element={<StorefrontLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="track-order" element={<TrackingPage />} />
        <Route path="search" element={<ShopPage />} />
        <Route path="sourcing" element={<SourcingPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="order-confirmation/:reference" element={<OrderConfirmationPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="login" element={<AdminLoginPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="discounts" element={<DiscountsPage />} />
        <Route path="delivery" element={<DeliveryPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </Suspense>
  )
}

export default AppRoutes
