# 04 - Design System

## 1. Purpose

This design system defines reusable visual rules for the storefront and administration dashboard. Components should remain consistent while allowing brand configuration.

## 2. Colour Tokens

### 2.1 Confirmed Provisional Palette

| Token | Value | Intended use |
|---|---|---|
| `--color-charcoal` | `#24211F` | Primary text, dark surfaces, strong emphasis |
| `--color-ivory` | `#F8F4ED` | Page background, warm surfaces |
| `--color-muted-gold` | `#A58B5D` | Premium accents, selected states, highlights |
| `--color-sand` | `#DCCBB9` | Dividers, soft backgrounds, secondary surfaces |
| `--color-white` | `#FFFFFF` | Cards, content surfaces |

### 2.2 Semantic Tokens

The following colors are proposed implementation tokens and should be implemented with accessible contrast:

- `--color-text-primary`: charcoal
- `--color-text-secondary`: charcoal at appropriate opacity or a validated dark neutral
- `--color-border`: sand or a darker validated neutral
- `--color-accent`: muted gold
- `--color-accent-hover`: darker validated gold
- `--color-page`: ivory
- `--color-surface`: white
- `--color-success`: a WCAG-valid green
- `--color-warning`: a WCAG-valid amber
- `--color-danger`: a WCAG-valid red
- `--color-info`: a WCAG-valid blue

Exact success, warning, danger and information colors remain implementation proposals and must pass contrast verification.

### 2.3 Usage Rules

- Ivory is not always the card background; white cards should separate content from the warm page.
- Muted gold must not be used for body text at weak contrast.
- Status must include text and, where useful, icons.
- User-configurable branding must only override approved brand roles.

## 3. Typography

### 3.1 Font Strategy

No external font is approved. The implementation should use a performant system font stack unless the client later confirms a font.

Proposed CSS stack:

- Sans/neutral: `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`
- Editorial headings: a configured serif or system-serif stack may be proposed only after visual approval.

The client has not confirmed a licensed or external font.

### 3.2 Type Scale

Proposed rem-based scale:

- Display: 3rem / 1.05
- H1: 2.25rem / 1.15
- H2: 1.75rem / 1.2
- H3: 1.375rem / 1.25
- H4: 1.125rem / 1.35
- Body: 1rem / 1.6
- Small: 0.875rem / 1.5
- Caption: 0.75rem / 1.4

Scale values must be responsive but not reduce text below readable size.

### 3.3 Typography Rules

- Use sentence case unless a brand requirement calls for otherwise.
- Avoid uppercase-only paragraphs.
- Use font weight and size rather than color alone for hierarchy.
- Currency and numeric totals use tabular-style rendering where supported.

## 4. Spacing

Use a 4px base unit.

Proposed tokens:

- `--space-1`: 4px
- `--space-2`: 8px
- `--space-3`: 12px
- `--space-4`: 16px
- `--space-5`: 20px
- `--space-6`: 24px
- `--space-8`: 32px
- `--space-10`: 40px
- `--space-12`: 48px
- `--space-16`: 64px

Use consistent container gutters:

- Mobile: 16px
- Tablet: 24px
- Desktop: 32px
- Wide: 48px

## 5. Layout and Breakpoints

- Use CSS Grid and Flexbox.
- Avoid hard-coded viewport widths.
- Use `.container` or equivalent for page max-width.
- Proposed content max-width: 1280px.
- Proposed breakpoints: 480px, 640px, 1024px and 1280px.
- Use CSS Modules or plain CSS with consistent class conventions.

## 6. Buttons

### 6.1 Variants

- Primary: charcoal background, white text.
- Secondary: bordered surface, charcoal text.
- Accent: muted-gold background, text validated for contrast.
- Ghost: transparent, charcoal or gold text.
- Danger: semantic red surface or text with confirmation.
- Link: text-only navigation with underline on hover/focus.

### 6.2 States

Each button requires:

- Default.
- Hover.
- Active/pressed.
- Focus.
- Disabled.
- Loading where applicable.

Use at least 44px height for primary mobile actions. Do not rely on hover to expose behavior.

## 7. Forms

### 7.1 Fields

- Always use visible labels.
- Use 44px minimum control height.
- Use consistent 8px or 12px radius.
- Show helper text below the field.
- Show errors next to the field and in a form summary for complex validation.
- Preserve values after errors.

### 7.2 Field States

- Default.
- Hover.
- Focus.
- Filled.
- Disabled.
- Read-only.
- Valid.
- Invalid.

Use `aria-invalid`, `aria-describedby` and associated label elements.

## 8. Cards

Card variants:

- Product card.
- Category card.
- Metric card.
- Summary card.
- Order card.
- Feature or support card.

Rules:

- Consistent border radius.
- Subtle border or shadow, not heavy elevation.
- 12px or 16px radius is proposed.
- Preserve consistent card content height where appropriate.
- Interactive cards must expose a clear affordance and full keyboard behavior.

## 9. Tables

- Use semantic table markup.
- Sticky headers only where useful.
- Align numeric fields consistently.
- Provide row actions with accessible names.
- Avoid excessive columns on small screens.
- Convert tables to cards or a scoped horizontal layout on mobile.
- Include empty and loading states.

## 10. Badges

Use text badges for:

- Stock status.
- Discount status.
- Order status.
- Payment status.
- Account status.
- Publication status.

Badge rules:

- Include text.
- Use semantic color plus icon or text.
- Avoid overcrowding product cards.
- Keep status wording consistent across customer and admin views.

## 11. Dialogs

- Use semantic dialog patterns or equivalent accessible behavior.
- Trap focus.
- Restore focus after close.
- Escape key closes non-destructive dialogs.
- Confirm consequential actions.
- Make destructive actions difficult to trigger accidentally.
- Mobile dialogs become sheets or near-full-width panels.

## 12. Notifications

Use an accessible toast or notification region with:

- Short message.
- Semantic state.
- Optional action.
- Short auto-dismiss duration.
- No loss of critical information due to dismissal.

Announce success and error notifications using an appropriate live region.

## 13. Icons

- Use Lucide React.
- Use current color.
- Use a 20px default icon size, 16px in compact controls and 24px for prominent actions.
- Add text labels to non-universal icons.
- Add `aria-hidden="true"` to decorative icons.
- Provide an accessible name for icon-only controls.

## 14. Images

- Use image aspect ratios appropriate to the content.
- Use `object-fit: cover` for uniform cards.
- Provide meaningful alt text.
- Use an elegant fallback for missing or invalid demo images.
- Do not include real or sensitive customer imagery.

## 15. Borders, Radius and Shadows

Proposed tokens:

- Radius small: 6px
- Radius medium: 10px
- Radius large: 16px
- Radius pill: 999px
- Border: 1px subtle neutral
- Card shadow: low-opacity soft shadow
- Dialog shadow: stronger but restrained elevation

Avoid excessive glass effects, gradients or decorative depth that conflicts with the premium retail direction.

## 16. Motion

- Page transitions: 150–250ms.
- Hover and control transitions: 120–180ms.
- Modal and drawer transitions: 180–240ms.
- Skeleton shimmer is optional and must respect reduced motion.
- Use `ease-out` or equivalent for state entrances.
- No bouncing or high-motion marketing effects.

## 17. CSS Architecture

Where CSS Modules are used:

- Follow component-local naming.
- Export semantic class names.
- Avoid global selectors except for base reset and design tokens.
- Plain CSS may be used for global tokens and layout foundations.

No Tailwind CSS is approved.

## 18. Accessibility Colour Verification

Before implementation approval:

- Verify charcoal on ivory and white.
- Verify white on charcoal.
- Verify text on muted gold.
- Verify success, warning, danger and focus colors.
- Verify non-text UI boundaries and focus indicators.

## 19. Phase 8 Implementation Status

The project foundation now includes a reusable component implementation and a development-only design preview.

Implemented foundations:

- Centralized custom-property tokens for approved colours, typography, spacing, radii, shadows, transitions and z-index layers.
- Semantic text, surface, border, success, warning, danger and information tokens.
- Common components for controls, cards, overlays, feedback, loading, empty/error states, navigation, pricing and quantities.
- Storefront presentation components for brand, announcement, header, navigation, cards, banner, newsletter and footer.
- Administration presentation components for page headings, statistics, search/filter controls, tables, status badges, form sections and action menus.
- CSS Modules for component-local styles.
- A development-only route at `/__design-system` for visual verification.

The preview route is excluded from production routing by Vite environment guards. It uses fictional demonstration content and locally generated placeholder imagery.

## 20. Phase 9 Storefront Imagery

The demonstration catalogue references Unsplash-hosted photographs through fixed CDN URLs. The photographs are associated by category and product type for visual presentation and must remain subject to Unsplash licensing terms. A local `product-fallback.svg` provides a graceful fallback where a photograph cannot load.

Local downloading was attempted during implementation but did not return usable files in the available environment. The project therefore uses external CDN URLs and records this as a known image-localization limitation rather than silently substituting unrelated assets.

## Phase 14.1 — Elite China Hub

Pair Georgia display type with system sans-serif. Use the restored palette of charcoal #24211F, ivory #F8F4ED, muted gold #A58B5D, sand #DCCBB9 and white #FFFFFF. The hero uses warm beige #EEE5D8. Use the original logo colours on black, with a compact symbol beside the wordmark. Use restrained corners, 4:5 product images and visible keyboard focus.
Storefront links stay free of underlines on hover and selection. Use colour changes, bold active navigation and visible keyboard focus.


### Phase 14.1 sourcing refinement

Use the warm port scene for the trade introduction and the product still life for the business feature. Active guide links use a solid charcoal fill.


## Phase 14.2 — Business Suite

Use the existing globe symbol and business name, a charcoal sidebar, sand active states and ivory workspace. White tables use compact uppercase column labels and visible keyboard focus. Metric values use tabular figures. Colour is paired with status text. Keep motion brief and respect reduced motion. The administration shell is styled separately from the storefront.
