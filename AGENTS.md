# AGENTS.md - AI Coding Assistant Instructions

## 1. Project Purpose

Velora is a professional, interactive, single-vendor e-commerce prototype for presentation to a prospective client. Use the documentation as the source of approved requirements.

The prototype is not a production system. Authentication and payments must remain simulated unless the client approves and documents a production transition.

## 2. Authoritative Documents

Read these documents before implementation:

1. `docs/01-PROJECT_OVERVIEW.md`
2. `docs/02-FUNCTIONAL_REQUIREMENTS.md`
3. `docs/03-UI_UX_DESIGN.md`
4. `docs/04-DESIGN_SYSTEM.md`
5. `docs/05-TECHNICAL_ARCHITECTURE.md`
6. `docs/06-DATA_MODELS.md`
7. `docs/07-DEVELOPMENT_ROADMAP.md`
8. `docs/08-TESTING_REQUIREMENTS.md`
9. `docs/09-PRODUCTION_TRANSITION.md`

The project overview is the primary source for approved requirements. Do not silently contradict it.

## 3. Approved Technology Stack

- React
- Vite
- JavaScript and JSX only
- Plain CSS and CSS Modules
- React Router
- Zustand
- Lucide React
- Recharts
- Browser LocalStorage
- Git and GitHub
- Netlify

Explicitly prohibited unless separately approved:

- TypeScript
- Tailwind CSS
- Backend framework or database for the prototype
- Real payment SDKs
- Production authentication services
- Additional UI/component libraries
- State libraries other than Zustand
- Unnecessary runtime dependencies

Add dependencies only when the task requires a justified capability not available in the approved stack.

## 4. Scope Rules

- Implement only the current approved phase.
- Do not advance to a later roadmap phase without phase approval.
- Do not begin application development during the documentation phase.
- Do not collect real customer information.
- Do not include real credentials or payment data.
- Use fictional demonstration data only.
- Do not invent actual client information.
- Do not claim that a simulated feature is production-secure.
- Do not implement third-party vendors or marketplace behavior.
- Do not add backend or cloud database behavior to the prototype.
- Do not select production providers that remain client decisions.

## 5. Architectural Rules

- Follow the structure in `docs/05-TECHNICAL_ARCHITECTURE.md`.
- Separate UI components, Zustand state, service logic and data access.
- Do not put business rules directly in pages or presentation components.
- Use a service/repository abstraction for LocalStorage operations.
- Use Zustand for application state.
- Use React Router for navigation.
- Use Lucide React for icons.
- Use Recharts for dashboard analytics.
- Keep components reusable and domain-focused.
- Avoid circular imports.
- Avoid global DOM and storage access outside the persistence layer.
- Recalculate pricing and totals through shared service functions.
- Use immutable order snapshots.
- Preserve the separation of storefront and administration layouts.
- Route guards are prototype UX only, not production security.

## 6. JavaScript and Component Standards

- Use JSX and modern JavaScript.
- Do not use TypeScript syntax or type annotations.
- Use descriptive component and file names.
- Use named exports or the project's established export convention once defined.
- Keep components focused; extract meaningful reusable behavior.
- Prefer derived values and selectors over duplicated state.
- Use PropTypes only if the project adopts it as a justified dependency; do not add a default dependency solely for this convention.
- Keep render logic straightforward and readable.
- Do not mutate Zustand state or stored objects.
- Use constants for status values and configuration keys.
- Avoid magic strings in repeated business logic.
- Sanitize/validate user input before storage or use.
- Escape React-rendered user content naturally; do not implement unsafe HTML unless explicitly approved.

## 7. CSS Standards

- Use plain CSS and CSS Modules.
- Do not use Tailwind CSS.
- Implement mobile-first responsive styles.
- Use design tokens for approved colors and common spacing.
- Preserve the provisional palette until the client confirms branding.
- Keep CSS Modules component-local.
- Use global CSS only for reset, tokens and cross-application foundations.
- Use semantic class names.
- Respect `prefers-reduced-motion`.
- Maintain visible focus and readable contrast.
- Avoid large or distracting animations.

## 8. Data and Persistence Standards

- Store prices and totals as integer kobo values.
- Use ISO 8601 strings for dates.
- Use string IDs and references.
- Validate parsed LocalStorage data before use.
- Include schema versioning.
- Use explicit migration functions.
- Never silently overwrite malformed or unsupported persisted data.
- Provide demonstration reset behavior.
- Seed fictional information only.
- Store no real card details or credentials.
- Keep the prototype reset bounded to Velora storage keys.
- Keep UI components independent of LocalStorage implementation details.

## 9. Validation and Error Handling

- Validate required fields.
- Trim and reject whitespace-only text.
- Prevent negative prices and inventory quantities.
- Validate duplicate slugs and SKUs.
- Prevent circular category relationships.
- Prevent invalid variant combinations.
- Prevent sale prices higher than base prices.
- Validate discount date ranges and limits.
- Reject invalid checkout submissions.
- Recalculate order totals in the service layer.
- Return structured and predictable errors.
- Map storage and validation failures to accessible UI messages.
- Do not expose raw stack traces or internal storage details.
- Include loading, empty, not-found and error states.

## 10. Accessibility Standards

- Use semantic HTML.
- Maintain heading hierarchy.
- Associate labels with inputs.
- Use keyboard-operable controls.
- Provide visible focus.
- Provide accessible names for icon-only buttons.
- Use meaningful image alt text.
- Trap and restore dialog focus.
- Announce dynamic notifications and status changes.
- Do not communicate status by color alone.
- Support reduced motion.
- Test with keyboard and, when available, screen readers.

## 11. Documentation Requirements

For implementation changes:

- Update relevant functional requirements.
- Update UI/UX documentation for user-visible behavior.
- Update design system documentation for reusable visual changes.
- Update architecture documentation for structural or dependency changes.
- Update data models for schema changes.
- Update roadmap status and verification evidence.
- Update testing requirements for new behavior.
- Update production transition notes for future-only decisions.
- Update README status if project capabilities change.

Documentation must distinguish confirmed requirements from proposals and unresolved client decisions.

## 12. Testing Expectations

Before declaring a phase complete:

- Run the smallest relevant test command.
- Verify the build.
- Exercise critical storefront flows.
- Exercise affected admin workflows.
- Verify shared data and persistence.
- Verify responsive behavior.
- Verify keyboard/accessibility behavior.
- Verify loading, empty and error states.
- Test invalid input and boundary cases.
- Document known defects and verification results.

Add tests for behavior introduced or fixed, but avoid trivial tests that restate implementation details.

Follow `docs/08-TESTING_REQUIREMENTS.md`.

## 13. Coding Workflow

Before editing:

1. Read the relevant documentation.
2. Inspect the existing project state.
3. Identify all files and dependencies involved.
4. Prefer a surgical implementation.
5. Preserve existing behavior.
6. Update directly related documentation.
7. Validate with the smallest meaningful command.

Before adding a package:

1. Check whether approved packages already cover the need.
2. Verify that the dependency is justified.
3. Record the reason.
4. Obtain approval if the roadmap requires it.

Do not initialize Vite or install dependencies during documentation-only work.

## 14. Phase Approval Process

No implementation phase is complete until:

- All phase deliverables exist.
- Acceptance criteria pass.
- Documentation is synchronized.
- Relevant tests pass.
- Known defects are recorded.
- Required client or project approval is received.

Stop and request approval after:

- Documentation phase completion.
- Material requirement change.
- Major architecture change.
- Addition of an unapproved dependency.
- Start of a production transition.

## 15. Completion Reporting

Final implementation reports must state:

- Files created or updated.
- Features completed.
- Documentation updated.
- Tests executed and results.
- Known defects or unresolved decisions.
- Dependencies added or removed.
- Whether client approval is required before the next phase.

## 16. Permanent Boundaries

- React + Vite is approved.
- JavaScript and JSX are the only implementation languages.
- Plain CSS/CSS Modules are approved; Tailwind is not.
- Zustand, React Router, Lucide React and Recharts are approved.
- LocalStorage is the prototype persistence mechanism.
- No backend or production database is included.
- Authentication and payments are clearly simulated.
- Netlify is the prototype deployment target.
- Production technologies are selected only after separate approval.