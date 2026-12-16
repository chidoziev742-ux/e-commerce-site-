import { useMemo, useState } from 'react'
import CatalogueCard from './CatalogueCard'
import { useSearchParams } from 'react-router-dom'
import { Button, Drawer, EmptyState, Pagination } from '../../components/common/CommonComponents'
import { useCatalogueStore } from '../../stores/catalogueStore'
import { useWishlistStore } from '../../stores/wishlistStore'
import styles from './StorefrontPages.module.css'

const pageSize = 12

function FilterPanel({ categoryId, setCategoryId, availability, setAvailability, attributeFilter, setAttributeFilter, minPrice, setMinPrice, maxPrice, setMaxPrice, categories, onClear }) {
  return (
    <div className={styles.filterPanel}>
      <fieldset className={styles.filterGroup}>
        <legend>Category</legend>
        <label><input type="radio" name="category" checked={!categoryId} onChange={() => setCategoryId('')} /> All categories</label>
        {categories.map((category) => (
          <label key={category.id}><input type="radio" name="category" checked={categoryId === category.id} onChange={() => setCategoryId(category.id)} /> {category.name}</label>
        ))}
      </fieldset>
      <fieldset className={styles.filterGroup}>
        <legend>Availability</legend>
        <label><input type="radio" name="availability" checked={!availability} onChange={() => setAvailability('')} /> All</label>
        <label><input type="radio" name="availability" checked={availability === 'in_stock'} onChange={() => setAvailability('in_stock')} /> In stock</label>
        <label><input type="radio" name="availability" checked={availability === 'out_of_stock'} onChange={() => setAvailability('out_of_stock')} /> Out of stock</label>
      </fieldset>
      <fieldset className={styles.filterGroup}>
        <legend>Collection</legend>
        <label><input type="radio" name="collection" checked={!attributeFilter} onChange={() => setAttributeFilter('')} /> All collections</label>
        <label><input type="radio" name="collection" checked={attributeFilter === 'Signature'} onChange={() => setAttributeFilter('Signature')} /> Signature</label>
        <label><input type="radio" name="collection" checked={attributeFilter === 'Seasonal'} onChange={() => setAttributeFilter('Seasonal')} /> Seasonal</label>
      </fieldset>
      <fieldset className={styles.filterGroup}>
        <legend>Price in naira</legend>
        <div className={styles.range}>
          <input type="number" min="0" value={minPrice} placeholder="Minimum" onChange={(event) => setMinPrice(event.target.value)} aria-label="Minimum price" />
          <input type="number" min="0" value={maxPrice} placeholder="Maximum" onChange={(event) => setMaxPrice(event.target.value)} aria-label="Maximum price" />
        </div>
      </fieldset>
      <Button variant="secondary" onClick={onClear}>Clear all filters</Button>
    </div>
  )
}

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { categories, products } = useCatalogueStore()
  const activeCategories = categories.filter((category) => (category.status || 'active') === 'active')
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const wishlistIds = useWishlistStore((state) => state.productIds)
  const [mobileFilters, setMobileFilters] = useState(false)
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [categoryId, setCategoryIdState] = useState(searchParams.get('category') || '')
  const [availability, setAvailabilityState] = useState(searchParams.get('availability') || '')
  const [attributeFilter, setAttributeFilterState] = useState(searchParams.get('collection') || '')
  const [minPrice, setMinPriceState] = useState(searchParams.get('min') || '')
  const [maxPrice, setMaxPriceState] = useState(searchParams.get('max') || '')
  const [sort, setSortState] = useState(searchParams.get('sort') || 'newest')
  const [page, setPage] = useState(Number(searchParams.get('page') || 1))

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setSearchParams(next)
  }

  const setCategoryId = (value) => { setCategoryIdState(value); setPage(1); updateParams({ category: value, page: '' }) }
  const setAvailability = (value) => { setAvailabilityState(value); setPage(1); updateParams({ availability: value, page: '' }) }
  const setAttributeFilter = (value) => { setAttributeFilterState(value); setPage(1); updateParams({ collection: value, page: '' }) }
  const setMinPrice = (value) => { setMinPriceState(value); setPage(1); updateParams({ min: value, page: '' }) }
  const setMaxPrice = (value) => { setMaxPriceState(value); setPage(1); updateParams({ max: value, page: '' }) }
  const setSort = (value) => { setSortState(value); setPage(1); updateParams({ sort: value, page: '' }) }

  const clearFilters = () => {
    setCategoryIdState('')
    setAvailabilityState('')
    setAttributeFilterState('')
    setMinPriceState('')
    setMaxPriceState('')
    setPage(1)
    setSearchParams(query ? { q: query } : {})
  }

  const results = useMemo(() => {
    const search = query.trim().toLowerCase()
    let filtered = products.filter((product) => {
      const category = categories.find((item) => item.id === product.categoryId)
      if ((category?.status || 'active') !== 'active') return false
      if ((product.status || 'published') !== 'published') return false
      const attributeText = Object.entries(product.attributes).map(([key, value]) => `${key} ${value}`).join(' ')
      const searchable = `${product.name} ${product.shortDescription} ${product.description} ${category?.name || ''} ${attributeText}`.toLowerCase()
      if (search && !searchable.includes(search)) return false
      if (categoryId && product.categoryId !== categoryId) return false
      if (availability && product.availability !== availability) return false
      if (attributeFilter && product.attributes.Collection !== attributeFilter) return false
      if (minPrice && product.price < Number(minPrice) * 100) return false
      if (maxPrice && product.price > Number(maxPrice) * 100) return false
      return true
    })

    filtered = [...filtered].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt)
      return b.trending - a.trending || b.rating - a.rating
    })
    return filtered
  }, [attributeFilter, availability, categoryId, categories, maxPrice, minPrice, products, query, sort])

  const totalPages = Math.max(1, Math.ceil(results.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const visible = results.slice((safePage - 1) * pageSize, safePage * pageSize)

  const submitSearch = (event) => {
    event.preventDefault()
    setPage(1)
    setQuery(query.trim())
    updateParams({ q: query.trim(), page: '' })
  }

  const filterProps = { categoryId, setCategoryId, availability, setAvailability, attributeFilter, setAttributeFilter, minPrice, setMinPrice, maxPrice, setMaxPrice, categories: activeCategories, onClear: clearFilters }

  return (
    <div>
      <div className={styles.shopHeader}>
        <div>
          <p className="eyebrow">Elite China Hub</p>
          <h1>{query.trim() ? 'Search results' : 'Shop all products'}</h1>
        </div>
        <form className={styles.searchRow} role="search" onSubmit={submitSearch}>
          <label className="sr-only" htmlFor="shop-search">Search products</label>
          <input id="shop-search" type="search" value={query} placeholder="Search products"
            onChange={(event) => {
              const value = event.target.value
              setQuery(value)
              setPage(1)
              if (!value) updateParams({ q: '', page: '' })
            }} />
          <Button type="submit">Search</Button>
        </form>
      </div>
      <div className={styles.shopLayout}>
        <aside className={styles.filters}><FilterPanel {...filterProps} /></aside>
        <section aria-label="Products">
          <div className={styles.resultsMeta}>
            <span role="status">{results.length} {results.length === 1 ? 'product' : 'products'}{query ? ` for “${query}”` : ''}</span>
            <div>
              <Button className={styles.mobileFilterButton} variant="secondary" onClick={() => setMobileFilters(true)}>Filters</Button>
              <label className="sr-only" htmlFor="shop-sort">Sort products</label>
              <select id="shop-sort" className={styles.sortSelect} value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
          {visible.length ? (
            <div className={styles.productGrid}>
              {visible.map((product) => <CatalogueCard key={product.id} product={product} saved={wishlistIds.includes(product.id)} onWishlist={toggleWishlist} />)}
            </div>
          ) : <EmptyState title="No products found" description="Try clearing filters or using a broader search term." action={<Button onClick={clearFilters}>Clear all filters</Button>} />}
          {visible.length > 0 && <div className={styles.pagination}><Pagination page={safePage} totalPages={totalPages} onChange={(next) => { setPage(next); updateParams({ page: String(next) }) }} /></div>}
        </section>
      </div>
      <Drawer open={mobileFilters} title="Filter products" onClose={() => setMobileFilters(false)}><FilterPanel {...filterProps} /></Drawer>
    </div>
  )
}

export default ShopPage
