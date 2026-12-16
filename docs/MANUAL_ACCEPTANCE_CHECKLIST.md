# Velora Manual Acceptance Checklist

## Pre-deployment

### Storefront
- [ ] Home page renders.
- [ ] Mobile navigation works.
- [ ] Storefront navigation has no horizontal overflow.
- [ ] Product search works.
- [ ] Category and attribute filters work.
- [ ] Product detail routes render.
- [ ] Variant selection is required and validated.
- [ ] Wishlist add/remove persists after refresh.
- [ ] Cart quantity and stock behavior works.

### Checkout
- [ ] Coupon `WELCOME10` validates under qualifying terms.
- [ ] Coupon `VELORA5000` validates under qualifying terms.
- [ ] Delivery option changes total correctly.
- [ ] Successful simulated payment creates one order.
- [ ] Failed payment preserves cart and stock.
- [ ] Cancelled payment preserves cart and stock.
- [ ] Order confirmation refresh remains available.
- [ ] Tracking retrieves only matching local order data.

### Administration
- [ ] Demo login and logout work.
- [ ] Protected routes redirect unauthenticated users.
- [ ] Product create/edit/archive/duplicate behavior works.
- [ ] Category create/edit/deletion behavior works.
- [ ] Inventory adjustments prevent negative stock.
- [ ] Order status transitions follow lifecycle rules.
- [ ] Eligible cancellation restores stock once.
- [ ] Customer history reflects qualifying paid orders.
- [ ] Coupon and delivery administration updates checkout.
- [ ] CSV export downloads safely.
- [ ] Branding persists after refresh.
- [ ] Demonstration reset requires confirmation.

### Technical
- [ ] `npm test` passes.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] `dist/` is generated.
- [ ] `_redirects` is present in `dist/`.
- [ ] No real credentials or keys are in source/build output.
- [ ] Design preview is absent from production routing.

## Post-deployment

- [ ] Deployed home page loads.
- [ ] Direct nested route navigation works.
- [ ] Browser refresh works on nested routes.
- [ ] `/admin/login` is reachable.
- [ ] Local assets and fallback image load.
- [ ] Mobile 360px and 390px layouts render.
- [ ] noindex metadata is present.
- [ ] Checkout messaging is clearly simulated.
- [ ] Browser-local data behavior is explained to reviewers.

Mark a browser interaction check passed only after it is actually performed. This checklist is not evidence of browser testing merely because it exists.
