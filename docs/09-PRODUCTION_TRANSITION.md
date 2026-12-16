# 09 - Production Transition

## 1. Purpose

This document describes how the approved prototype could transition to a production application. It does not authorize production implementation or select unapproved technologies. Every infrastructure, service provider and backend choice remains subject to client and technical approval.

## 2. Transition Principles

- Preserve the React storefront and administration experience where practical.
- Replace LocalStorage repositories with secure API repositories.
- Move authoritative validation and totals to the backend.
- Do not present prototype data or authentication as production secure.
- Use a phased migration.
- Complete security review before launch.
- Collect and process only information approved by the client.
- Comply with applicable Nigerian and international requirements as advised by qualified professionals.

## 3. Secure Authentication

Production authentication requires:

- Approved identity provider or first-party authentication system.
- Secure password handling or passwordless authentication.
- Email verification.
- Password reset.
- Session refresh and expiration.
- Rate limiting.
- Role and permission enforcement.
- Audit events for sensitive actions.
- Secure logout and account recovery.
- CSRF/XSS protection appropriate to the selected architecture.

Simulated authentication must be removed or isolated from production users.

## 4. Backend APIs

The prototype service interface should become a versioned HTTP API contract.

Backend responsibilities:

- Authentication and authorization.
- Product and category management.
- Inventory reservations.
- Cart ownership and pricing.
- Discount validation.
- Order creation.
- Payment verification.
- Delivery calculation.
- Store settings.
- Audit logging.
- Admin authorization.

API rules:

- Recalculate totals on the backend.
- Do not trust browser price or stock values.
- Use idempotency for order creation and payment callbacks.
- Validate every ownership boundary.
- Implement pagination and safe filtering.
- Return structured, documented errors.

## 5. Database

A relational database is proposed as a likely direction because the domain includes products, variants, inventory, customers and orders. The specific database technology must be selected separately after requirements and hosting decisions.

Expected entities:

- Users and roles.
- Customers and addresses.
- Categories and attributes.
- Products and variants.
- Inventory and adjustments.
- Carts and wishlists.
- Orders and order items.
- Payments.
- Discounts.
- Delivery options.
- Store settings.
- Audit events.

The database must support:

- Transactions.
- Referential integrity.
- Migration/version control.
- Concurrency-safe inventory.
- Backups and restore tests.
- Data retention and deletion policy.

## 6. Payment Gateways

The final payment provider has not been confirmed.

Before integration:

- Confirm supported Nigerian payment methods.
- Confirm provider availability and commercial terms.
- Use hosted checkout or secure provider SDK patterns as appropriate.
- Never collect or store raw card information in Velora.
- Verify payments using provider webhooks/server verification.
- Implement signed callback verification.
- Implement idempotent payment states.
- Support failure, pending and refund workflows.
- Use a sandbox environment before production.
- Document chargeback and reconciliation responsibilities.

## 7. Image Storage

Cloud image storage may be introduced after client approval.

Requirements:

- Approved object/image storage provider.
- Authentication for uploads.
- File type and size validation.
- Malware and content validation where applicable.
- Image resizing and optimization.
- CDN delivery if appropriate.
- Public/private URL separation.
- Image deletion lifecycle.
- Backup and retention policy.

No actual provider is selected in this phase.

## 8. Security

Production work should include:

- HTTPS.
- Secure secrets management.
- Environment separation.
- Least-privilege access.
- Input and output validation.
- Parameterized database access.
- Content security policy.
- Secure cookie/session configuration.
- CSRF and XSS defenses.
- Rate limiting.
- Dependency and container vulnerability checks.
- Security headers.
- Logging without sensitive fields.
- Regular patching.
- Incident and access revocation procedures.

Privacy and legal policies should be reviewed with qualified advisors.

## 9. Delivery Integration

Delivery integration depends on client decisions.

Future work may include:

- Delivery zones and fees.
- Pickup locations.
- Address validation.
- Shipping quote providers.
- Label and dispatch creation.
- Tracking webhooks.
- Proof-of-delivery status.
- Return routing.

Provider selection and live integration require a separate approved scope.

## 10. Email and SMS

Production communications may include:

- Transactional order confirmation.
- Delivery updates.
- Password reset.
- Account verification.
- Refund notices.
- Marketing messages only with client and privacy approval.

Provider, templates and consent rules require client decisions.

## 11. Monitoring and Operations

Production monitoring should cover:

- Application errors.
- API latency and availability.
- Payment success/failure.
- Order and inventory inconsistencies.
- Failed webhooks.
- Authentication abuse.
- Database health.
- Image/CDN delivery.
- Deployment and rollback status.

Alert recipients and provider choices are unresolved.

## 12. Analytics and Reporting

Prototype Recharts analytics can become production reporting once an approved data source exists.

Requirements:

- Server-generated or controlled report data.
- Business metric definitions.
- Time-zone handling.
- Data consistency.
- Access control.
- Export controls.
- Privacy review.
- Real financial reporting only after accounting rules are confirmed.

## 13. Data Protection and Retention

Before production:

- Document personal data collected.
- Establish purpose and legal basis with qualified advisors.
- Define retention periods.
- Implement account deletion/export if required.
- Restrict data access.
- Protect backups.
- Define customer support access.
- Define incident response.
- Avoid storing unnecessary payment details.

No real customer data should be added to the prototype.

## 14. Hosting and Deployment

Netlify may remain suitable for frontend deployment. Backend and database hosting remain unresolved.

The production architecture must document:

- Frontend hosting.
- API hosting.
- Database hosting.
- Image/CDN hosting.
- Domain configuration.
- Environments.
- Secrets.
- Deployment rollback.
- DNS and TLS.
- Performance and uptime targets.

## 15. Migration Approach

1. Finalize production requirements and service contracts.
2. Select approved providers.
3. Implement secure backend and database.
4. Add authentication and authorization.
5. Integrate payment in sandbox.
6. Integrate real image storage.
7. Import or seed only approved production catalogue data.
8. Test end-to-end in staging.
9. Complete security and privacy review.
10. Deploy in controlled stages.
11. Monitor and validate reconciliation.
12. Retire prototype data after migration approval.

## 16. Prototype-to-Production Boundary

The following must not carry forward unchanged:

- LocalStorage business authority.
- Fictional customer records.
- Simulated authentication.
- Demo payment identifiers.
- Browser-calculated security-sensitive totals.
- Admin route-only authorization.
- Reset endpoints or controls intended for prototype use.

## 17. Client Decisions Required

- Official business name and brand.
- Production catalogue and prices.
- Business and customer support details.
- Delivery zones and providers.
- Payment provider and accepted methods.
- Authentication expectations.
- Data retention and privacy requirements.
- Hosting budget and operational ownership.
- Domain and environments.
- Email/SMS providers.
- Accounting/reporting rules.
- Return and refund policy.

## 18. Phase 14 Prototype Readiness

The prototype is prepared for static Netlify deployment, but production transition requires:

- A secure backend API and relational database.
- Secure authentication and role-based authorization.
- A verified real payment integration.
- Server-authoritative inventory, pricing and order transactions.
- Production customer data protection and account controls.
- Payment reconciliation and refund operations.
- Persistent file/image storage and delivery-provider integration.
- Notifications, monitoring, backups and incident response.
- Formal security testing and operational acceptance.

Current prototype data exists only in browser LocalStorage. It is not synchronized across devices or production-safe for real customer transactions.

## Phase 14.1 — Elite China Hub

The domain printed on supplied artwork is unverified. Confirm domain ownership, contact channels, catalogue rights, pricing, wholesale terms, delivery, returns and production providers before launch. No hosting or production transition is authorized.
