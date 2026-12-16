# 05 - Technical Architecture

## 1. Approved Stack

Confirmed technologies:

- React
- Vite
- JavaScript and JSX
- Plain CSS and CSS Modules
- React Router
- Zustand
- Lucide React
- Recharts
- Browser LocalStorage
- Git and GitHub
- Netlify

Explicit exclusions:

- TypeScript
- Tailwind CSS
- Backend services
- Production database
- Production authentication
- Real payment providers
- Unapproved package dependencies

Dependencies must be justified and remain minimal.

## 2. Architectural Goals

- Separate UI, state, business logic and persistence.
- Keep storefront and administration data shared.
- Favor reusable components.
- Keep the prototype easy to replace or extend.
- Avoid coupling UI components directly to LocalStorage.
- Make future API integration predictable.
- Preserve browser persistence and recovery behavior.

## 3. Proposed Project Structure

```text
src/
  app/
    App.jsx
    routes.jsx
    providers.jsx
  assets/
  components/
    ui/
    storefront/
    admin/
  features/
    catalogue/
    cart/
    wishlist/
    checkout/
    customer/
    orders/
    inventory/
    discounts/
    delivery/
    settings/
  pages/
    storefront/
    admin/
  routes/
  stores/
  services/
  data/
  hooks/
  utils/
  styles/
public/
docs/
```

This structure is a proposed implementation organization. It may change when implementation phase approval begins if a documented adjustment improves maintainability.

## 4. Routing Architecture

React Router should separate public and administration layouts.

Recommended groups:

- Public storefront routes.
- Customer account/order routes.
- Checkout routes.
- Administrative routes.
- Not-found and error routes.

Routing rules:

- Layout components should not own business logic.
- Route guards only simulate access for the prototype.
- Admin guard behavior must not be described as secure authorization.
- Direct route links must load valid records or show not-found states.
- Route parameters must be decoded and validated.

## 5. Reusable Components

Proposed shared UI components:

- Button
- TextField
- Select
- Checkbox
- RadioGroup
- Modal/Dialog
- Drawer
- Badge
- Card
- EmptyState
- LoadingState
- ErrorState
- Pagination
- Breadcrumb
- Toast/Notification
- IconButton
- Table
- Tabs
- ImageGallery
- QuantitySelector
- SearchInput
- DataTable
- PageHeader

Storefront and admin components may compose the shared UI components but should not share data assumptions directly.

## 6. State Management

Zustand is the approved state-management library.

Proposed stores:

- `catalogueStore`
- `categoryStore`
- `cartStore`
- `wishlistStore`
- `customerStore`
- `orderStore`
- `discountStore`
- `deliveryStore`
- `adminSessionStore`
- `storeSettingsStore`

The store boundaries may be consolidated only if it does not reduce clarity.

Store rules:

- State actions must use service-layer validation.
- Components should select only required state.
- Derived values should use selectors or memoization.
- Stores must not directly reference DOM APIs.
- Cross-store updates must go through named service functions.
- Loading and error state should be observable.

## 7. Service Layer

Proposed service modules:

- `productService`
- `categoryService`
- `inventoryService`
- `cartService`
- `wishlistService`
- `checkoutService`
- `orderService`
- `customerService`
- `discountService`
- `deliveryService`
- `settingsService`
- `storageService`

Services are responsible for:

- Business validation.
- Immutable cart/order calculations.
- LocalStorage reads and writes.
- Demonstration reset and seed behavior.
- Consistent entity updates.
- Converting storage failures into user-friendly application errors.

UI components must not contain core pricing or inventory rules.

## 8. Persistence Strategy

Browser LocalStorage is confirmed.

Requirements:

- Use a named key per aggregate or one namespaced application key.
- Include a version and migration metadata.
- Validate parsed JSON before use.
- Use demo seed data on first load.
- Recover safely from malformed data.
- Provide reset behavior.
- Persist only fictional demonstration values.
- Avoid real credentials and real card data.

Proposed data root:

```js
{
  version: 1,
  initializedAt: "...",
  entities: {},
  meta: {}
}
```

The exact root shape is confirmed in `06-DATA_MODELS.md`.

## 9. Initialization and Seed Behavior

At startup:

1. Read LocalStorage.
2. Parse and validate the root.
3. If missing or unsupported, initialize or migrate according to the approved version policy.
4. Seed fictional demonstration data.
5. Persist initialization only after validation.
6. Expose initialization status to the UI.

Reset behavior must:

- Remove Velora application keys only.
- Restore demonstration data.
- Clear active demo session.
- Clear cart and wishlist or restore a documented sample state.
- Require confirmation.
- Explain that reset affects the current browser only.

## 10. Error Handling

Error categories:

- Validation error.
- Not-found error.
- Persistence error.
- Initialization error.
- Checkout/business-rule error.
- Unexpected application error.

Rules:

- Return structured error objects.
- Map known errors to UI messages.
- Do not expose stack traces or raw storage details.
- Use route and component error boundaries.
- Keep failed operations from partially updating in-memory and stored state.

## 11. Utilities and Formatting

Provide shared utilities for:

- NGN currency formatting.
- Dates and time.
- Slugs.
- IDs/reference numbers.
- Validation.
- Sorting.
- Deep-copying immutable snapshots.
- Safe JSON parsing.
- Search matching.

Use prototype-safe ID generation. Final production IDs require backend allocation.

## 12. Data Access Abstraction

All storage operations must be wrapped in repository or service functions. Future API integration should replace repository implementations rather than components or pages.

Proposed interface:

```js
// Conceptual only
getAll()
getById(id)
create(input)
update(id, changes)
remove(id)
```

No API implementation is included in this phase.

## 13. Future API Integration Approach

Future integration should:

- Preserve current service method names where practical.
- Move validation that protects business rules to the backend.
- Replace LocalStorage repositories with HTTP repositories.
- Introduce a secure authentication provider.
- Never trust browser-calculated totals or inventory.
- Return server-generated order references and totals.
- Implement optimistic concurrency only after backend support exists.
- Keep UI independent of the HTTP client implementation.
- Document network loading, timeout and retry behavior.

## 14. Security and Prototype Boundaries

The prototype must:

- Avoid real credentials.
- Avoid real payment card fields.
- Clearly label simulated authentication.
- Render user content safely.
- Validate LocalStorage data.
- Avoid exposing administrative data in public routes.

Route separation is only a prototype UX boundary, not production security.

## 15. Build and Deployment

- Vite development and production builds.
- Static Netlify deployment.
- Client-side routing requires a Netlify redirect configuration or equivalent.
- Environment variables must remain optional and documented.
- No secrets should be committed or exposed through `VITE_*` variables.

## Phase 14.1 — Elite China Hub

CatalogueCard shares product presentation across home, shop, category and wishlist routes. Branding defaults come from appConfig and settingsStore. Native modal dialogs provide drawer keyboard containment. Storefront routes stay lazy. No additional runtime dependencies.


### Phase 14.1 sourcing refinement

The lazy /sourcing route uses a topic query parameter. Catalogue hydration uses includeEquipment in catalogueService to merge the new range into existing demo data.


## Phase 14.2 — Business Suite

The router loads AdminLayout and individual modules lazily. Dashboard and Reports share BusinessOverview, which imports Recharts only in the administration path. businessSummary.js provides date filtering, inventory summaries, comparisons, rankings and escaped CSV. The header, metrics, filter toolbar, scrollable table and row actions are reusable. No new dependencies, backend, payment or authentication services.
