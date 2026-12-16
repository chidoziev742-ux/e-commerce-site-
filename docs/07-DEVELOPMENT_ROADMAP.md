# 07 - Development Roadmap

## 1. Approval Process

Implementation must begin only after the client approves the functional, UI and technical documentation.

The roadmap is divided into phases. Each phase requires:

- A deliverable build or implementation increment.
- A focused verification checkpoint.
- Documentation updates where behavior is introduced.
- Explicit approval before the next phase begins.

No application code will be created under this documentation phase.

## 2. Phase Dependencies

```text
Documentation -> Foundation -> Shared Data -> Storefront Core
                                      -> Admin Core
Storefront Core + Shared Data -> Cart and Checkout
Cart and Checkout + Shared Data -> Orders and Inventory
Storefront + Admin + Orders -> Testing and Polish
Testing + Documentation -> Demo Deployment
```

## Phase 1 - Project Foundation

**Status:** Initialized and verified.

### Work

- Initialize Vite manually only after approval.
- Configure React and JavaScript/JSX.
- Establish project folders.
- Configure routing entry points.
- Establish base CSS tokens and reset.
- Create shared UI shell components.
- Add minimal global configuration.

### Dependencies

- Approved stack and documentation.

### Deliverables

- Running local application shell.
- Storefront and admin layout groups.
- Basic 404/error routes.
- Base design tokens.

### Acceptance Criteria

- App starts without TypeScript or Tailwind.
- Routes are defined and responsive.
- Minimal approved dependencies are installed.
- Documentation index remains accurate.

### Verification

- Build succeeds.
- Core routes render.
- No unapproved packages or application data are introduced.

## Phase 2 - Shared Data and Persistence

### Work

- Implement data models.
- Implement versioned LocalStorage adapter.
- Create fictional seed data.
- Implement reset behavior.
- Create Zustand stores.
- Implement catalogue, cart, wishlist and settings services.

### Dependencies

- Phase 1.

### Deliverables

- Shared versioned demo data.
- Store and service modules.
- Initialization and reset UI.
- Malformed storage recovery.

### Acceptance Criteria

- Seed data initializes once.
- Shared updates persist after refresh.
- Reset restores consistent demo data.
- Invalid storage is handled safely.

### Verification

- Persistence tests.
- Cross-store tests.
- Manual refresh and reset tests.

## Phase 3 - Storefront Experience

### Work

- Implement header, footer and navigation.
- Implement home, category, listing and search pages.
- Implement product detail.
- Implement wishlist.
- Implement responsive card layouts.
- Implement loading, empty and error states.

### Dependencies

- Phase 1 and Phase 2.

### Deliverables

- Complete customer discovery journey.
- Product filtering and sorting.
- Dynamic category and attribute display.
- Variant-aware product detail.

### Acceptance Criteria

- Storefront reflects configurable demo data.
- Invalid product/category routes show safe states.
- Search and filters work.
- Mobile, tablet and desktop layouts are usable.

### Verification

- Functional product browsing tests.
- Responsive testing.
- Accessibility smoke testing.

## Phase 4 - Cart and Checkout

### Work

- Implement cart line management.
- Implement stock validation.
- Implement delivery selection.
- Implement discount validation.
- Implement guest checkout.
- Implement optional demo account checkout.
- Implement payment simulation.
- Implement order confirmation.

### Dependencies

- Phase 2 and Phase 3.

### Deliverables

- End-to-end cart and checkout.
- Immutable demo order snapshots.
- Stock and inventory updates.
- Customer order access.

### Acceptance Criteria

- Guest checkout works.
- Invalid checkout cannot create an order.
- Totals and discount calculations are correct.
- No real payment details are requested.
- Admin order list receives successful orders.

### Verification

- Checkout test matrix.
- Validation tests.
- Inventory tests.
- Duplicate submission checks.

## Phase 5 - Administration Core

### Work

- Implement admin shell.
- Implement dashboard metrics.
- Implement product/category/attribute CRUD.
- Implement inventory management.
- Implement order management.
- Implement customer management.
- Implement discount and delivery settings.
- Implement branding/store settings.

### Dependencies

- Phase 1 and Phase 2.

### Deliverables

- Functional administration dashboard.
- Shared data editing.
- Analytics and recent activity.
- Simulated admin session.

### Acceptance Criteria

- Admin changes appear in the storefront.
- Products and inventory update correctly.
- Order statuses update timeline and customer view.
- Admin controls have confirmation for destructive actions.

### Verification

- CRUD testing.
- Shared-data verification.
- Admin responsiveness and accessibility checks.

## Phase 6 - Documentation

### Work

- Complete all project documentation.
- Resolve or record client decisions.
- Review consistency.
- Prepare implementation review.

### Dependencies

- Project overview and confirmed decisions.

### Deliverables

- This completed documentation set.
- README and AI coding instructions.
- Confirmed and unresolved decision register.

### Acceptance Criteria

- All required Markdown files exist.
- Overview remains preserved.
- No application code or dependencies are introduced.
- Pending decisions are clearly recorded.

### Verification

- Documentation completeness review.
- Cross-document consistency review.

## Phase 8 - Design System and Reusable Components

**Status:** Implemented and ready for verification.

### Work

- Extend design tokens and component foundations.
- Implement reusable common components.
- Implement storefront and administration presentation components.
- Add a development-only design system preview.
- Preserve existing foundation routes.

### Deliverables

- Shared component library foundations.
- Storefront and administration presentation modules.
- Responsive design tokens and CSS Modules.
- Accessible modal, drawer and notification patterns.
- Development-only `/__design-system` preview.

### Acceptance Criteria

- Components use the approved palette and no external UI framework.
- Placeholder routes remain intact.
- Production routing does not expose the design preview.
- Mobile and desktop layouts avoid horizontal page overflow.
- Keyboard and reduced-motion foundations are present.

## Phase 9 - Customer Storefront Development

**Status:** Implemented and ready for verification.

### Work

- Create shared categories and demonstration products.
- Add versioned Zustand/LocalStorage catalogue and wishlist persistence.
- Implement the complete storefront homepage and catalogue routes.
- Implement dynamic category and product detail routes.
- Implement search, filtering, sorting and pagination.
- Implement persistent wishlist interactions.
- Add fictional About, Contact and FAQ pages.

### Deliverables

- 7 configurable demonstration categories.
- 42 fictional demonstration products.
- Homepage, shop, category, product, wishlist and support routes.
- URL-aware shop search/filter state.
- Local SVG fallback for unavailable imagery.
- Responsive presentation components and mobile filter drawer.

### Verification

- Run lint and production build.
- Smoke-test storefront and administrative routes.
- Verify direct product/category routes.
- Verify source-level responsive and accessibility foundations.

## Phase 10 - Shopping Cart and Checkout

**Status:** Implemented and ready for verification.

### Work

- Create persistent cart state with variant and stock validation.
- Integrate cart actions into storefront and wishlist presentation.
- Implement cart totals, coupon validation and delivery estimates.
- Implement a responsive simulated checkout flow.
- Add demonstration payment outcomes.
- Persist immutable local order snapshots and inventory reductions.
- Implement order confirmation, tracking and account history.

### Deliverables

- Versioned cart and order LocalStorage stores.
- Demonstration coupons and delivery configuration.
- Cart, checkout, confirmation, tracking and account routes.
- Coordinated browser-only order finalization service.
- Clear non-production payment and authentication boundaries.

### Browser-only limitations

- LocalStorage is not a transactional database.
- Inventory, order and cart updates are subject to browser storage and concurrency limitations.
- Orders can only be retrieved from the browser that stored them.
- Simulated Paystack, Flutterwave and bank-transfer outcomes never process real money.

## Phase 11 - Administration Dashboard

**Status:** Implemented and ready for verification.

### Work

- Add demonstration admin session guards.
- Implement dashboard metrics and Recharts analytics.
- Implement product, category, inventory, order and customer administration.
- Implement persistent discount, delivery and branding settings.
- Implement reports and CSV export.
- Implement scoped demonstration reset controls.

### Deliverables

- Shared persistent admin session, discount, delivery, inventory and settings stores.
- Functional admin login and logout.
- Catalogue and category CRUD workflows.
- Idempotent cancellation and stock restoration behavior.
- Browser-native report export.
- Storefront branding integration.

### Known limitations

- Demo route guards and LocalStorage sessions are not production authorization.
- Reporting uses browser-persisted demonstration orders.
- Reset operations are scoped to Velora-owned keys and cannot provide database transactions.

## Phase 11.1 - Administration Corrections

**Status:** Implemented and ready for verification.

### Corrections

- Strict placed, processing, shipped, delivered and cancelled lifecycle transitions.
- Idempotent cancellation stock restoration for base and variant inventory.
- Structured product attributes and variants.
- URL-based image add, preview, remove and reorder controls.
- Inactive category filtering across storefront discovery and checkout.
- Controlled inventory adjustment state with status filtering.
- Product and order table sorting/pagination.
- Customer detail drawer and administration receipt printing.
- Store settings applied to storefront branding.
- Historical category snapshot fields for new orders.
- Fixed-coupon Naira/kobo validation and test coverage.

### Deferred

- Local image uploads and cloud storage.
- Advanced coupon restrictions and usage limits.
- Production authentication and backend services.

## Phase 14 - Deployment Preparation and Client Presentation

**Status:** Deployment preparation complete; public Netlify deployment remains pending.

### Deliverables

- Static Netlify build configuration.
- SPA redirect configuration.
- Deployment and presentation guides.
- Client feedback document.
- Manual acceptance checklist.
- Final privacy and image reconciliation.

### Verification

- Automated test suite: 20 passing tests.
- ESLint: passed.
- Production build: passed.
- Production publish directory: `dist`.
- SPA redirect: `public/_redirects`.
- Design preview excluded from production routing.

Public deployment and browser-based live acceptance testing have not occurred.

### Presentation polish

- Simple products use “Add to cart”; variant products use “Select options.”
- Navigation links use inherited text colour and no accidental browser underline.
- Mobile navigation and administration navigation use clean rounded surfaces without divider lines.
- Customer-facing copy avoids unnecessary internal “fictional” language.
- Prototype warnings remain visible where they are required for checkout and administration access.
- Newsletter signup is explicitly a local preview and does not claim to send a live subscription.

## Phase 12 - Storefront and Administration Integration

**Status:** Implemented and verified at automated/source level.

### Integration work

- Revalidate cart lines against current catalogue, category, publication, variant and stock data.
- Exclude unpublished and inactive-category products from storefront discovery and checkout.
- Introduce a browser-persisted operation journal for checkout attempts.
- Prevent repeated successful order finalization by stable checkout attempt identifiers.
- Add checkout total-review gating when coupon, delivery or catalogue totals change.
- Preserve a practical rollback snapshot for order, catalogue and cart mutations.
- Revalidate coupons and delivery options against current shared stores.
- Add historical category snapshots to newly finalized orders.
- Extend Node tests for shared cart, coupon, delivery, catalogue and order behavior.

### Verification

- Automated tests: 14 passed, 0 failed.
- ESLint: passed.
- Production build: passed.
- Browser interaction verification: unavailable in this phase.
- Browser bundle warning: the existing main bundle remains above 500 kB.

### Remaining risks

- LocalStorage operations remain non-transactional.
- Same-browser attempts are guarded, but cross-tab concurrency is not guaranteed.
- Refresh and partial storage failures require journal inspection and future recovery improvements.
- HTTP route smoke probes are not sufficient for browser interaction verification.

## Phase 13 - Testing, Optimization and Final Polish

**Status:** Implemented and verified at automated/source level. Browser interaction verification unavailable.

### Work performed

- Route-based code splitting with `React.lazy` and `Suspense` across storefront, administration, checkout and design-preview routes, with an accessible shared loading state.
- Split the 68 kB monolithic `AdminPages.jsx` into eleven focused page modules so Recharts loads only with dashboard/reporting routes.
- Product/category/hero image localization into optimized WebP assets under `public/images` with SVG fallback; 27 of 42 unique product source photos are localized, six category images are localized and 15 photo IDs remain remote (see `IMAGE_ATTRIBUTION.md`). The perfumes category also remains remote.
- Checkout retry fix: failed or cancelled attempts now clear the spent checkout attempt identifier so the next submission receives a fresh one instead of inheriting a failed journal entry.
- Presentation metadata: descriptive title, meta description, Open Graph, theme colour, SVG favicon and `noindex, nofollow` demonstration directives.
- Extended Node test suite with Phase 13 checkout recovery and reporting cases.

### Verification

- Automated tests: 20 passed, 0 failed (14 retained + 6 new).
- ESLint: passed, 0 problems.
- Production build: passed, chunk-size warning eliminated.
- Production preview: representative direct routes return the SPA shell correctly.

### Bundle measurements

| Metric | Before | After |
|---|---|---|
| Initial JS (entry) | 870.00 kB (gzip 250.46 kB) | 314.70 kB (gzip 100.40 kB) |
| Largest warning chunk | 1 × 870 kB single chunk | lazy admin-chart chunk 414.49 kB (on-demand only) |
| CSS | 39.19 kB single file | 35.65 kB + 3.46 kB admin module |
| Build warnings | 1 chunk-size warning | none |

### Known limitations

- Browser interaction verification was not available; HTTP 200 checks do not prove visual rendering.
- Full checkout recovery remains browser-local; no transactional guarantees.
- Netlify deployment remains Phase 14.

## Phase 7 - Testing and Quality

### Work

- Implement testable pure functions and services.
- Perform functional testing.
- Perform integration testing.
- Perform responsive testing.
- Perform accessibility testing.
- Perform persistence testing.
- Perform build verification.

### Dependencies

- Phases 3–5.

### Deliverables

- Test evidence.
- Defect log.
- Final prototype build.

### Acceptance Criteria

- Critical journeys pass.
- Known defects are documented.
- Accessibility smoke criteria pass.
- Build succeeds.

### Verification

- Follow `08-TESTING_REQUIREMENTS.md`.

## Phase 8 - Deployment and Presentation

### Work

- Deploy to Netlify after build verification.
- Configure SPA routing redirects.
- Verify demonstration URL.
- Prepare client demo data.
- Document known prototype boundaries.
- Present deployment and client feedback process.

### Dependencies

- Phase 7.

### Deliverables

- Demo URL.
- Deployment verification record.
- Presentation-ready prototype.

### Acceptance Criteria

- Direct routes work on Netlify.
- Refreshing routes works.
- No console-critical errors.
- Demo reset works.
- Prototype boundaries are visible.

## 3. Ongoing Documentation Requirements

At every implementation phase:

- Update affected functional requirements.
- Update data models for schema changes.
- Update UI/UX documentation for intentional behavior changes.
- Record unresolved decisions.
- Record dependencies added or removed.
- Record test coverage and known limitations.

## 4. Stop Points

The project must stop and obtain approval after:

- Documentation completion.
- Major architecture adjustment.
- Material scope change.
- Addition of a new dependency.
- Production transition decision.

## 5. Client Feedback Loop

After a prototype milestone:

1. Present the implemented scope.
2. Capture requested changes.
3. Distinguish bugs from scope additions.
4. Update documentation.
5. Obtain approval.
6. Continue only the approved work.
## Phase 14.1 — Elite China Hub storefront

Implementation pending owner acceptance. Keep the original 42 products and add four fictional items in Appliances and Tools. Highlight electronics and home goods first and rename the seed cleanser display while preserving its ID. Existing demo catalogues receive compatible additions without replacing saved records. Preserve simulated commerce and browser-local history.

## Phase 14.2 — Administration redesign

Implemented for owner review. The Phase 14.1 recovery checkpoint is Elite-China-Hub-14.1.zip, separate from the original Velora archive. Included the new Business Suite shell, login, analytics, management screens and responsive controls. The optional sample generator was deferred because the existing checkout transaction reads and clears the live cart. Use isolated checkout orders to demonstrate analytics.

## Phase 14.3 — Proposed acceptance and refinement

Scope to be confirmed by the owner after feedback. Deployment and production remain separate decisions.

## Phase 14.1 verification — 16 December 2026

- Recovery archive Velora-before-14.1.zip includes original tracked and untracked source, documentation and assets. Dependencies, build output and Git metadata are excluded.
- Baseline passed 20 tests. ESLint found a conditional operator selector in AdminLayout. Moving it before the redirect cleared the error.
- Initial redesign passed 22 tests, ESLint and Vite build. Initial JS changed from 315.48 to 316.12 kB, gzip from 100.62 to 101.39 kB and dist from 6,299,280 to 6,507,604 bytes. New local imagery accounts for most growth. Both builds printed a plugin timing advisory. Charts remain separate.
- Edge checked the home page at all eight requested widths and the shopping flow at 320 px. No document overflow was observed. Tested search, navigation and filter drawer Escape focus, wishlist, cart, fictional checkout, confirmation, tracking, admin login and branding restoration. Inspected category, product, account, contact, FAQ and About routes. External image requests were blocked during QA to exercise fallbacks.
- Remaining checks include physical devices, screen readers, printed output, remote source availability, full admin acceptance and client approval. The legacy VEL reference and coupon remain compatible. No deployment.
Sourcing refinement verification passed 24 tests, lint and build (318.51 kB initial JS, 102.26 kB gzip, 6,853,727 bytes total, plugin timing advisory). Edge found no document overflow at the eight requested widths on home, sourcing, shop, appliances and air fryer pages. Verified topic changes, contact preview navigation and persisted basket. Owner review remains pending.
Owner-approved navy/gold storefront refinement. All 25 tests, ESLint and build passed. Navy on gold measures 4.89:1 and dark gold on ivory measures 6.18:1. Browser review of new colours remains pending. No deployment or administration redesign.
Owner restored the previous charcoal, ivory and muted gold palette after the navy trial. Version 4 migrates matching v3 colours independently. All 26 tests, lint and production build passed. No deployment.

## Phase 14.2 verification — 17 December 2026

- Measured baseline before editing was 26 passing tests, clean lint, successful build, 318.64 kB initial JavaScript, 102.32 kB gzip and 6,854,277 bytes total. The baseline build printed a plugin timing advisory.
- Final npm test passed all 31 tests including five additions. npm run lint passed. npm run build passed with 313.95 kB initial JavaScript, 101.18 kB gzip and 6,851,851 bytes total. BusinessOverview and Recharts remain in a separate lazy chunk.
- Actual Edge runs in temporary profiles covered login, all ten admin modules, all eight requested widths, desktop collapse, Escape focus restoration, category creation, product creation and editing with attributes and a variant, stock adjustment and negative-result rejection, storefront visibility, simulated checkout, order search and progression, customer history and order links, coupon and delivery edits, report dates and CSV download, branding save and restore, and logout. No page-level horizontal overflow was detected in the measured views. The order list was empty in the initial width sweep. Populated order details, editor, inventory adjustment and dashboard received additional width checks. Remote Unsplash requests were blocked for fallback testing.
- Cancellation remained terminal after reload with no second action available. The automated suite covers repeated restoration rejection. No owner data was reset. Full reset, printed output, physical devices and screen readers were not tested in the browser.
- Screenshots in review/phase-14.2 are intermediate captures from isolated runs, so records vary by shot. The final Edge rerun was declined. The new per-order view for a single sales day, final table sizing, editor refinements and minor styling have build and source checks only. No public deployment. Phase 14.3 awaits separate owner approval.
