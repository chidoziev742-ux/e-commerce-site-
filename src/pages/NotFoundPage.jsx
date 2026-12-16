import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The requested Elite China Hub route does not exist.</p>
      <Link className="button-link" to="/">
        Return to storefront
      </Link>
    </main>
  )
}

export default NotFoundPage
