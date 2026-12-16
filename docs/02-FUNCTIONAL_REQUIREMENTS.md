# 02 - Functional Requirements

## 1. Requirements Status

- **Confirmed requirements** are approved by the project overview or confirmed decisions.
- **Proposed requirements** are implementation details recommended for the prototype and require no client approval unless explicitly marked pending.
- **Client decisions** remain unresolved and must not be presented as final.

This document does not change any approved requirement in `01-PROJECT_OVERVIEW.md`.

## 2. Storefront Modules

### 2.1 Global Navigation

The storefront must provide:

- A configurable logo or brand mark.
- Navigation to Home, Categories, Products, Wishlist and Cart.
- Search access.
- A customer account area for registered users and guests.
- Responsive mobile navigation.
- Persistent cart and wishlist indicators.
- A clear route to customer support/contact information.
- A footer with configurable store information and policy links.

**Business rules**

- Cart and wishlist contents persist in LocalStorage for the prototype.
- Guest users may add items and checkout.
- Registration is optional.
- Navigation must not expose administration routes to the customer experience.

### 2.2 Home Page

The home page must provide:

- A configurable brand hero or campaign section.
- Featured, popular or promoted products.
- Category discovery.
- Promotional content.
- A clear path to browse products.
- Store value propositions such as delivery, support or secure shopping only as clearly labeled prototype messaging.

**Acceptance criteria**

- Products and promotions reflect shared product/store data.
- Empty or missing homepage configuration displays a safe fallback.
- Links lead to valid category or product routes.

### 2.3 Category Browsing

The system must support dynamically configured categories and subcategories.

Required behavior:

- List active categories.
- Filter products by category and subcategory.
- Preserve a clear category breadcrumb.
- Show empty states when no active products exist.
- Allow administrators to control category status and display order.

**Validation rules**

- Category names must be unique and non-empty.
- Category slugs must be unique and URL-safe.
- A category cannot be deleted if deletion would orphan published products; proposed behavior is to archive or confirm reassignment.

### 2.4 Product Listing

The listing page must support:

- Search.
- Category filtering.
- Attribute filtering.
- Price range filtering.
- Sorting by relevance, newest, price, or name.
- Pagination or load-more behavior.
- Grid/list view where practical.
- Clear active filters and reset controls.
- Responsive cards with image, name, price, discount, availability and actions.

**Business rules**

- Out-of-stock products may remain visible or be hidden according to the administrator setting.
- Displayed price must reflect the variant price when a variant is selected.
- Search must match name, description and configured searchable attributes.
- Filter combinations use AND logic within selected categories/attributes and OR logic within a filter group unless documented otherwise.

**Acceptance criteria**

- Filtering and sorting do not modify underlying product data.
- Filter state is reset or preserved intentionally during navigation.
- Loading, no-results and error states are available.

### 2.5 Product Details

A product detail page must show:

- Multiple product images.
- Name and configurable brand/vendor label.
- Description and key details.
- Price and sale price.
- Variant or attribute selectors.
- Stock state.
- Quantity controls.
- Add-to-cart and add-to-wishlist actions.
- Related or recently viewed products.
- Demonstration delivery and return information.

**Business rules**

- Variant selection must identify a specific sellable SKU.
- Selection must update price, stock and image when configured.
- Quantity must be at least 1 and cannot exceed available stock.
- The UI must prevent invalid add-to-cart actions.
- Wishlist state must not require checkout or registration.

**Acceptance criteria**

- Direct URL access to a valid product works.
- Invalid or deleted product routes show a not-found state.
- A sold-out variant cannot be added to the cart.

### 2.6 Search

The prototype must provide customer-visible search with:

- Search input and search results.
- Product-name and attribute matching.
- Search term feedback.
- Suggested search behavior only if implementation remains lightweight.
- Empty and no-result states.

**Validation rules**

- Trim whitespace.
- Ignore empty searches.
- Apply a reasonable displayed character limit.

### 2.7 Wishlist

The wishlist must support:

- Add/remove products.
- Variant-level wishlist entries where practical.
- Move item to cart when available.
- Persistent state.

**Business rules**

- Removing or moving an unavailable item must present a clear reason.
- Wishlist state must remain separate from cart state.

### 2.8 Shopping Cart

The cart must support:

- Line items for product variants.
- Quantity changes.
- Remove item.
- Empty cart state.
- Subtotals and item count.
- Applied discount display.
- Delivery estimate or selection access.
- Continue shopping and checkout actions.

**Business rules**

- Cart quantities cannot exceed current stock.
- Duplicate same-SKU additions increase quantity within stock limits.
- Inventory-changing administration actions must reconcile or clearly flag cart quantities.
- Totals use NGN and integer-like minor-unit-safe calculations.
- Cart is recalculated from current product/variant/discount data rather than trusting saved totals.

**Acceptance criteria**

- Refreshing the browser preserves the cart.
- Removing the final item returns a valid empty state.
- Invalid totals or unavailable items are handled safely.

### 2.9 Checkout

Checkout must support guest checkout and optional registered-customer checkout.

Required stages:

1. Contact information.
2. Delivery address.
3. Delivery option.
4. Discount code.
5. Payment simulation.
6. Order review and confirmation.

**Validation rules**

- Required fields must be identified and validated.
- Email format must be valid.
- Nigerian phone numbers must be validated with a clear and tolerant prototype format.
- Address fields must not accept only whitespace.
- Delivery option must be applicable to the configured address/location.
- Cart must contain at least one valid, in-stock item.
- A discount code must be active and satisfy its constraints.

**Business rules**

- Checkout must not collect unnecessary real customer information.
- Guest checkout must not require password creation.
- Payments are simulated and must be visually and textually identified as demo payments.
- No real card data should be collected or stored.
- Creating an order reduces reserved stock/inventory according to documented prototype behavior.
- Order creation uses one immutable snapshot of products, prices, delivery and discount totals.
- Order totals must be recalculated server-like within the prototype service layer.

**Acceptance criteria**

- Users can complete checkout as guests.
- Registered or previously entered demo customers may reuse saved delivery details if provided by the simulated experience.
- Invalid checkout cannot create an order.
- Successful checkout creates an order visible to the administration dashboard.
- Confirmation and order detail pages show the correct demo order.
- Refreshing or leaving the confirmation flow does not create duplicate orders.

### 2.10 Customer Account and Simulated Authentication

The prototype may include:

- Optional demo registration.
- Simulated sign-in and sign-out.
- Customer profile view.
- Saved delivery addresses.
- Wishlist access.
- Order history.
- Order detail and simulated tracking.

**Mandatory constraints**

- Authentication is simulated only.
- It must not be presented as secure authentication.
- Password values must not be real or treated as production credentials.
- Prototype credentials and customer data must be fictional.
- The implementation must not claim that account data is encrypted or securely transmitted.

### 2.11 Order History and Tracking

Registered or guest users must be able to access:

- A demo order reference.
- Order status.
- Items and quantities.
- Totals.
- Delivery details.
- Payment status.
- Status history.
- A tracking-style timeline.

Guest access may be provided by a demo order reference and contact details if chosen during implementation.

**Acceptance criteria**

- Admin status changes are reflected in customer order views.
- Cancelled or refunded states follow the approved status model.
- A user cannot view another customer’s order unless the prototype intentionally supports such demo access.

### 2.12 Support and Informational Pages

The prototype must provide configurable or practical placeholders for:

- Contact information.
- FAQ.
- Shipping and delivery information.
- Return and refund policy.
- Privacy notice.
- Terms.

No actual business contact or policy is invented until confirmed.

## 3. Administration Modules

### 3.1 Admin Access

- Administration routes must be separated from storefront routes.
- Demo login must clearly identify its simulated nature.
- Role and permission behavior are proposed prototype features, not secure authorization.
- Logout must clear the current demo session only.

### 3.2 Dashboard Overview

The dashboard must show configurable demo indicators:

- Total sales.
- Orders.
- Customers.
- Low-stock count.
- Sales by period.
- Order status distribution.
- Top products.
- Recent orders.

**Acceptance criteria**

- Metrics use shared demo data.
- Empty datasets render meaningful zero states.
- Charts have accessible text alternatives or summaries.
- Currency formatting uses NGN.

### 3.3 Product Management

Administrators must be able to:

- Create, edit, archive and delete demonstration products.
- Set name, description, category, images and status.
- Configure attributes and variants.
- Set base price and optional sale price.
- Set SKU and stock.
- Reorder images.
- Preview storefront representation.

**Business rules**

- Published products require a name, slug, category and at least one valid sellable variant or simple inventory record.
- Sale price must be lower than base price.
- SKU must be unique.
- Variant stock changes must update inventory.
- Archive is preferred over destructive deletion.
- Deletion must confirm dependency impact.

### 3.4 Category Management

Administrators must be able to:

- Create, edit, reorder, archive and delete categories.
- Configure parent/child relationships.
- Set image or icon data.
- Set active status.
- Update category product counts.

**Business rules**

- Category depth and circular references must be validated.
- Slugs must remain unique.
- The initial depth limit is proposed at 2 levels; it requires confirmation if deeper categories are needed.

### 3.5 Attribute and Variant Management

The prototype must support:

- Dynamic attributes such as color, size or material.
- Attribute options.
- Attribute types.
- Product-level assigned attributes.
- Variant combinations.
- Per-variant SKU, price, stock and images.

**Validation rules**

- Duplicate options within an attribute are prohibited.
- Variant combinations must be unique.
- No variant may have a negative stock quantity.
- Required attributes must be completed before publication.

### 3.6 Inventory Management

The prototype must support:

- Stock quantity view and editing.
- Low-stock thresholds.
- Stock status.
- Inventory adjustment with a reason.
- Inventory history or adjustment log.

**Business rules**

- Stock cannot be negative.
- Checkout must validate and adjust inventory consistently.
- Cancelled orders should restore stock according to the fulfillment status model.
- Inventory changes must be auditable within the prototype where practical.

### 3.7 Order Management

Administrators must be able to:

- Search and filter orders.
- View order details.
- Update order status.
- Record payment status.
- Add a fulfillment note.
- Cancel or refund an order in the demo model.

**Order status model**

- Proposed: `pending`, `paid`, `processing`, `shipped`, `delivered`, `cancelled`, `refunded`.
- Final status names and transitions require roadmap implementation confirmation.

**Business rules**

- Invalid status transitions must be prevented or require confirmation.
- Status changes must update timestamps and timeline entries.
- Cancellation/refund behavior must not process real money.
- Refund state must remain clearly simulated.

### 3.8 Customer Management

For simulated customer records:

- List customers and search.
- View customer details and demo order history.
- Edit permitted demo profile fields.
- Enable/disable a demo account.
- Preserve data minimization.

No real customer data should be seeded or collected.

### 3.9 Discount and Promotion Management

Administrators must be able to configure:

- Percentage and fixed-amount discounts.
- Minimum order value.
- Usage limits.
- Start and end dates.
- Applicable products or categories.
- Active/inactive status.

**Validation rules**

- End date cannot precede start date.
- Fixed discount cannot exceed eligible subtotal.
- Usage count cannot exceed usage limit.
- Percentage must be within 1–100.

**Business rules**

- Discount codes are validated again during checkout.
- Applied discounts must be included as immutable order snapshots.

### 3.10 Delivery Configuration

Administrators must be able to configure:

- Delivery methods.
- Estimated delivery time.
- Fees.
- Active locations or zones.
- Free-delivery threshold.

**Pending client decisions**

- Actual delivery locations.
- Real delivery fees.
- Pickup availability.
- Delivery-provider contracts.

### 3.11 Store Settings and Branding

The administration interface must allow configuration of:

- Store name.
- Logo and favicon references.
- Primary and secondary brand colors.
- Contact placeholders.
- Currency display.
- Low-stock threshold.
- Homepage configuration.
- Demonstration reset behavior.

**Rules**

- Currency remains NGN unless the client approves a change.
- English remains the interface language.
- Branding changes must not require a code change.
- Invalid image URLs must fall back safely.

## 4. Shared Data Behavior

- Storefront and administration dashboard read and write the same LocalStorage data.
- Administration changes must be visible after navigation or refresh.
- Services and stores must apply the same validation and recalculation rules.
- Demonstration reset must restore all seeded data consistently.
- Simulated checkout must create records visible to the admin dashboard.

## 5. Cross-Module Validation

The system must:

- Validate required text and numeric fields.
- Trim text input and reject whitespace-only values.
- Prevent negative prices and stock quantities.
- Ensure dates use valid ISO format.
- Preserve decimal/currency precision.
- Escape user-generated text through React rendering.
- Prevent duplicate SKU and slug values.
- Prevent circular category relationships.
- Treat malformed LocalStorage data as recoverable, not as application-breaking input.

## 6. Global Acceptance Criteria

The functional prototype is complete when:

- All storefront customer journeys work end to end.
- All administrative CRUD workflows work for core entities.
- Shared data is visible across storefront and admin.
- Guest checkout and optional demo registration work.
- Orders and inventory changes persist after refresh.
- Responsive layouts work on mobile, tablet and desktop.
- Loading, empty, error and confirmation states are implemented.
- Demo-only payment and authentication behavior is clearly identified.
- No real customer or payment information is collected.

## Phase 14.1 — Elite China Hub

Show shopping and informational sourcing, procurement and wholesale content. No live enquiries, quotes, wholesale pricing or shipment tracking. Keep checkout simulated and newsletter acknowledgement local.


### Phase 14.1 sourcing refinement

Offer separate shopping and sourcing paths. The buying guide includes sourcing, procurement and wholesale examples with a link to the local enquiry preview. No supplier offers or freight estimates.


## Phase 14.2 — Business Suite

The Business Suite covers overview, orders, products, categories, inventory, customers, discounts, delivery, reports and settings. The demo login uses prefilled read-only fields. No credentials are submitted. Only paid, non-cancelled sales count towards revenue, order average and unique buyers. All statuses count towards order volume. Live stock and open fulfilment cover all dates.

Order cancellation is available only while placed or processing and requires confirmation. Order detail and customer history use existing snapshots. All destructive resets require confirmation. Clearing orders also clears the checkout journal and leaves inventory unchanged. A full reset clears the store data, restores defaults and signs out. No sample generator is included because checkout consumes the active cart.
