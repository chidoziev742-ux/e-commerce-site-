# 06 - Data Models

## 1. Modeling Rules

All models are JavaScript-compatible and use plain objects and arrays.

- IDs are strings.
- Dates use ISO 8601 strings.
- Prices and totals use integer minor units (kobo) rather than floating-point currency values.
- Booleans use `true` or `false`.
- Status fields use explicit strings.
- Deleted records are preferably archived or soft-deleted.
- Example values are fictional.

JavaScript kobo values must remain within a safe integer range and must be formatted through a currency utility.

## 2. Entity Relationships

- Category may have a parent category and many products.
- Product belongs to one primary category and may have many attribute assignments.
- Product may have many variants.
- Variant belongs to one product and has one inventory record.
- Cart belongs to a demo customer or guest session.
- Cart contains variant line items.
- Wishlist belongs to a demo customer or guest session.
- Wishlist contains product or variant references.
- Order belongs to a customer or guest checkout snapshot.
- Order contains immutable line items and totals.
- Payment belongs to one order.
- Discount may apply to products, categories or whole carts.
- Delivery option belongs to an order snapshot.
- Store settings is a singleton.

## 3. Product

```js
{
  id: "prod_001",
  name: "Solace Linen Dress",
  slug: "solace-linen-dress",
  description: "A fictional sample dress for the Velora demonstration.",
  shortDescription: "Lightweight linen-inspired everyday dress.",
  categoryId: "cat_001",
  brand: "Velora House",
  status: "published", // draft | published | archived
  featured: true,
  tags: ["dress", "linen", "summer"],
  attributeIds: ["attr_001", "attr_002"],
  images: [
    {
      id: "img_001",
      url: "/demo/images/solace-dress.jpg",
      alt: "Fictional Solace linen dress",
      position: 1
    }
  ],
  variants: ["var_001", "var_002"],
  basePrice: 4800000,
  salePrice: null,
  createdAt: "2026-01-10T09:00:00.000Z",
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

Validation:

- Name required, trimmed and limited to a practical length.
- Slug required and unique.
- Description required for published products.
- Category required for published products.
- Status must be a known value.
- Base price must be non-negative integer kobo.
- Sale price must be lower than base price.
- Image URLs must be non-empty and images need alt text.
- Published product must have at least one valid variant.

## 4. Category

```js
{
  id: "cat_001",
  name: "Fashion",
  slug: "fashion",
  parentId: null,
  description: "Fictional fashion category.",
  imageUrl: "/demo/images/category-fashion.jpg",
  status: "active",
  displayOrder: 1,
  createdAt: "2026-01-10T09:00:00.000Z",
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

Validation:

- Name and slug required and unique.
- Parent cannot reference itself.
- Circular relationships prohibited.
- Proposed depth limit is 2 levels.
- Status must be `active` or `archived`.
- Display order must be non-negative integer.

## 5. Attribute

```js
{
  id: "attr_001",
  name: "Color",
  slug: "color",
  type: "select",
  required: true,
  options: [
    { id: "opt_001", label: "Ivory", value: "ivory", position: 1 },
    { id: "opt_002", label: "Charcoal", value: "charcoal", position: 2 }
  ],
  createdAt: "2026-01-10T09:00:00.000Z",
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

Validation:

- Name and slug required.
- Options are unique by value.
- Option labels are non-empty.
- Supported proposed types: `select`, `text`, `number`, `boolean`.
- Final type set may require client confirmation.

## 6. Product Attribute Assignment

```js
{
  id: "paa_001",
  productId: "prod_001",
  attributeId: "attr_001",
  position: 1,
  filterable: true
}
```

Validation:

- One assignment per product/attribute pair.
- Filterable assignments must use supported filter types.

## 7. Variant

```js
{
  id: "var_001",
  productId: "prod_001",
  sku: "VEL-DRESS-IVORY-S",
  name: "Ivory / Small",
  attributes: {
    attr_001: "opt_001",
    attr_002: "opt_003"
  },
  price: 4800000,
  salePrice: null,
  inventoryId: "inv_001",
  imageIds: ["img_001"],
  status: "active"
}
```

Validation:

- SKU required and unique.
- Attribute combination unique per product.
- Price is non-negative integer kobo.
- Sale price must be lower than price.
- Status must be `active` or `archived`.

## 8. Inventory

```js
{
  id: "inv_001",
  variantId: "var_001",
  quantity: 12,
  lowStockThreshold: 3,
  trackInventory: true,
  allowBackorders: false,
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

Validation:

- Quantity cannot be negative.
- Threshold cannot be negative.
- Track and backorder rules must be internally consistent.
- Adjustments must create an audit entry when inventory history is enabled.

Inventory adjustment example:

```js
{
  id: "iadj_001",
  inventoryId: "inv_001",
  previousQuantity: 12,
  newQuantity: 10,
  reason: "Demo order VEL-10001",
  createdAt: "2026-01-10T10:00:00.000Z"
}
```

## 9. Customer

```js
{
  id: "cust_001",
  name: "Ada Demo",
  email: "ada.demo@example.com",
  phone: "+2348000000001",
  status: "active",
  addresses: ["addr_001"],
  createdAt: "2026-01-10T09:00:00.000Z",
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

The email and phone values are fictional examples. Do not seed real customer records.

Validation:

- Name required.
- Email format validated.
- Phone format validated only as a demonstration format.
- Status must be known.

Passwords are not stored in the production-like customer model. If a demo account needs a password for UI demonstration, it must be explicitly isolated, clearly fictional and never represented as secure authentication.

## 10. Address

```js
{
  id: "addr_001",
  customerId: "cust_001",
  fullName: "Ada Demo",
  phone: "+2348000000001",
  addressLine1: "10 Demo Avenue",
  addressLine2: "",
  city: "Lagos",
  state: "Lagos",
  postalCode: "100001",
  country: "Nigeria",
  isDefault: true
}
```

Validation:

- Required name, phone and address fields.
- State/location must match configured delivery zones if enforced.
- Postal code validation remains pending for actual Nigerian delivery requirements.

## 11. Cart

```js
{
  id: "cart_001",
  ownerId: "guest_demo_001",
  ownerType: "guest",
  items: [
    {
      id: "cartitem_001",
      variantId: "var_001",
      quantity: 1
    }
  ],
  discountCode: null,
  createdAt: "2026-01-10T09:00:00.000Z",
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

Validation:

- Quantity is positive.
- Variant exists and is active.
- Quantity cannot exceed stock unless backorders are allowed.
- Totals are derived, not stored as trusted checkout values.

## 12. Wishlist

```js
{
  id: "wish_001",
  ownerId: "guest_demo_001",
  ownerType: "guest",
  items: [
    {
      id: "wishitem_001",
      productId: "prod_001",
      variantId: "var_001",
      addedAt: "2026-01-10T09:00:00.000Z"
    }
  ]
}
```

## 13. Order

```js
{
  id: "ord_001",
  reference: "VEL-10001",
  customerId: null,
  guest: {
    fullName: "Demo Customer",
    email: "demo.customer@example.com",
    phone: "+2348000000002"
  },
  status: "paid",
  paymentId: "pay_001",
  items: [
    {
      productId: "prod_001",
      variantId: "var_001",
      name: "Solace Linen Dress",
      variantName: "Ivory / Small",
      sku: "VEL-DRESS-IVORY-S",
      quantity: 1,
      unitPrice: 4800000,
      lineTotal: 4800000
    }
  ],
  subtotal: 4800000,
  discountTotal: 480000,
  deliveryFee: 150000,
  total: 4470000,
  currency: "NGN",
  delivery: {
    optionId: "del_001",
    name: "Lagos Demo Delivery",
    address: {}
  },
  timeline: [
    {
      status: "pending",
      note: "Order created in demonstration mode",
      createdAt: "2026-01-10T10:00:00.000Z"
    }
  ],
  createdAt: "2026-01-10T10:00:00.000Z",
  updatedAt: "2026-01-10T10:00:00.000Z"
}
```

Validation:

- Reference unique.
- Items are immutable snapshots.
- Subtotal equals line totals.
- Total equals subtotal minus discount plus delivery.
- Currency must be NGN for confirmed prototype scope.
- Status must be allowed.
- Guest or customer identity must exist.

Proposed statuses:

`pending`, `paid`, `processing`, `shipped`, `delivered`, `cancelled`, `refunded`.

## 14. Payment

```js
{
  id: "pay_001",
  orderId: "ord_001",
  method: "demo_card",
  provider: "simulation",
  status: "paid",
  amount: 4470000,
  currency: "NGN",
  reference: "SIM-10001",
  createdAt: "2026-01-10T10:00:00.000Z"
}
```

Rules:

- No real card number, CVV or payment credential is stored.
- Status must be `pending`, `paid`, `failed`, `refunded` or `cancelled`.
- Provider is `simulation` unless a future approved provider is documented.
- Real payment transition requires separate security and architecture approval.

## 15. Discount

```js
{
  id: "disc_001",
  code: "VELORA10",
  name: "10% welcome offer",
  type: "percentage",
  value: 10,
  minimumSubtotal: 500000,
  usageLimit: 100,
  usageCount: 0,
  applicableProductIds: [],
  applicableCategoryIds: [],
  startsAt: "2026-01-01T00:00:00.000Z",
  endsAt: "2026-12-31T23:59:59.000Z",
  status: "active"
}
```

For fixed discounts, `value` is integer kobo.

Validation:

- Code required and unique.
- Percentage 1–100.
- Fixed amount non-negative and not greater than eligible subtotal.
- Usage limit not exceeded.
- Date range valid.
- Status must be known.

## 16. Delivery Option

```js
{
  id: "del_001",
  name: "Lagos Demo Delivery",
  description: "Fictional 2–4 working day delivery",
  fee: 150000,
  freeDeliveryMinimum: 5000000,
  estimatedMinDays: 2,
  estimatedMaxDays: 4,
  zones: ["Lagos"],
  status: "active"
}
```

Validation:

- Name required.
- Fee and free-delivery threshold non-negative integer kobo.
- Estimated range valid.
- At least one zone or documented nationwide behavior.
- Real delivery locations and charges remain pending client confirmation.

## 17. Store Settings

```js
{
  id: "settings",
  storeName: "Velora",
  logoUrl: "/demo/velora-logo.svg",
  faviconUrl: "/demo/favicon.ico",
  primaryColor: "#24211F",
  accentColor: "#A58B5D",
  currency: "NGN",
  language: "en",
  supportEmail: "support@example.com",
  supportPhone: "",
  lowStockThreshold: 3,
  homepageConfig: {
    heroTitle: "A modern lifestyle collection",
    heroSubtitle: "Fictional demonstration content",
    featuredProductIds: ["prod_001"]
  },
  updatedAt: "2026-01-10T09:00:00.000Z"
}
```

Validation:

- Store name required.
- Currency and language must remain approved defaults unless separately approved.
- Colors must be valid CSS hex values.
- Contact values must be clearly fictional in demo mode.

## 18. LocalStorage Root

Proposed root key:

```text
velora.prototype.v1
```

Proposed structure:

```js
{
  version: 1,
  initializedAt: "2026-01-10T09:00:00.000Z",
  demoResetToken: "reset_001",
  data: {
    products: [],
    categories: [],
    attributes: [],
    variants: [],
    inventory: [],
    customers: [],
    addresses: [],
    carts: [],
    wishlists: [],
    orders: [],
    payments: [],
    discounts: [],
    deliveryOptions: [],
    storeSettings: {}
  },
  session: {
    demoCustomerId: null,
    isDemoAdmin: false
  }
}
```

## 19. LocalStorage Versioning

- One application root key or a clearly namespaced set of keys.
- The version is a positive integer.
- Startup reads and validates the root.
- Unsupported future versions must not be silently destructively migrated.
- Migration functions must be explicit and version-specific.
- Current prototype behavior for missing/invalid data must be documented in code.
- Backups are not required unless a future implementation adds them.

Proposed behavior:

- Missing root: seed demo data.
- Invalid JSON: show recoverable initialization error and offer reset.
- Valid old supported version: migrate safely.
- Unsupported version: avoid overwriting data and prompt reset or recovery.

## 20. Initialization and Reset

Initialization:

- Seed only fictional products and customers.
- Create a valid sample cart, wishlist and order set.
- Ensure inventory, variants and categories are internally consistent.
- Persist a versioned root.

Reset:

- Require explicit confirmation.
- Remove Velora keys.
- Restore demonstration seed data.
- Clear demo session state.
- Reset cart/wishlist to the documented sample state.
- Confirm success to the user.
- Affect only the current browser.

## Phase 14.1 — Elite China Hub

Keep velora.settings.v1 as the key. Zustand envelope version 2 upgrades exact v1 default name, tagline, announcement and description independently. Preserve custom values, colours, logo and contact fields. Catalogue IDs, legacy coupons, order references, journal and historical snapshots remain unchanged.


### Phase 14.1 sourcing refinement

An optional equipmentSeeded flag in catalogue v1 prevents re-adding deleted products after the first save. Preserve existing category and product identifiers. Skip conflicting names, slugs and IDs or catalogues without any recognised seed product.

Settings envelope v3 retains velora.settings.v1. On upgrade from v1 or v2 only exact legacy default colours change to navy and gold. The original copy migration runs only for v1. Custom colour fields are preserved independently.

Version 4 restores charcoal and muted gold only for matching v3 defaults. Earlier settings retain their colours. The storage key is unchanged.


## Phase 14.2 — Business Suite

Product edits can persist optional attributeDefinitions beside the existing attribute map to retain types, choices and variant flags. The legacy map remains readable. Product and variant IDs are stable on edit. No key changes or order rewrites. Category rankings use only the stored category name, with missing names grouped as “Not recorded”. Stock alerts count sold-out products separately from products with a low or depleted variant. Revenue remains integer kobo. Comparisons require a bounded UTC interval, paid activity and positive revenue in the prior equal-length period.
