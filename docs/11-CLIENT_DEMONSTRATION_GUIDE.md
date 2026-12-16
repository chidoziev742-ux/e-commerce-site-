# Velora Client Demonstration Guide

## Purpose

Velora demonstrates a premium single-vendor lifestyle e-commerce experience using fictional data and simulated commerce behavior.

## 10–15 Minute Sequence

1. Open the home page and explain the premium visual direction.
2. Browse shop categories and search for a product.
3. Open a product, select a variant and change quantity.
4. Add the product to the wishlist and cart.
5. Apply coupon `WELCOME10` or `VELORA5000`.
6. Complete a fictional checkout.
7. Select a successful, failed or cancelled simulated payment outcome.
8. Open the successful order confirmation and track the order.
9. Enter `/admin/login` and use the demonstration access button.
10. Show the dashboard, product, inventory and order modules.
11. Change a demonstration setting or display branding.
12. Explain browser reset and prototype limitations.

## Customer Storefront

Demonstrate:

- Responsive navigation and category discovery.
- Search, filters, sorting and pagination.
- Product galleries and fictional variants.
- Wishlist persistence.
- Shopping cart quantity and stock validation.
- Demonstration coupon validation.
- Guest checkout with fictional information.
- Successful, failed and cancelled payment simulations.
- Order confirmation and local tracking.

## Administration

Demonstrate:

- Dashboard metrics and charts.
- Product and category management.
- Publishing, archiving and editing.
- Structured attributes and variants.
- Inventory adjustments and stock status.
- Order processing and cancellation.
- Fictional customer history.
- Coupon and delivery configuration.
- CSV reporting export.
- Branding and announcement settings.
- Scoped demonstration reset.

## Fictional Checkout Information

Use only fictional values:

- Name: `Ada Demo`
- Email: `ada.demo@example.com`
- Phone: `+2348000000001`
- Address: `10 Demo Avenue`
- City: `Ikeja`
- State: `Lagos`
- Postal code: `100001`

Do not enter real personal, card or bank information.

## Demonstration Coupons

- `WELCOME10` — 10 percent discount with a configured minimum subtotal.
- `VELORA5000` — fixed NGN 5,000 discount with a configured minimum subtotal.

## Demonstration Administration Access

Open `/admin/login` and enter the page using the dedicated demo access button. It is not production authentication and any browser session state is not secure.

## Resetting the Prototype

Use **Administration → Settings → Demonstration Data Management**.

Choose only the reset action appropriate to the demonstration. Full reset restores seed data and clears browser-local Velora orders, cart, wishlist, inventory adjustments and operation journal records.

Reset does not remove unrelated browser data.

## Prototype Boundaries

The following are not operational:

- Real authentication.
- Real payments or refunds.
- Real bank accounts or card processing.
- Real delivery.
- Production customer privacy.
- Cross-device synchronization.
- Production analytics and accounting.

All data is stored in the current browser and can be reset.


## Phase 14.2 — Business Suite

Open /admin/login and choose Enter demo administration. Use View store to place fictional orders. Return to /admin to open an order from Overview, review its items, and move it through processing, shipped and delivered. Use a separate placed order for cancellation. Check the Customers and Reports screens before and after cancellation. Report dates use UTC. Only use the reset controls in a disposable demo profile.
