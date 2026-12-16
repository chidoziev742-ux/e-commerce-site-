# 03 - UI and UX Design

## 1. Design Intent

Velora should feel premium, elegant and commercially credible. It must not resemble a generic dashboard or a minimal template. The experience should combine strong lifestyle imagery, restrained whitespace, clear commerce hierarchy and subtle motion.

Confirmed visual foundations:

- Charcoal: `#24211F`
- Ivory: `#F8F4ED`
- Muted Gold: `#A58B5D`
- Sand: `#DCCBB9`
- White: `#FFFFFF`

The exact brand identity is provisional. Official business name, logo and customer preferences remain unresolved.

## 2. Information Architecture

### 2.1 Storefront

Proposed primary routes:

- `/` — Home
- `/products` — Product listing
- `/products/:slug` — Product detail
- `/categories` — Category index
- `/categories/:slug` — Category listing
- `/search` — Search results
- `/wishlist` — Wishlist
- `/cart` — Cart
- `/checkout` — Checkout
- `/account` — Demo account
- `/orders/:reference` — Order detail
- `/support` and policy routes — Informational pages

Final route names may evolve only with documentation updates.

### 2.2 Administration

Proposed primary routes:

- `/admin` — Dashboard
- `/admin/products`
- `/admin/categories`
- `/admin/attributes`
- `/admin/inventory`
- `/admin/orders`
- `/admin/customers`
- `/admin/discounts`
- `/admin/delivery`
- `/admin/settings`

The route structure must preserve separation between storefront and administrative layouts.

## 3. Page Layouts

### 3.1 Store Header

Desktop:

- Brand left.
- Primary navigation and search in the central area.
- Account, wishlist and cart actions right.
- Optional announcement strip.

Mobile:

- Brand and cart/account actions visible.
- Menu button reveals navigation.
- Search is a full-width or dedicated overlay control.
- Cart/wishlist counts remain visible.

### 3.2 Store Footer

Include grouped navigation, brand summary, support links, policy links and a copyright notice. Avoid claiming real support availability until confirmed.

### 3.3 Product Grid

- Two columns on compact mobile layouts.
- Three columns on wider mobile/tablet layouts.
- Four or more columns on large screens.
- Product cards maintain consistent image ratios and content height.
- Sale, low-stock and out-of-stock badges remain concise.

### 3.4 Product Detail

Desktop:

- Image gallery left.
- Purchase details and add-to-cart controls right.
- Description and additional details below.

Mobile:

- Swipe or selectable image gallery.
- Purchase details below image.
- Sticky add-to-cart only if it does not obstruct content.

### 3.5 Cart

Desktop:

- Item table/card list with summary panel.

Mobile:

- Stacked item cards.
- Fixed or in-flow checkout summary.

### 3.6 Checkout

- Use a clear step indicator.
- Maintain order summary visibility.
- Use a single-column mobile form.
- Use sections that preserve entered values when users navigate back.
- Clearly label all fields and simulated payment actions.

### 3.7 Admin Shell

- Collapsible sidebar.
- Header with page title and account controls.
- Main content with a consistent page max-width.
- Desktop table views.
- Mobile card or horizontally scoped table views.

## 4. Responsive Behavior

### 4.1 Breakpoints

Proposed breakpoints:

- Small mobile: below 480px.
- Mobile: 480–639px.
- Tablet: 640–1023px.
- Desktop: 1024–1279px.
- Wide: 1280px and above.

Actual breakpoint values must be implemented consistently in the design system and CSS.

### 4.2 Responsive Rules

- Mobile-first CSS.
- Touch targets of at least 44px for primary actions.
- Text and controls must not require horizontal page scrolling.
- Tables may become cards or expose a controlled horizontal region.
- Dialogs become full-height sheets or near-full-width panels on small screens.
- Navigation menus must be keyboard and screen-reader usable.

## 5. Customer Journeys

### 5.1 Browse to Purchase

1. Arrive on home or category page.
2. Search or filter products.
3. Open product detail.
4. Select valid variant and quantity.
5. Add to cart.
6. Continue shopping or proceed to checkout.
7. Complete guest or demo-account checkout.
8. Review order confirmation.
9. Access tracking/order detail.

### 5.2 Wishlist Journey

1. Add item from listing or detail.
2. Open wishlist.
3. Remove item or move available item to cart.
4. Continue shopping.

### 5.3 Search and Filter Journey

- Search should provide immediate feedback and a clear results count.
- Filters must be removable individually.
- Reset must have a distinct action.
- Active filter state must remain understandable on mobile.

### 5.4 Guest Checkout

- No forced account registration.
- Collect only fields required for the demo purchase.
- Confirm that payment is simulated.
- Prevent real card or sensitive financial information entry.
- Preserve form values after validation errors.

## 6. Administration Workflows

### 6.1 Product Creation

1. Open product list.
2. Start new product.
3. Enter basic details.
4. Assign category and attributes.
5. Configure variant combinations.
6. Set stock and price.
7. Upload or reference product images.
8. Preview or save draft.
9. Publish.

### 6.2 Order Fulfillment

1. Filter to active or recent orders.
2. Open order detail.
3. Verify customer, items and payment status.
4. Update status and add fulfillment note.
5. Confirm inventory impact where relevant.
6. Save and verify status timeline.

### 6.3 Inventory and Reconciliation

- Use clear stock level, threshold and status labels.
- Show low-stock items first.
- Require confirmation for bulk changes.
- Present destructive actions clearly and separately.

## 7. Loading States

- Use skeleton patterns for data-heavy cards and tables.
- Use restrained inline or button spinners for short actions.
- Disable only the active action, not unrelated controls where possible.
- Preserve layout space to minimize shifting.
- Never claim an action succeeded before a service result is confirmed.

## 8. Empty States

Empty states must include:

- A clear explanation.
- A relevant icon or illustration.
- A single primary action when applicable.
- No technical error details.

Examples:

- Empty cart: browse products.
- Empty wishlist: discover products.
- No search results: reset filters or use a different term.
- No admin records: create a demo record.
- No dashboard data: explain that demo activity is required.

## 9. Error States

### 9.1 Validation Errors

- Place errors next to or under the relevant field.
- Add an icon or accessible text prefix.
- Summarize errors at the top of complex forms.
- Preserve valid field values.

### 9.2 Network or Service Errors

In the prototype, most failures will originate from LocalStorage or data validation. The UI must:

- Explain that the operation could not be completed.
- Offer retry or safe fallback.
- Avoid exposing raw stack traces or storage keys.
- Not present recovery as data-safe if persistence failed.

### 9.3 Route and Record Errors

- Invalid routes show a clear not-found page.
- Missing products, categories or orders show a not-found state.
- Malformed stored data must trigger a recoverable reset or safe seed fallback.

## 10. Confirmation and Notification States

- Use toasts for brief non-blocking success or failure feedback.
- Use dialogs for destructive or consequential operations.
- Use inline success text for form submissions where context is important.
- Announce notifications to assistive technology.
- Never use color alone to communicate status.

## 11. Accessibility Requirements

The prototype must follow:

- Semantic HTML.
- Logical heading hierarchy.
- Visible keyboard focus.
- Keyboard-operable menus, dialogs and filters.
- Accessible form labels and descriptions.
- Accessible icon button names.
- Accessible image alt text.
- Color contrast that meets WCAG contrast targets.
- Reduced-motion support.
- Screen-reader announcements for dynamic cart totals, notifications and status changes.
- Modal focus containment and restoration.

Accessibility is verified through manual testing and automated checks; it is not guaranteed by a component library alone.

## 12. Interaction and Motion

- Motion is brief and purposeful.
- Use native CSS transitions for hover, focus, menu, modal and feedback changes.
- Avoid layout-wide animations.
- Respect `prefers-reduced-motion`.
- Do not use motion to communicate critical status alone.

## 13. Client-Confirmation Items

The following UI decisions need client input:

- Official brand identity and logo.
- Preferred homepage composition.
- Actual categories and navigation depth.
- Product image style and catalogue.
- Delivery and return messaging.
- Support and contact presentation.
- Guest versus account preference after demo review.
- Any additional policy pages or required fields.

## Phase 14.1 — Elite China Hub

The product still life leads into business links, categories, featured items, sourcing guidance and new arrivals. Search, category navigation and local orders remain available on mobile. Use the navigation drawer for order history on small screens.


### Phase 14.1 sourcing refinement

The port hero leads to Shop products and Source a product. Business links open targeted guide topics. The shop defaults to newest first. Product pages link to wholesale guidance.
Shop and search results use one catalogue search field, beside the title on desktop and below it on mobile. Typing returns results to page one.


## Phase 14.2 — Business Suite

The port image appears beside the login form at desktop widths. A grouped charcoal sidebar collapses to named icons at 1000 px and above. Smaller screens use the navigation drawer. Escape returns focus to its trigger. Tables scroll inside their own regions, with row actions in a dialog. Product and category forms use visible labels. Stock adjustments accept signed changes with an expected balance and a required reason.

A single sales day shows each order’s contribution. Multiple days show a revenue trend and expandable daily totals. The status chart has matching counts in text. Recent orders and alerts lead to the corresponding records or filters. Category display order affects storefront category placement without changing the default order for unconfigured categories.
