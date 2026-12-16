# 08 - Testing Requirements

## 1. Testing Scope

Testing verifies the prototype against the documented requirements. It must cover storefront, administration, shared data, persistence, responsive behavior and deployment.

Testing must not claim production authentication or payment security.

## 2. Functional Testing

### 2.1 Storefront

Test:

- Home page and navigation.
- Dynamic category browsing.
- Product search.
- Combined filters and sorting.
- Product detail variants.
- Wishlist add/remove.
- Cart add/change/remove.
- Guest checkout.
- Optional demo account.
- Order confirmation.
- Order history and tracking.
- Informational and policy routes.

### 2.2 Administration

Test:

- Demo login/logout.
- Dashboard metrics.
- Product CRUD.
- Category CRUD.
- Attribute and variant CRUD.
- Inventory edits.
- Order status changes.
- Customer demo records.
- Discount configuration.
- Delivery configuration.
- Store settings and branding.
- Reset behavior.

### 2.3 Acceptance Matrix

For each critical feature record:

- Feature.
- Preconditions.
- Steps.
- Expected result.
- Actual result.
- Pass/fail.
- Defects or notes.

## 3. Integration Testing

Verify:

- Storefront and admin share the same data.
- Product edits appear in listing/detail.
- Inventory changes update availability.
- Cart and checkout use current stock and prices.
- Checkout creates an admin-visible order.
- Order status updates appear in customer order view.
- Discount changes apply consistently.
- Delivery changes affect checkout totals.
- Store settings update visible branding.
- Reset refreshes both areas.

## 4. Checkout Testing

### 4.1 Positive Cases

- Guest checkout with valid data.
- Optional demo account checkout.
- Every delivery option.
- Percentage discount.
- Fixed discount.
- Free delivery threshold.
- Successful demo payment.
- Confirmation and order detail.

### 4.2 Negative Cases

- Missing required fields.
- Invalid email or demo phone format.
- Empty cart.
- Sold-out variant.
- Quantity exceeding stock.
- Invalid discount code.
- Expired or inactive discount.
- Discount below minimum total.
- Duplicate submission.
- Back navigation after successful submission.
- Malformed or unavailable address/delivery data.

### 4.3 Total Calculation

Verify:

- Line totals.
- Subtotal.
- Discount total.
- Delivery fee.
- Grand total.
- Currency formatting.
- No floating-point display errors.
- Integer kobo calculations remain safe.

## 5. Inventory Validation

Test:

- Negative stock prevention.
- Zero stock and out-of-stock state.
- Low-stock threshold.
- Same-SKU duplicate cart behavior.
- Checkout stock reservation/decrement.
- Cancelled or refunded stock restoration policy.
- Inventory edits by admin.
- Variant stock independence.
- Backorder rules if enabled.

## 6. Persistence Testing

Verify:

- First-load seed initialization.
- Refresh retains cart, wishlist, orders and admin changes.
- Missing LocalStorage key seeds safely.
- Invalid JSON shows recoverable behavior.
- Unsupported schema version does not silently overwrite data.
- Reset restores demo data.
- Reset affects only Velora keys.
- Active demo session behavior after refresh is documented and predictable.

Persistence tests must use non-production test data only.

## 7. Responsive Testing

Test the following at minimum:

- 360px mobile width.
- 390px mobile width.
- 768px tablet width.
- 1024px small desktop width.
- 1440px desktop width.

Check:

- No horizontal page overflow.
- Navigation is usable.
- Forms remain readable.
- Tables/cards adapt safely.
- Dialogs and drawers fit.
- Touch targets are sufficiently large.
- Images maintain appropriate proportions.
- Sticky elements do not obstruct content.

## 8. Accessibility Testing

### 8.1 Automated Checks

Use a lightweight, approved automated accessibility checker if adopted later. Automated checks are supporting evidence, not full conformance proof.

### 8.2 Manual Checks

- Keyboard-only navigation.
- Visible focus.
- Logical heading structure.
- Form labels and errors.
- Icon-button accessible names.
- Dialog focus trap and restoration.
- Skip navigation behavior.
- Color contrast.
- Status text and icons.
- Reduced-motion setting.
- Live-region notifications.

### 8.3 Screen Reader Checks

Where possible, verify:

- Page title/context.
- Product data.
- Cart changes.
- Validation errors.
- Dialog announcements.
- Order status updates.

## 9. Routing and Error Testing

Test:

- Direct route entry.
- Browser refresh.
- Back and forward navigation.
- Missing product.
- Missing category.
- Missing order.
- Unknown route.
- Malformed route parameter.
- Error boundaries.
- Loading state transitions.

## 10. State and Data Edge Cases

Test:

- Duplicate SKU.
- Duplicate category slug.
- Duplicate variant combination.
- Circular category parent selection.
- Negative or malformed prices.
- Sale price higher than base price.
- Missing product images.
- Missing categories.
- Empty analytics data.
- Large result lists.
- Special characters in names/search terms.

## 11. Deployment Verification

On Netlify:

- Production build succeeds.
- SPA routes return the application.
- Assets and images load.
- Direct route refresh works.
- Browser console has no critical errors.
- LocalStorage works on the deployed origin.
- Demo reset works.
- Mobile and desktop layouts work.
- No secrets or real credentials are exposed.

## 12. Regression Testing

Run critical regression cases after:

- Product or inventory changes.
- Cart or checkout changes.
- Shared store changes.
- Data model or migration changes.
- Routing changes.
- Design system changes.
- Netlify configuration changes.

## 13. Defect Severity

- **Critical:** prevents checkout, corrupts persisted data or exposes a security boundary claim.
- **High:** core storefront/admin workflow unavailable.
- **Medium:** significant workflow defect with a practical workaround.
- **Low:** visual or copy defect without core behavior impact.

## 14. Phase Completion Criteria

A phase is complete when:

- Deliverables exist.
- Acceptance criteria pass.
- Regression tests for affected behavior pass.
- Documentation reflects the result.
- Known defects are recorded.
- Client approval is obtained if required by the roadmap.

## Phase 14.1 — Elite China Hub

Run npm test, npm run lint and npm run build. Verify legacy and customized settings, default restoration, keyboard drawer dismissal, category links, product search, variants, cart, demo checkout and receipt tracking. Check 320, 360, 390, 430, 768, 1024, 1440 and 1920 px. Review remote image failures offline.


### Phase 14.1 sourcing refinement

Check the guide topics, wholesale link from product pages and local contact preview. Verify unique IDs, image files, collision handling and deletion persistence with test/equipment.test.js.
Verify a single search field on Shop, compact submit button, live filtering, Enter submission and clearing at mobile and desktop widths.

Verify warm defaults, independent v3 colour restoration, and preservation of custom colours saved before the navy trial.


## Phase 14.2 — Business Suite

Run npm test, npm run lint and npm run build. businessSummary.test.js covers UTC comparisons, paid order exclusions, snapshot gaps, CSV safety, stock boundaries and variant validation. In an isolated Edge profile, test every route at 320, 360, 390, 430, 768, 1024, 1440 and 1920 pixels. Exercise drawer focus, collapse, category and product editing, variant stock, checkout, delivery progression, cancellation, customer history, CSV, settings and logout. Do not clear the owner's browser. See the roadmap for results.
