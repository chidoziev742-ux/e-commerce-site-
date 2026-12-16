import { useMemo, useState } from 'react'
import CatalogueCard from './CatalogueCard'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumb, Button, EmptyState, Pagination } from '../../components/common/CommonComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useWishlistStore } from '../../stores/wishlistStore'
import styles from './StorefrontPages.module.css'

const pageSize = 12

function CategoryPage() {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { categories, products } = useCatalogueStore()
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const wishlistIds = useWishlistStore((state) => state.productIds)
  const category = categories.find((item) => item.slug === slug)
  const [sort, setSort] = useState(searchParams.get('sort') || 'popularity')
  const [page, setPage] = useState(Number(searchParams.get('page') || 1))

  const categoryProducts = useMemo(() => {
    if (!category) return []
    const filtered = products.filter((product) => product.categoryId === category.id && (product.status || 'published') === 'published')
    return [...filtered].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt)
      return b.trending - a.trending || b.rating - a.rating
    })
  }, [category, products, sort])

  if (!category) {
    return <EmptyState title="Category not found" description="The requested category is not in this collection." action={<Link to="/shop"><Button>Browse shop</Button></Link>} />
  }
  if ((category.status || 'active') !== 'active') {
    return <EmptyState title="Category unavailable" description="This category is not currently available." action={<Link to="/shop"><Button>Browse the shop</Button></Link>} />
  }

  const totalPages = Math.max(1, Math.ceil(categoryProducts.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const visible = categoryProducts.slice((safePage - 1) * pageSize, safePage * pageSize)

  const updateSort = (value) => {
    setSort(value)
    setPage(1)
    setSearchParams({ sort: value })
  }

  return (
    <div>
      <Breadcrumb className={styles.breadcrumb} items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: category.name }]} />
      <header className={styles.categoryIntro}>
        <p className="eyebrow">Elite China Hub collection</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </header>
      <div className={styles.resultsMeta}>
        <span>{categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}</span>
        <select className={styles.sortSelect} value={sort} onChange={(event) => updateSort(event.target.value)} aria-label="Sort category products">
          <option value="popularity">Popularity</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="name">Name</option>
          <option value="newest">Newest</option>
        </select>
      </div>
      {visible.length ? (
        <div className={styles.productGrid}>{visible.map((product) => <CatalogueCard key={product.id} product={product} saved={wishlistIds.includes(product.id)} onWishlist={toggleWishlist} />)}</div>
      ) : <EmptyState title="No products in this category" description="Try another category or browse the full collection." />}
      {visible.length > 0 && <div className={styles.pagination}><Pagination page={safePage} totalPages={totalPages} onChange={(next) => { setPage(next); setSearchParams({ sort, page: String(next) }) }} /></div>}
    </div>
  )
}

export default CategoryPage
