export const CATALOGUE_VERSION = 1

// Demonstration imagery is stored locally in /public/images (Unsplash License,
// see docs/IMAGE_ATTRIBUTION.md). The perfumes photo was unavailable for
// localization, so that category keeps its remote source with local fallback.
const categoryImageFiles = {
  'cat-fashion': '/images/categories/cat-fashion.webp',
  'cat-beauty': '/images/categories/cat-beauty.webp',
  'cat-bags': '/images/categories/cat-bags.webp',
  'cat-shoes': '/images/categories/cat-shoes.webp',
  'cat-electronics': '/images/categories/cat-electronics.webp',
  'cat-home': '/images/categories/cat-home.webp',
  'cat-perfumes': 'https://images.unsplash.com/photo-1547887538-e3a2c3abf8be?auto=format&fit=crop&w=1200&q=85',
}

export const equipment = {
  id: 'cat-appliances-tools',
  slug: 'appliances-and-tools',
  name: 'Appliances and Tools',
  description: 'Kitchen appliances, portable fans and practical tools for the home or workshop.',
  imageUrl: '/images/products/compact-air-fryer.webp',
}

export const categories = [
  { id: 'cat-fashion', name: 'Fashion and Clothing', slug: 'fashion-and-clothing', description: 'Considered wardrobe staples, elevated everyday pieces and polished seasonal looks.', imageUrl: categoryImageFiles['cat-fashion'] },
  { id: 'cat-beauty', name: 'Beauty and Skincare', slug: 'beauty-and-skincare', description: 'A calm ritual of skincare, cosmetics and everyday beauty essentials.', imageUrl: categoryImageFiles['cat-beauty'] },
  { id: 'cat-bags', name: 'Bags and Accessories', slug: 'bags-and-accessories', description: 'Functional statement pieces for work, weekends and every occasion between.', imageUrl: categoryImageFiles['cat-bags'] },
  { id: 'cat-shoes', name: 'Shoes and Footwear', slug: 'shoes-and-footwear', description: 'Comfortable, refined footwear with a distinctly modern point of view.', imageUrl: categoryImageFiles['cat-shoes'] },
  { id: 'cat-electronics', name: 'Electronics and Gadgets', slug: 'electronics-and-gadgets', description: 'Smart, useful technology selected to simplify everyday living.', imageUrl: categoryImageFiles['cat-electronics'] },
  { id: 'cat-home', name: 'Home and Living', slug: 'home-and-living', description: 'Warm details and practical objects for a home that feels considered.', imageUrl: categoryImageFiles['cat-home'] },
  { id: 'cat-perfumes', name: 'Perfumes and Fragrances', slug: 'perfumes-and-fragrances', description: 'Distinctive scent stories for intimate, memorable daily rituals.', imageUrl: categoryImageFiles['cat-perfumes'] },
  equipment,
]

// Photo IDs whose WebP files could not be retrieved locally keep their remote
// source; every other product image resolves to the localized WebP copy with
// graceful SVG fallback at render time.
const localImages = [
  'photo-1539109136881-3be0616acf4b', 'photo-1551028719-00167b16eac5', 'photo-1595777457583-95e059d581b8', 'photo-1539533018447-63fcce2678e3',
  'photo-1522335789203-aabd1fc54bc9', 'photo-1571781926291-c477ebfd024b', 'photo-1556228578-8c89e6adf883', 'photo-1620916566398-39f1143ab7be', 'photo-1612817288484-6f916006741a',
  'photo-1584917865442-de89df76afd3', 'photo-1548036328-c9fa89d128fa', 'photo-1590874103328-eac38a683ce7',
  'photo-1549298916-b41d501d3772', 'photo-1560769629-975ec94e6a86', 'photo-1600185365483-26d7a4cc7519', 'photo-1608231387042-66d1773070a5', 'photo-1495555961986-6d4c1ecb7be3',
  'photo-1505740420928-5e560c06d30e', 'photo-1523275335684-37898b6baf30', 'photo-1517336714731-489689fd1ca8', 'photo-1593642632823-8f785ba67e45', 'photo-1583394838336-acd977736f90',
  'photo-1586023492125-27b2c045efd7', 'photo-1524758631624-e2822e304c36', 'photo-1555041469-a586c61ea9bc',
  'photo-1594035910387-fea47794261f', 'photo-1592945403244-b3fbafd7f539',
]

const imageIds = {
  'cat-fashion': ['photo-1521572163474-6864f9cf17d4', 'photo-1539109136881-3be0616acf4b', 'photo-1551028719-00167b16eac5', 'photo-1583743814966-8936f37f5a3b', 'photo-1595777457583-95e059d581b8', 'photo-1539533018447-63fcce2678e3'],
  'cat-beauty': ['photo-1596462502278-27bfdc403348', 'photo-1522335789203-aabd1fc54bc9', 'photo-1571781926291-c477ebfd024b', 'photo-1556228578-8c89e6adf883', 'photo-1620916566398-39f1143ab7be', 'photo-1612817288484-6f916006741a'],
  'cat-bags': ['photo-1553062407-98eeb64c6a62', 'photo-1584917865442-de89df76afd3', 'photo-1594223270402-1a5c6d31d2c9', 'photo-1548036328-c9fa89d128fa', 'photo-1566150937-8b6fb9eb4c7a', 'photo-1590874103328-eac38a683ce7'],
  'cat-shoes': ['photo-1542291026-7eec264c27ff', 'photo-1549298916-b41d501d3772', 'photo-1560769629-975ec94e6a86', 'photo-1600185365483-26d7a4cc7519', 'photo-1608231387042-66d1773070a5', 'photo-1495555961986-6d4c1ecb7be3'],
  'cat-electronics': ['photo-1505740420928-5e560c06d30e', 'photo-1523275335684-37898b6baf30', 'photo-1517336714731-489689fd1ca8', 'photo-1593642632823-8f785ba67e45', 'photo-1572569511254-d8f925fe2c1b', 'photo-1583394838336-acd977736f90'],
  'cat-home': ['photo-1618221195710-dd6b41faaea6', 'photo-1586023492125-27b2c045efd7', 'photo-1493663284031-b7e3aefcae8', 'photo-1524758631624-e2822e304c36', 'photo-1555041469-a586c61ea9bc', 'photo-1484101403633-562f891dc69a'],
  'cat-perfumes': ['photo-1547887538-e3a2c3abf8be', 'photo-1594035910387-fea47794261f', 'photo-1615634260167-c8cd1936d5f6', 'photo-1595425959637-1bd65a96c9cf', 'photo-1592945403244-b3fbafd7f539', 'photo-1588401143910-e94c6cfb7f7f'],
}

const productImageUrl = (photoId) => localImages.includes(photoId)
  ? `/images/products/${photoId}.webp`
  : `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&q=82`

const catalogueNames = {
  'cat-fashion': ['Solace Linen Dress', 'Atelier Cotton Shirt', 'Marais Pleated Trouser', 'No. 8 Structured Blazer', 'Ecru Everyday Knit', 'Mara Weekend Co-ord'],
  'cat-beauty': ['Velora Cloud Cleanser', 'Lumière Day Serum', 'Silk Petal Moisturiser', 'Dawn Sculpt Lip Colour', 'Noir Lash Mascara', 'Soirée Glow Palette'],
  'cat-bags': ['Sable Day Tote', 'Amina Mini Crossbody', 'Lagos Structured Handbag', 'Sandstone Shoulder Bag', 'Cove Leather Backpack', 'Halcyon Weekend Holdall'],
  'cat-shoes': ['Marina Leather Sandal', 'Studio Court Trainer', 'Arc Everyday Loafer', 'Tide Sole Mule', 'Noma Suede Boot', 'Pointe Evening Heel'],
  'cat-electronics': ['Sonic Mini Headphones', 'Tide Smartwatch', 'Focus Desk Speaker', 'Nomad Portable Charger', 'Orbit Wireless Earbuds', 'Aura Compact Projector'],
  'cat-home': ['Halo Ceramic Vase', 'Savanna Linen Cushion', 'Luma Table Lamp', 'Dune Woven Throw', 'Forma Serving Set', 'Cedar Reed Diffuser'],
  'cat-perfumes': ['Sable Oud Eau de Parfum', 'Ivoire Bloom Eau de Parfum', 'Kora Amber Eau de Parfum', 'Sunday Linen Mist', 'Nero Wood Eau de Parfum', 'Rose Solstice Eau de Parfum'],
}

const descriptions = {
  'cat-fashion': ['A refined silhouette designed for effortless everyday dressing.', 'Soft tailoring and considered proportions for a polished modern wardrobe.'],
  'cat-beauty': ['A thoughtful beauty essential created for a calm daily ritual.', 'Balanced textures and flattering finishes for easy, considered use.'],
  'cat-bags': ['A practical statement piece with an elegant, understated finish.', 'Organised interior details and a versatile shape for every schedule.'],
  'cat-shoes': ['Comfort-led design with a clean silhouette for everyday wear.', 'A polished sole and refined finish for work or weekend styling.'],
  'cat-electronics': ['A compact everyday essential designed for reliable modern convenience.', 'Simple controls, considered portability and a refined finish.'],
  'cat-home': ['An expressive detail selected to bring warmth and intention to a space.', 'A tactile everyday object with a calm, contemporary character.'],
  'cat-perfumes': ['A distinctive fictional fragrance with a warm, memorable impression.', 'Layered notes designed for quiet confidence and lasting presence.'],
}

const priceRanges = {
  'cat-fashion': [28000, 96000],
  'cat-beauty': [14500, 52000],
  'cat-bags': [42000, 145000],
  'cat-shoes': [35000, 98000],
  'cat-electronics': [28000, 420000],
  'cat-home': [18000, 125000],
  'cat-perfumes': [22000, 78000],
}

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const categoryData = Object.entries(catalogueNames).map(([categoryId, names]) => {
  const [minimum, maximum] = priceRanges[categoryId]
  return names.map((name, index) => {
    const price = minimum + ((maximum - minimum) / 5) * index
    const roundedPrice = Math.round(price * 100)
    const available = index !== 2 || categoryId !== 'cat-electronics'
    const stock = available ? 8 + index * 3 : 0
    const previousPrice = index === 1 || index === 4 ? roundedPrice + 1200000 : null
    const imageId = imageIds[categoryId][index]
    const imageUrl = productImageUrl(imageId)
    const displayName = name === 'Velora Cloud Cleanser' ? 'Cloud Cleanser' : name
    const shortDescription = descriptions[categoryId][index % 2]
    const rating = 4.3 + (index % 7) * 0.1

    return {
      id: `prod-${slugify(name)}`,
      name: displayName,
      slug: slugify(name),
      categoryId,
      shortDescription,
      description: `${descriptions[categoryId][index % 2]} This fictional product is presented as part of the demonstration catalogue.`,
      price: roundedPrice,
      previousPrice,
      images: [
        { id: `${slugify(name)}-main`, url: imageUrl, alt: `Fictional ${displayName}` },
        { id: `${slugify(name)}-detail`, url: `${imageUrl}${imageUrl.includes('?') ? '&' : '?'}crop=edges`, alt: `Detail view of fictional ${displayName}` },
        { id: `${slugify(name)}-context`, url: `${imageUrl}${imageUrl.includes('?') ? '&' : '?'}crop=entropy`, alt: `Lifestyle view of fictional ${displayName}` },
      ],
      stock,
      availability: available ? 'in_stock' : 'out_of_stock',
      attributes: {
        Collection: index < 3 ? 'Signature' : 'Seasonal',
        Finish: ['Natural', 'Charcoal', 'Ivory', 'Warm neutral'][index % 4],
        Origin: 'Fictional demonstration',
      },
      variations: categoryId === 'cat-fashion' || categoryId === 'cat-shoes'
        ? [
            { id: `${slugify(name)}-small`, name: 'Small', price: roundedPrice, stock: Math.max(stock - 4, 0) },
            { id: `${slugify(name)}-medium`, name: 'Medium', price: roundedPrice, stock },
            { id: `${slugify(name)}-large`, name: 'Large', price: roundedPrice + 200000, stock: Math.max(stock - 2, 0) },
          ]
        : [],
      featured: index === 0 || index === 3,
      trending: index === 1 || index === 5,
      newArrival: index === 4 || index === 5,
      rating: Math.min(rating, 5),
      reviewCount: 8 + index * 7,
      reviews: [
        { id: `review-${slugify(name)}-1`, author: 'Ada D.', rating: 5, comment: 'A polished fictional product experience.', date: '2026-01-12' },
        { id: `review-${slugify(name)}-2`, author: 'Tobi A.', rating: 4, comment: 'Excellent detail and presentation in the demo.', date: '2026-02-03' },
      ],
      createdAt: `2026-0${(index % 3) + 1}-1${index % 9}T09:00:00.000Z`,
    }
  })
}).flat()

const equipmentSpecs = [
  ['Compact Air Fryer', 8450000, 'Cream', 'A countertop air fryer with a pull-out basket and a front viewing window.'],
  ['Steel Electric Kettle', 3250000, 'Brushed steel', 'A stainless steel kettle with a separate power base and an easy-grip handle.'],
  ['Socket Tool Set', 3850000, 'Chrome', 'A ratchet and matching sockets in a fitted carrying case for small household repairs.'],
  ['Rechargeable Desk Fan', 2180000, 'White', 'A portable tabletop fan with a circular grille and a compact base for a desk or bedside table.'],
]

export const equipmentProducts = equipmentSpecs.map(([name, price, finish, shortDescription], index) => {
  const slug = slugify(name)
  return {
    id: 'prod-' + slug, name, slug, categoryId: equipment.id,
    shortDescription, description: shortDescription + ' This is a fictional catalogue example.',
    price, previousPrice: null, stock: 12, availability: 'in_stock',
    images: [{ id: slug + '-main', url: '/images/products/' + slug + '.webp', alt: name + ' in ' + finish.toLowerCase() }],
    attributes: { Collection: 'Signature', Finish: finish, Origin: 'Fictional demonstration' },
    variations: [], featured: index < 2, trending: false, newArrival: true,
    rating: 0, reviewCount: 0, reviews: [],
    createdAt: '2026-12-1' + index + 'T09:00:00.000Z',
  }
})

export const products = [...categoryData, ...equipmentProducts]
