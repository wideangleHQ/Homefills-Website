# HOMEFILLS — VISUAL DESIGN SYSTEM

**Status:** single visual source of truth for every Homefills page (Homepage, Shop, Cart, and anything added later).
**Direction:** Playful Claymorphism + Neo-brutalist E-commerce UI.
**Audience:** designers and coding agents. Every rule below is meant to be implemented as written. Where a value is given, use that value.

Contents

1. Design principles
2. Anti-AI-slop rules (mandatory)
3. Colour system
4. Typography
5. Spacing, layout and grid
6. Shape: radius, borders, shadows, elevation
7. Claymorphism and neo-brutalism: how they combine
8. Buttons
9. Cards
10. Forms, inputs and selection controls
11. Navigation and e-commerce components
12. Imagery
13. Motion and interaction
14. Responsive behaviour
15. Accessibility
16. Performance
17. Content integrity
18. Design tokens (CSS)
19. Do / Don't summary
20. Quality checklist

---

# 1. DESIGN PRINCIPLES

Homefills is a consumer food brand selling spices, masala blends, superfoods and kitchen staples. The website must feel **youthful, welcoming, memorable, premium and trustworthy**, and it must sell.

1. **Shopping first.** Product discovery, clear prices and an obvious Add to Cart outrank every decorative choice.
2. **Playful, not childish.** Rounded shapes, pastel surfaces and bold outlines, applied with restraint. It must not look like a children's app, a game UI or a brutalist art experiment.
3. **Two styles, one system.** Claymorphism provides softness and depth on surfaces. Neo-brutalism provides contrast and confidence on interactive elements. Most components use one, few use both (see Section 7).
4. **Packaging is the hero.** Real Homefills packs are colourful. The interface stays calm enough that the packs lead.
5. **Intention over decoration.** Every colour, border, shadow, icon, badge and animation must communicate something. If it does not, remove it.
6. **Mobile is designed, not shrunk.** Phones get their own compositions (Section 14).

---

# 2. ANTI-AI-SLOP RULES (MANDATORY)

The site must not look generated from a generic UI prompt. These rules override any other section that seems to allow the opposite.

1. **No unnecessary skeleton loaders.** Show a loading state only while asynchronous data is genuinely pending. Never show skeletons for content that is already in the page, and never as decoration.
2. **No Lucide icon overuse.** Icons are allowed only where they carry function: search, cart, menu, close, carousel chevrons, minus/plus in quantity controls, remove (trash), filter, sort, and a check mark for a selected state. Do not put icons on headings, feature lists, section labels, text links or buttons whose label is already clear. Text links never carry trailing arrow icons; the underline is the affordance.
3. **No generic icon grids.** Never build rows of "icon in a coloured circle + heading + paragraph" cards to fill space.
4. **No floating badges.** No NEW, TRENDING, BESTSELLER, PREMIUM, HOT DEAL or similar labels unless backed by real product data and agreed with the client. The only standing badge is the explicit **Demo** label on placeholder content (Section 17).
5. **No decorative blobs.** No scattered circles, stars, squiggles, sparkles or floating shapes. Decorative shapes are allowed only as documented in Section 7.4.
6. **No gradients.** No gradient backgrounds, gradient text, glows or purple-blue gradients. Use solid colours and layered surfaces.
7. **No glassmorphism.** No backdrop blur and no translucent cards on shopping components. Overlays behind modals are a flat tint (Section 11.12).
8. **No SaaS layouts.** No dashboard chrome, stat tiles, or "feature/benefit" panel grids. This is a food shop.
9. **No repetitive section templates.** Adjacent sections must not share the same composition (for example, heading-left/content-right twice in a row). Each section's layout follows from its content.
10. **No pill overload.** Fully rounded shapes are reserved for the uses listed in Section 6.1. Buttons, cards, inputs and containers use the radius scale.
11. **No unnecessary animation.** No constant floating, pulsing, bouncing, spinning, marquee scrolling or reveal-on-every-scroll.
12. **No artificial urgency.** No countdown timers, low-stock warnings, "X people viewing" or sales counters.
13. **No invented social proof.** No fabricated reviews, ratings, testimonials, customer counts or popularity claims. Placeholder content must be labelled Demo (Section 17).
14. **No random imagery.** Use the real Homefills assets in `src/assets/Images`. Never substitute stock photography for products.
15. **No filler decoration.** Empty space is intentional. Do not fill gaps with shapes, labels, icons or extra cards.
16. **No inconsistent components.** Radius, border width, shadow and colour come from the tokens in Section 18. A component may not invent its own.
17. **No display type everywhere.** TRT Structa Pro is for headlines (Section 4.2). Product names, prices, buttons and body text are Manrope.
18. **No emoji as interface icons.**
19. **No unnecessary tooltips.** Obvious actions get no explanatory popovers.
20. **No decorative interaction effects.** Every hover, press and transition reports a real state change.

**Core principle: design with intention, not decoration.**

---

# 3. COLOUR SYSTEM

## 3.1 Core palette

These HEX values are fixed. Do not tint, shift or substitute them, and do not create page-specific palettes.

| Token name | HEX | Purpose |
|---|---|---|
| Vanilla Cream | `#FEF9ED` | Main website background |
| Playful Coral | `#FF633D` | Primary actions and interactive emphasis |
| Sunshine Yellow | `#FFD23F` | Promotions, offers, attention |
| Soft Lavender | `#DCCBFA` | Category surfaces, supporting cards |
| Pastel Mint | `#E8F5CB` | Natural food and ingredient collections |
| Powder Blue | `#DCEBFF` | Supporting category surfaces |
| Bubblegum Pink | `#F28AB5` | Occasional promotional accents |
| Soft Black | `#171717` | Headings, text, borders, hard shadows |
| White | `#FFFFFF` | Product surfaces, content cards |
| Muted Text | `#66615B` | Secondary information |

## 3.2 Derived tokens

Only the colours below may be added to the core palette, and only for the stated purpose. A component may not introduce any other colour.

| Token | Value | Purpose |
|---|---|---|
| Coral Pressed | `#E84E28` | Primary button active (pressed) fill |
| Coral Hover | `#FF7A59` | Primary button hover fill |
| Coral Text | `#C2381A` | Coral-coloured **text** (links, active labels) on Vanilla Cream or White only |
| Coral Soft | `#FFE1D6` | Coral-tinted surfaces (selected filter chips, coral promo backgrounds behind text) |
| Yellow Soft | `#FFF0B8` | Category surface, demo-label fill, offer notes |
| Pink Soft | `#FBDCE8` | Category surface |
| Line | `#D8D2C4` | Hairline dividers and decorative 1px borders |
| Disabled Surface | `#EEE9DC` | Disabled controls |
| Muted on Dark | `#A8A29A` | Secondary text on Soft Black |
| Success | `#2F6B3A` | Confirmations, savings, "FREE" |
| Error | `#B3261E` | Errors |
| Brand Logo Orange | `#DB9444` | The Homefills logo artwork only. Never used for UI |

**Royal Purple `#902E91` is retired.** It appears in no component, surface or text. The previous lemon, turmeric, purple and peach palette is fully replaced by this section.

## 3.3 Distribution

Visual guidelines for a full page, not quotas per section:

- About 55% warm neutral (Vanilla Cream, White).
- About 25% pastel surfaces (Lavender, Mint, Powder Blue, Yellow Soft, Pink Soft).
- About 15% bright accents (Coral, Sunshine Yellow, Bubblegum Pink).
- About 5% dark (Soft Black text blocks, the footer, the announcement bar).

## 3.4 Colour roles and psychology

These are design associations, not promised psychological or conversion effects.

| Colour | Role |
|---|---|
| Vanilla Cream | Warmth, comfort and breathing space. The default page background |
| Coral | The single action colour. Add to Cart, Shop Now, primary CTAs, selected states that represent an action |
| Sunshine Yellow | Attention: offers, the cart progress milestones, promotional surfaces, the closing call to action |
| Lavender | Friendly discovery: category surfaces, testimonials section |
| Mint | Fresh and natural: superfoods, whole ingredients, staples |
| Powder Blue | Calm supporting surfaces |
| Bubblegum Pink | Occasional promotional accent. Never more than one pink element per viewport |
| Soft Black | Legibility and structure: text, outlines, hard shadows, the footer |

## 3.5 Usage rules

1. Vanilla Cream is the dominant background.
2. Coral is the only primary action colour across the whole site. Nothing else looks like a primary button.
3. Soft Black supplies contrast through type, outlines and hard shadows.
4. Pastels add variety through category cards, promotional blocks and selected sections, never as text colours.
5. Sunshine Yellow is for attention. Never fill a large area with yellow behind long text.
6. A single section uses at most two accent families (for example Lavender + Coral). Using every accent in one section is not allowed.
7. Product packaging and supplied advertisement artwork are never recoloured, tinted, filtered or overlaid.
8. No gradients. Depth comes from surface layering, borders and the shadow scale.
9. Large saturated areas are limited to the hero, promotional blocks and the closing call to action. Long-reading areas stay on Cream or White.
10. Coral is never used as text on pastels. Coral **fills** carry Soft Black text.

## 3.6 Text and surface pairings (verified contrast)

WCAG 2.2 AA thresholds: 4.5:1 normal text, 3:1 large text (24px, or 18.66px bold), 3:1 for UI component boundaries and focus indicators.

| Text / element | On | Ratio | Rule |
|---|---|---|---|
| Soft Black | Vanilla Cream | 17.06 | All text |
| Soft Black | White | 17.93 | All text |
| Soft Black | Coral | 6.06 | Button and badge labels on coral |
| White | Coral | 2.96 | **Never.** Coral buttons use Soft Black text |
| Soft Black | Sunshine Yellow | 12.41 | All text |
| Soft Black | Lavender / Mint / Powder Blue | 11.92 / 15.67 / 14.83 | All text |
| Soft Black | Bubblegum Pink | 7.75 | All text |
| Soft Black | Yellow Soft / Pink Soft / Coral Soft | 15.72 / 14.09 / 14.51 | All text |
| Muted Text | Vanilla Cream / White | 5.83 / 6.13 | Secondary text |
| Muted Text | Mint / Powder Blue / Yellow Soft / Pink Soft / Coral Soft | 5.36 / 5.07 / 5.37 / 4.82 / 4.96 | Secondary text |
| Muted Text | Lavender / Sunshine Yellow | 4.08 / 4.24 | **Never.** Use Soft Black on these surfaces |
| Coral Text `#C2381A` | Vanilla Cream / White | 5.16 / 5.42 | Coral-coloured text, only on these two surfaces |
| Coral `#FF633D` | Vanilla Cream / White | 2.81 / 2.96 | **Never as text.** Decorative fills only |
| Vanilla Cream | Soft Black | 17.06 | Text on dark (footer, announcement bar) |
| Sunshine Yellow | Soft Black | 12.41 | Links on dark |
| Muted on Dark `#A8A29A` | Soft Black | 7.09 | Secondary text on dark |
| Success / Error | Vanilla Cream | 6.08 / 6.22 | Status text, always with a label or icon |
| Soft Black border | Any palette surface | ≥ 6 | Meets 3:1 for control boundaries |
| Pastel or yellow surface | Vanilla Cream | 1.09 – 1.43 | Surfaces are not boundaries by themselves; interactive pastel cards also need a Soft Black border or hard shadow |
| Logo orange `#DB9444` | Vanilla Cream / Soft Black | 2.40 / 7.11 | Logotypes are exempt from contrast rules. The logo reads best on dark (footer) |

---

# 4. TYPOGRAPHY

## 4.1 Families

| Role | Family | Files in the project | Weights to load |
|---|---|---|---|
| Display and headings | **TRT Structa Pro** | `src/assets/fonts/trt-structa-pro-demo/` (TTF) | 700 Bold, 800 ExtraBold |
| UI and reading | **Manrope** | `src/assets/fonts/manrope (1)/` (OTF, SIL Open Font Licence) | 400, 500, 600, 700, 800 |

Load both with `next/font/local`, `display: "swap"`, exposed as CSS variables `--font-display` and `--font-sans`. Do not load weights that are not listed. No other font families may be added.

**Font stacks:**

```css
--font-display-stack: var(--font-display), var(--font-sans), "Segoe UI", system-ui, sans-serif;
--font-sans-stack: var(--font-sans), "Segoe UI", "Noto Sans", system-ui, sans-serif;
```

**Font constraints:**

1. **Licence (launch blocker).** The supplied TRT Structa Pro files are a *demo* under the 1001Fonts "Free For Personal Use" licence, which forbids commercial use without the author's written permission. A commercial web licence must be bought before the site is used commercially. The demo may be used for internal design reviews only.
2. **Demo glyph coverage.** The demo contains only A–Z, a–z and the space: **no digits and no punctuation** (not even `.`, `,`, `'`, `!`, `&`). Missing characters fall back to Manrope through the display stack. Therefore:
   - Never set numbers, prices or offer amounts in the display font. They are always Manrope.
   - Headline punctuation renders in Manrope until the full font is licensed. Keep headline punctuation to a closing full stop at most.
3. **Rupee sign.** Manrope has no `₹` glyph. The `₹` in prices falls back to the next font in the stack (Segoe UI on Windows; the system UI font on macOS, iOS and Android, all of which include it). Do not substitute "Rs." for the symbol.
4. **Folder name.** The Manrope folder is named `manrope (1)`. Reference it exactly or rename it to `manrope` in the same change that updates the import paths.

## 4.2 Where each family is used

**TRT Structa Pro (display), and only here:**
- Hero headline.
- Page titles (h1).
- Section headings (h2).
- Category names on category cards.
- Promotional and campaign headings.
- Large editorial statements (one per page at most).

**Manrope, everywhere else:** paragraphs, product names, product descriptions, prices, navigation, buttons, filters, search, sort, forms, cart, order summary, labels, badges, captions, footer.

Use display type selectively. A page has one hero-level headline at most; other sections use the h2 size. Card-level headings inside product listings are always Manrope.

## 4.3 Type scale

Fluid sizes use `clamp()` between the 320px and 1440px viewports.

| Token | Family / weight | Size (min → max) | Line height | Letter spacing | Max width |
|---|---|---|---|---|---|
| `display-xl` (hero) | Display 800 | `clamp(2.5rem, 1.55rem + 4.4vw, 5rem)` (40→80px) | 0.95 | −0.02em | 14ch |
| `display` (campaign / promo heading) | Display 700 | `clamp(2rem, 1.45rem + 2.6vw, 3.5rem)` (32→56px) | 1.0 | −0.015em | 18ch |
| `h1` (page title) | Display 700 | `clamp(1.875rem, 1.45rem + 1.9vw, 2.75rem)` (30→44px) | 1.05 | −0.01em | 22ch |
| `h2` (section heading) | Display 700 | `clamp(1.625rem, 1.3rem + 1.5vw, 2.375rem)` (26→38px) | 1.1 | −0.01em | 24ch |
| `h3-display` (category card name) | Display 700 | `clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem)` (20→26px) | 1.1 | 0 | 16ch |
| `h3` (UI heading: "Price details", filter group titles) | Manrope 700 | `1.125rem` (18px) | 1.3 | 0 | none |
| `body-lg` (section intros) | Manrope 400 | `clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)` (17→19px) | 1.6 | 0 | 60ch |
| `body` | Manrope 400 | `1rem` (16px) | 1.6 | 0 | 68ch |
| `body-sm` (descriptions in cards) | Manrope 400 | `0.875rem` (14px) | 1.5 | 0 | none |
| `product-name` | Manrope 600 | `0.9375rem` → `1rem` from 640px | 1.3 | 0 | 2 lines (clamp) |
| `price` | Manrope 800 | `1.125rem` → `1.25rem` from 640px | 1.1 | −0.01em | none |
| `price-lg` (Quick View, order total) | Manrope 800 | `1.5rem` (24px) | 1.1 | −0.01em | none |
| `nav` | Manrope 600 | `0.9375rem` (15px) | 1 | 0 | none |
| `button` | Manrope 700 | `0.9375rem` (15px); `sm` 14px; `lg` 16px | 1 | +0.03em | none |
| `label` (chips, filter options, form labels) | Manrope 600 | `0.875rem` (14px) | 1.3 | 0 | none |
| `meta` (pack size, category, captions) | Manrope 500 | `0.8125rem` (13px) | 1.4 | 0 | none |
| `micro` (bottom-nav labels, badges only) | Manrope 600 | `0.6875rem` (11px) | 1.2 | +0.02em | none |

Rules:

1. No text below 11px. `micro` is only for bottom-navigation labels and the Demo badge.
2. Text wrapping: headings use `text-wrap: balance`, paragraphs use `text-wrap: pretty`.
3. Prices use `font-variant-numeric: tabular-nums`.
4. **Uppercase:** button labels (three words or fewer) and the compact `ADD` control are uppercase with +0.03em tracking. Everything else is sentence case. Headings are never all caps.
5. Heading colour is Soft Black. Coloured headings are not used, except Soft Black on pastel or yellow surfaces and Vanilla Cream on Soft Black.
6. Body text is Soft Black. Secondary text is Muted Text, on the surfaces allowed in Section 3.6 only.
7. The display and sans families are made to feel like one system by sharing one size ratio (≈1.25 between steps), sentence-case headings, tight display leading against open body leading, and Manrope's geometric forms echoing the rounded display letterforms.

---

# 5. SPACING, LAYOUT AND GRID

## 5.1 Spacing scale (8px rhythm, 4px fine steps)

| Token | Value | Typical use |
|---|---|---|
| `space-1` | 4px | Icon-to-text gaps, fine alignment |
| `space-2` | 8px | Tight groups (price + pack size) |
| `space-3` | 12px | Card internal gaps, mobile grid gutters |
| `space-4` | 16px | Standard padding, desktop small gutters |
| `space-5` | 20px | Card padding (desktop) |
| `space-6` | 24px | Component separation, desktop grid gutters |
| `space-8` | 32px | Block separation |
| `space-12` | 48px | Large separation, mobile section padding |
| `space-16` | 64px | Tablet section padding |
| `space-24` | 96px | Desktop section padding |
| `space-30` | 120px | Editorial breathing room (hero, closing CTA only) |

## 5.2 Page container

- Centred container, `max-width: 95rem` (1520px).
- Horizontal padding: 16px (below 480px), 20px (480–767px), 32px (768–1023px), 48px (1024–1279px), 64px (1280–1535px), 96px (1536px and up).
- Content never touches the screen edge, except horizontal carousels, which bleed to the edge on phones so the next card peeks in.

## 5.3 Vertical rhythm

- Between major sections: 40px mobile, 64px tablet, 96px desktop.
- Sections on different surface colours butt directly together. There are **no divider lines between sections**; the change of surface is the separator. Two adjacent sections on the same surface are separated by spacing only.

## 5.4 Section height

- Major visual sections (hero, featured products) may target 90–100% of the viewport on desktop using `min-height` with `svh`/`dvh`, never fixed `height`.
- Content is never clipped to fit a viewport. Product grids and text-heavy sections use natural height.
- Viewport maths must account for the header, the announcement bar, the mobile bottom navigation and `env(safe-area-inset-bottom)`.

## 5.5 Grids

| Grid | <768px | 768–1023px | 1024–1279px | ≥1280px |
|---|---|---|---|---|
| Product listing | 2 columns, 12px gap | 3 columns, 16px gap | 4 columns, 20px gap | 5 columns, 24px gap |
| Category cards | 2 columns | 3 columns | 3 columns | 3 or 6 columns |
| Cart page | 1 column | 1 column | Items + 352px summary | Items + 352px summary |
| Footer | 1 column, groups in 2 columns | 3 columns | 3 columns | 3 columns |

Use CSS Grid with `minmax(0, 1fr)` tracks so long content can never force horizontal overflow.

---

# 6. SHAPE: RADIUS, BORDERS, SHADOWS, ELEVATION

## 6.1 Radius scale

| Token | Value | Use |
|---|---|---|
| `radius-xs` | 6px | Checkbox, small tags, the Demo badge |
| `radius-sm` | 10px | Buttons, inputs, selects, quantity controls, filter chips |
| `radius-md` | 14px | Product image containers, thumbnails, small cards |
| `radius-lg` | 20px | Product cards, editorial cards, order summary, modals, sheets (top corners) |
| `radius-xl` | 28px | Category cards, promotional blocks, hero media |
| `radius-full` | 9999px | **Only:** avatar photos, count badges, progress-bar track and fill, carousel pagination dots, the category chips in the horizontal category bar |

Nested corners: an inner element's radius equals the outer radius minus the padding between them (for example, an image inside a 20px card with 8px padding gets 12px–14px).

## 6.2 Border widths

| Token | Value | Use |
|---|---|---|
| `border-hairline` | 1px `Line #D8D2C4` | Dividers inside cards and lists, editorial cards, product image containers |
| `border-ui` | 1.5px Soft Black | Buttons, inputs, selects, quantity controls, chips, product cards on hover/focus, order summary |
| `border-strong` | 2px Soft Black | Category cards, promotional blocks, selected states, modals and sheets |

No border wider than 2px anywhere.

## 6.3 Shadows

Two kinds only, never stacked more than one of each on an element.

**Hard offset shadows (neo-brutalist).** Solid Soft Black, no blur. The single exception: on Soft Black surfaces (footer, announcement bar) the hard shadow is Sunshine Yellow `#FFD23F`, so it stays visible.

| Token | Value | Use |
|---|---|---|
| `shadow-hard-sm` | `2px 2px 0 0 #171717` | Buttons (rest), quantity control, selected chips |
| `shadow-hard-md` | `4px 4px 0 0 #171717` | Buttons (hover), category cards, order summary, promo blocks |
| `shadow-hard-lg` | `6px 6px 0 0 #171717` | Hero promo block and closing CTA panel only |

**Soft clay shadows (claymorphism).** Warm, blurred, low opacity.

| Token | Value | Use |
|---|---|---|
| `shadow-clay-sm` | `0 2px 0 0 rgb(255 255 255 / 0.7) inset, 0 6px 16px -8px rgb(23 23 23 / 0.18)` | Product cards at rest, editorial cards |
| `shadow-clay-md` | `0 2px 0 0 rgb(255 255 255 / 0.7) inset, 0 14px 32px -14px rgb(23 23 23 / 0.24)` | Product card hover, Quick View, sheets, dropdowns |

## 6.4 Elevation levels

| Level | Treatment | Examples |
|---|---|---|
| 0, flat | Surface colour only | Page sections, section backgrounds |
| 1, resting card | `shadow-clay-sm` + hairline border | Product cards, editorial and testimonial cards |
| 2, interactive emphasis | `border-ui` or `border-strong` + `shadow-hard-sm`/`md` | Buttons, category cards, order summary, promo blocks |
| 3, overlay | `border-strong` + `shadow-clay-md` | Quick View, filter sheet, search dialog |

## 6.5 Z-index layers

| Layer | Value |
|---|---|
| Content | 0–10 |
| Sticky shop toolbar | 30 |
| Header, mobile bottom navigation | 40 |
| Overlay tint, dialogs, sheets | 50 |
| Toast / live feedback | 60 |

---

# 7. CLAYMORPHISM AND NEO-BRUTALISM: HOW THEY COMBINE

## 7.1 Claymorphism (softness)

Used on **surfaces that hold content**: product cards, editorial cards, testimonial cards, modals.
- Rounded corners from the scale.
- `shadow-clay-*` only, with the inset top highlight for a slightly moulded surface.
- Pastel or white surfaces layered on Vanilla Cream.
- No hard outline at rest.

## 7.2 Neo-brutalism (confidence)

Used on **things the shopper acts on**: buttons, quantity controls, chips, inputs, category cards, promo blocks, the order summary.
- Soft Black outline (`border-ui` or `border-strong`).
- Small hard offset shadow (`shadow-hard-sm`/`md`).
- Tactile press: the element moves into its shadow (Section 13.3).

## 7.3 Combination rules

1. A component uses **one** shadow family at rest. A product card is clay at rest and gains a Soft Black outline on hover/focus; it never gets both shadow kinds at once.
2. Hard shadows always fall to the bottom-right at the token offsets. Never mix directions.
3. Sections, page backgrounds, text blocks, headers and footers have neither style.
4. Do not outline every card in a grid at rest. Product grids rely on clay depth and whitespace; outlines appear on interaction.
5. Category cards and promo blocks are the only large elements with a Soft Black outline at rest.

## 7.4 Decorative shapes

Allowed only in:
- The hero and the closing call-to-action panel: at most **one** solid shape per composition (a rounded rectangle or circle in a palette colour behind media), with no animation.
- Category cards: the card itself is the shape; no extra shapes inside.

Not allowed anywhere else. No stars, sparkles, squiggles, confetti or floating blobs.

---

# 8. BUTTONS

## 8.1 Sizes

| Size | Height | Horizontal padding | Type | Icon |
|---|---|---|---|---|
| `sm` | 36px | 14px | 14px / 700 | 16px |
| `md` (default) | 44px | 20px | 15px / 700 | 16px |
| `lg` | 52px | 28px | 16px / 700 | 18px |
| `icon` | 44 × 44px | none | none | 20px |

All buttons: `radius-sm` (10px), Manrope 700, uppercase labels of three words or fewer (for example SHOP NOW, ADD TO CART, EXPLORE COLLECTION, CONTINUE SHOPPING), minimum touch target 44 × 44px (a 36px `sm` button extends its hit area with an invisible 4px pseudo-element).

## 8.2 Variants

| Variant | Rest | Hover | Active (pressed) | Disabled |
|---|---|---|---|---|
| **Primary** | Coral fill, Soft Black text, `border-ui`, `shadow-hard-sm` | Coral Hover fill, translate(−1px, −1px), `shadow-hard-md` | Coral Pressed fill, translate(2px, 2px), no shadow | Disabled Surface fill, Muted Text label, Line border, no shadow |
| **Secondary** | White (or Vanilla Cream) fill, Soft Black text, `border-ui`, `shadow-hard-sm` | translate(−1px, −1px), `shadow-hard-md` | translate(2px, 2px), no shadow | as Primary |
| **Promotional** | Sunshine Yellow fill, Soft Black text, `border-ui`, `shadow-hard-sm` | translate(−1px, −1px), `shadow-hard-md` | translate(2px, 2px), no shadow | as Primary |
| **Ghost / text** | No fill, no border, Soft Black text, 2px Coral underline offset 4px | Underline thickens to 3px | Text moves 1px down | Muted Text, no underline |
| **On dark** | Vanilla Cream fill, Soft Black text, Cream border, hard shadow in Sunshine Yellow `2px 2px 0 0 #FFD23F` | as Secondary | as Secondary | as Primary |

Rules:

1. One Primary button per card, per section, per dialog.
2. Promotional buttons always sit visually below the Primary purchase action in hierarchy (smaller size, or placed second).
3. Never use white text on coral.
4. Focus: 2px Soft Black outline, 3px offset, in addition to the variant styling. On Soft Black surfaces the outline is Sunshine Yellow.
5. **Loading:** only when an action waits on the network. Replace the label with a 16px Soft Black spinner plus "Adding…" and keep the button width fixed. Client-only actions (Add to Cart in this demo) update instantly with no loading state.
6. Buttons never stretch to full width on desktop, except inside the order summary, sheets and Quick View on phones.

## 8.3 Compact ADD control and quantity selector

Used on every product card and in the cart.

- **ADD:** 36px tall, 84px wide, Coral fill, Soft Black `border-ui`, `shadow-hard-sm`, Manrope 700 14px uppercase "ADD", `radius-sm`. Hit area extended to 44px.
- **After adding:** the same 84 × 36px footprint becomes `−  qty  +`: Coral fill, Soft Black border and text, the quantity centred in Manrope 800 14px tabular. The minus and plus are 32px wide hit zones with 14px icons.
- The swap is instant (no animation required, at most a 150ms opacity fade). Keyboard focus moves from ADD to `+`, and from `−` back to ADD when the quantity returns to 0.
- The quantity is read from the shared cart, so every card, the header count and the cart page always agree.

---

# 9. CARDS

## 9.1 Product card (most important)

Structure, top to bottom:

1. **Image container:** square (1:1), White, `radius-md`, `border-hairline`, `object-fit: contain` with 8% padding. The pack is never cropped or tinted.
2. **ADD control:** overlaps the image container's bottom-right corner, inset 8px.
3. **Product name:** Manrope 600, `product-name`, Soft Black, two lines maximum (line clamp).
4. **Price row:** price in Manrope 800 `price`, Soft Black, with the pack size in `meta` Muted Text on the same baseline (for example `₹95  100 g`).
5. **Category:** `meta`, Muted Text.
6. **One detail line:** homepage cards show a two-line description (`body-sm`); shop-grid cards show one pack attribute (for example "Fortified", "No onion, no garlic") on one line.

Card surface: White, `radius-lg`, 8px padding around the image and 12px around the text, `shadow-clay-sm` at rest. On hover/focus-within: Soft Black `border-ui` appears (the card reserves the 1.5px so nothing shifts), `shadow-clay-md`, and the pack image scales to 1.03 over 240ms.

Rules:
- Cards in a row share the same height (CSS grid stretch). Text blocks align to the top.
- One CTA per card (the ADD control). Opening Quick View is the image's click target, not a second button.
- No badges, ratings, discount stickers or wish-list hearts.
- Card width ranges: 136–224px in carousels; grid-determined in listings.

## 9.2 Category card

- Surface (fixed assignment, so each category is recognisable everywhere):

| Category | Surface |
|---|---|
| Blended Spices | Soft Lavender `#DCCBFA` |
| Ground Spices | Yellow Soft `#FFF0B8` |
| Whole Spices | Pink Soft `#FBDCE8` |
| Superfoods | Pastel Mint `#E8F5CB` |
| Foodstuff | Powder Blue `#DCEBFF` |
| Food Additives | White `#FFFFFF` |

- `radius-xl`, `border-strong`, `shadow-hard-md`, 12px padding.
- The supplied category artwork sits inside at `radius-lg`, unmodified (its own coloured backgrounds are kept).
- Category name in `h3-display` Soft Black, with a one-line "includes" list in `meta` Soft Black (Muted Text is not allowed on Lavender).
- Hover: translate(−2px, −2px) and `shadow-hard-lg`. Press: translate(2px, 2px), shadow removed. The whole card is one link.
- The subtle parallax drift on category artwork is allowed (±2% on phones, ±4% from 768px up, 0 under reduced motion).

## 9.3 Promotional card / block

- One message, one primary action, real campaign or product imagery.
- Allowed colour pairs: **Coral Soft + Coral button**, **Sunshine Yellow + Soft Black text + Coral button**, **Lavender + Coral button**, **Mint + Soft Black**.
- `radius-xl`, `border-strong`, `shadow-hard-md` (hero promo: `shadow-hard-lg`).
- Supplied ads with baked-in text (`src/assets/Images/Ads`) are shown as images inside the block with `object-fit: cover` at their native ratio (~2.1:1 for banners, 1:1 for the square creative). No text is overlaid on artwork that already contains text.

## 9.4 Editorial and informational cards

Used for testimonials, brand statements and notes.
- White or Vanilla Cream surface, `radius-lg`, `border-hairline`, `shadow-clay-sm`, 24px padding.
- No hard shadows and no Soft Black outlines.
- Text in Manrope; a single pull-quote may use `body-lg`.

---

# 10. FORMS, INPUTS AND SELECTION CONTROLS

| Control | Spec |
|---|---|
| Text input / search | 44px tall (48px on phones), White fill, `border-ui` Soft Black, `radius-sm`, 14px horizontal padding, Manrope 500 15px, placeholder Muted Text. Search has a 18px search icon inset left (the one permitted icon). A clear (×) button appears only when the field has a value |
| Select | As text input, with a 16px chevron on the right. Use the native `<select>` |
| Focus (all fields) | Border stays Soft Black; add a 2px Soft Black outline at 2px offset. No coloured glow |
| Error | Border and message in Error `#B3261E`, message below the field with the word "Error:" or a clear sentence, never colour alone |
| Checkbox / radio | 20px, `radius-xs` (radio full), 1.5px Soft Black border; checked fill Coral with Soft Black tick/dot. Label in `label` style, the full row is the 44px hit target |
| Filter / category chip | 40px tall, `radius-sm` (category bar chips `radius-full`), White fill, `border-ui`. Selected: Coral Soft fill + Soft Black text + `shadow-hard-sm` + `aria-pressed="true"` |
| Number (min/max price) | As text input with `inputmode="numeric"` |
| Disabled | Disabled Surface fill, Muted Text, Line border, `cursor: not-allowed` |

---

# 11. NAVIGATION AND E-COMMERCE COMPONENTS

## 11.1 Announcement bar

- Soft Black background, Vanilla Cream `meta` text, one link in Sunshine Yellow with underline.
- 36px tall. One message on phones (it may rotate between two verified messages no faster than every 5 seconds, paused under reduced motion); up to two on desktop separated by a 4px Vanilla Cream dot.
- Verified brand statements only. Never offers that do not exist.

## 11.2 Header (laptop and desktop, ≥1024px)

- Height 64px (`--header-h`), Vanilla Cream background, `border-hairline` bottom border. Sticky.
- Homepage only: the header may sit transparent over the hero image and become solid Vanilla Cream once the hero is scrolled past. Never translucent or blurred.
- Layout: logo left; primary navigation centred (Home, Shop, Categories, Why Homefills); search and cart icon buttons right.
- Nav links: Manrope 600 15px Soft Black. Hover: 2px Coral underline grows from the left over 180ms. Active page: 2px Soft Black underline plus `aria-current="page"`.
- Cart icon button: 44px, with a count badge (Coral fill, Soft Black `micro` text, `radius-full`, 1.5px Soft Black border) when the cart has items. The cart icon is a **link to `/cart`**.
- Logo: the original Homefills logo file, unmodified (never recoloured, outlined, stretched or shadowed), rendered 40–44px tall.

## 11.3 Mobile header (<1024px)

- 64px tall, Vanilla Cream, logo left, then search, cart (link to `/cart`) and menu icon buttons (44px each).
- The menu opens a full-height sheet from the right with the same links, the category list and a Primary "SHOP NOW" button.

## 11.4 Mobile bottom navigation (<1024px, mandatory)

- Fixed to the bottom, full width, Vanilla Cream background, 1.5px Soft Black top border.
- Height 64px plus `env(safe-area-inset-bottom)`. The page body reserves the same space as bottom padding so nothing is hidden.
- Five items: Home, Categories, Shop, Search, Cart. Each is at least 44px wide (items may shrink but never overflow at 320px).
- Icon 22px Soft Black; label `micro`.
- Active item: a Coral Soft rounded rectangle (`radius-sm`, 48 × 30px) behind the icon, icon stroke 2.25, label Manrope 700, and `aria-current="page"`.
- Cart shows the same count badge as the header and links to `/cart`.
- Hidden from 1024px up.

## 11.5 Search

- Global search opens a dialog (Section 11.12) with the search input pinned at the top and live results below: product rows (48px thumbnail, name, category) and category links.
- On the Shop page, the toolbar search filters the grid directly.
- Empty result: one sentence ("No products match 'xyz'.") and the category links. No illustrations.

## 11.6 Category navigation (Shop)

- A horizontal bar of chips: "All products" plus each category, each with a 36px round category thumbnail and its name.
- Phones: one scrolling row that bleeds to the screen edges, with snap. Tablet and desktop: wraps.
- Selected chip: Coral Soft fill, `border-ui`, `shadow-hard-sm`, `aria-pressed="true"`.
- Selecting a category updates `?category=<slug>` and scrolls the catalogue into view.

## 11.7 Sticky filter and sort toolbar (Shop)

- Sticks directly below the header (and the announcement bar when shown), z-index 30.
- Solid Vanilla Cream background with a `border-hairline` bottom edge. No blur, no shadow.
- Desktop (≥1024px): search field (max 384px), Category select, Price select, Sort select, "MORE FILTERS" secondary button with an active-count badge.
- Below 1024px: search field, a 44px sort icon button (native select underneath), a 44px filter icon button with a count badge. Filters open in a bottom sheet.
- Active filters appear below the toolbar as removable chips plus a "Clear all" ghost button.

## 11.8 Product listing

- Grid per Section 5.5. Promotional banners may only be inserted between complete rows, never more often than every two rows, and never when no products follow.
- "Load more products" is a Secondary button centred under the grid with a "Showing X of Y" `meta` line. End state: "You've seen all N products."
- Empty state: an editorial card with one sentence and a Primary "CLEAR ALL FILTERS" button.

## 11.9 Quick View

- Desktop (≥640px): centred dialog, max 768px wide, `radius-lg`, `border-strong`, `shadow-clay-md`. Image left (White, contain), details right.
- Phones: bottom sheet, full width, max 88% of the viewport height, top corners `radius-lg`, safe-area bottom padding.
- Content: category (`meta`), product name (Manrope 700 22px), description (`body`), a three-column spec row (Pack size, Type, Pack), price (`price-lg`), quantity selector + Primary "ADD TO CART", and a ghost link to the category.
- Add to Cart adds the quantity, closes Quick View and updates the cart count. It does not open anything else.

## 11.10 Cart (page only)

There is **no cart drawer**. Every cart entry point links to the `/cart` page.

- **Layout:** desktop is two columns, with the items column `minmax(0,1fr)` and a 352px order summary that is sticky below the header. Phones are a single column in this order: heading, offer progress, items, add-ons, summary.
- **Offer progress:** White card, `radius-lg`, `border-ui`, `shadow-hard-sm`.
  - **Track:** 8px, `radius-full`, Disabled Surface fill, 1.5px Soft Black border.
  - **Fill:** Coral.
  - **Milestone markers:** 20px circles with a Soft Black border. When unlocked they fill Sunshine Yellow with a Soft Black check.
  - **Messages:** in Manrope 700 Soft Black.
  - **Demo badge:** Yellow Soft fill, `radius-xs`, `micro`, uppercase "DEMO OFFER".
- **Item row:** 64px (phones) or 80px image container, name (Manrope 600), "pack size · ₹price each" (`meta`), quantity control, line total (Manrope 800), and a remove icon button (44px).
- **Add-ons:** a product-card carousel titled "A Little More Goodness?" in `h2`.
- **Order summary:**
  - **Card:** White, `radius-lg`, `border-ui`, `shadow-hard-md`, 20px padding.
  - **Rows:** `body`, with right-aligned tabular amounts.
  - **Discount and savings:** in Success with a minus sign.
  - **Free delivery:** the struck-through fee followed by "FREE".
  - **Total row:** Manrope 800 `price-lg`, above a hairline divider.
  - **Actions:** a full-width Primary button, then a Secondary "CONTINUE SHOPPING".
- **Empty cart:** `h1` "Your cart is waiting for something good." with a Primary "EXPLORE OUR COLLECTION" button linking to `/shop`. No illustration.

## 11.11 Promotional sliders and carousels

- Native horizontal scroll with CSS scroll-snap; swipe and trackpad work natively; the scroller is focusable and arrow keys scroll it.
- Prev/next: 44px Secondary icon buttons (chevrons), shown from 768px up, disabled at the ends.
- Pagination dots (hero slider): 8px dots (`radius-full`); the current dot becomes a 24 × 8px Coral pill with a Soft Black border; each dot has a 32px hit area and `aria-current`.
- No autoplay. No looping animation. Wrap-around on arrow press is allowed.

## 11.12 Overlays

- Overlay tint: flat Soft Black at 40% opacity. No blur.
- Dialogs and sheets: per Section 6.4 level 3, with a 44px close button (×) in the top-right corner. Focus is trapped inside and returns to the trigger on close. Escape closes.

## 11.13 Footer

- Soft Black background, Vanilla Cream text, Muted on Dark for secondary text, Sunshine Yellow link hover with underline.
- Logo shown at 48px tall (its orange reads at 7.1:1 on Soft Black).
- Groups: brand line, Shop links (all categories), Explore links. Bottom row: copyright and "Demo storefront — not processing orders." while the demo flags are on.

## 11.14 Status and feedback

- Success, savings and "FREE" use Success with text, never colour alone.
- Errors use Error with a sentence.
- Live regions (`aria-live="polite"`) announce result counts, cart quantity changes and offer-progress messages.

---

# 12. IMAGERY

1. Use the real assets in `src/assets/Images`: product packshots (`Products/`, `Featured Products/`, `Products/Cropped/`), category artwork (`Categories/`), ads (`Ads/`), hero banners and the logo.
2. Packshots: `object-fit: contain` on White, 1:1 containers, never cropped through labels, never tinted, filtered or recoloured.
3. Lifestyle and campaign images: `object-fit: cover`, focal point kept (set `object-position`, for example `bottom` for the whole-spices hero banner).
4. Ads containing text are displayed at their native aspect ratio. Never overlay extra text on them.
5. A product grid uses one image treatment throughout.
6. Rounded corners on images follow the nested-radius rule (Section 6.1).
7. `next/image` with accurate `sizes`, eager loading only for the first visible hero image, lazy for everything else.

---

# 13. MOTION AND INTERACTION

## 13.1 Tokens

| Token | Value | Use |
|---|---|---|
| `duration-fast` | 120ms | Colour changes, underline thickness |
| `duration-base` | 180ms | Button hover/press, chip selection, underline growth |
| `duration-medium` | 240ms | Card hover, image scale, dropdowns |
| `duration-slow` | 320ms | Sheets, dialogs, progress-bar fill |
| `ease-standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Everything that moves |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Closing sheets and dialogs |

## 13.2 Allowed motion

- Button and card press/hover (Section 13.3).
- Product image scale to 1.03 on hover.
- Carousel scrolling (native smooth scroll).
- Sheet slide-in (from the bottom on phones, the right on desktop) and dialog fade + 8px rise.
- Cart progress fill width.
- A section fade-up of 12px over 400ms, at most once per section, never on the hero, never delaying shopping controls.
- Category-art parallax (Section 9.2).

## 13.3 Tactile press model

| State | Transform | Shadow |
|---|---|---|
| Rest | none | `shadow-hard-sm` |
| Hover (pointer devices only) | translate(−1px, −1px) | `shadow-hard-md` |
| Active / pressed | translate(2px, 2px) | none |
| Focus-visible | none | rest shadow + focus outline |

## 13.4 Forbidden motion

Constant floating, pulsing, bouncing, spinning, marquees, parallax beyond Section 9.2, scroll-jacking, entrance animations longer than 400ms, and any motion that shifts layout.

## 13.5 Reduced motion

Under `prefers-reduced-motion: reduce`, all transforms and transitions are removed (state changes become instant colour/shadow changes), parallax amplitude is 0, smooth scrolling is off, and carousels jump instead of gliding.

---

# 14. RESPONSIVE BEHAVIOUR

## 14.1 Breakpoints

| Name | Range | Notes |
|---|---|---|
| Small mobile | 320–374px | Test at 320 and 360 |
| Mobile | 375–479px | Test at 375, 390 and 414 |
| Large mobile | 480–767px | Test at 480 |
| Tablet | 768–1023px | Test at 768 |
| Laptop | 1024–1279px | Desktop navigation appears. Test at 1024 and at short heights (1280×720, 1366×768) |
| Desktop | 1280–1535px | Test at 1280 and 1440 |
| Wide | 1536px+ | Test at 1920; content capped at 1520px |

## 14.2 Mobile compositions (<768px)

- Single-column sections; product grids in two columns.
- Carousels bleed to the screen edges, showing about 1.8 product cards or about 1.15 editorial cards so the next item peeks.
- The hero uses the dedicated portrait banner with its headline and Primary button near the top.
- Category cards: two columns, category name below the artwork.
- Filters in a bottom sheet; Quick View as a bottom sheet.
- The cart summary sits after the items and add-ons (not sticky).
- Bottom padding equals the bottom-nav height plus the safe area.

## 14.3 Rules

1. No horizontal page overflow at any width from 320px.
2. All touch targets are at least 44 × 44px.
3. Milestone labels, chip rows and toolbars must not collide or clip at 320px.
4. Fluid type and spacing come from the tokens; no breakpoint-specific one-off values.
5. Fixed elements (header, bottom nav, sticky toolbar) never cover content or controls.

---

# 15. ACCESSIBILITY

Target WCAG 2.2 AA.

1. Contrast per Section 3.6; any new pairing must be measured and added to that table before use.
2. Visible focus everywhere: 2px Soft Black outline with 3px offset (Sunshine Yellow on Soft Black surfaces). Never `outline: none` without a replacement.
3. Keyboard: every action reachable by Tab; carousels scrollable with arrow keys; dialogs and sheets trap focus and close on Escape.
4. State is never colour alone: selected uses `aria-pressed`/`aria-current` plus a fill and border change; errors and savings include text.
5. Semantic structure: one `h1` per page; product lists are `ul`/`li` with `article` cards; prices are text, not images.
6. Images: meaningful `alt` text describing the pack or the ad's visible text; decorative images use empty `alt`.
7. Live regions for result counts, cart changes and offer progress.
8. Skip link ("Skip to content") is the first focusable element.
9. Forced-colours / high-contrast modes keep borders and focus outlines visible (use real borders, not shadow-only boundaries, on controls).

---

# 16. PERFORMANCE

1. Two font families, only the listed weights, `display: swap`.
2. Optimised images through `next/image`; correct `sizes`; lazy below the fold.
3. No blur filters, no backdrop filters, no video backgrounds.
4. Shadows are static values (no animated blur radius). Animate `transform` and `opacity` only.
5. Scroll-linked effects use Motion's scroll timelines (no per-frame React state). One scroll listener per component at most, passive.

---

# 17. CONTENT INTEGRITY

1. Prices, pack sizes, offers and testimonials that are not supplied by Homefills are **demo placeholders**. They are labelled in the interface (a "Demo" badge, "demo prices" wording, or a note), and flagged in the data files (`DEMO_PRICING`, `demoOffers.isDemo`, `demo: true`).
2. No fabricated ratings, review counts, stock levels, discounts presented as real, or certifications.
3. Product descriptions restate only what the pack name and photo show.
4. When verified data replaces a placeholder, the corresponding Demo label is removed automatically by its flag, never by deleting the label manually while the data is still fake.

---

# 18. DESIGN TOKENS (CSS)

Define every token once on `:root` and map it into Tailwind's `@theme`. Components reference semantic tokens only.

```css
:root {
  /* Core palette */
  --hf-vanilla: #fef9ed;
  --hf-coral: #ff633d;
  --hf-yellow: #ffd23f;
  --hf-lavender: #dccbfa;
  --hf-mint: #e8f5cb;
  --hf-blue: #dcebff;
  --hf-pink: #f28ab5;
  --hf-black: #171717;
  --hf-white: #ffffff;
  --hf-muted: #66615b;

  /* Derived */
  --hf-coral-hover: #ff7a59;
  --hf-coral-pressed: #e84e28;
  --hf-coral-text: #c2381a;
  --hf-coral-soft: #ffe1d6;
  --hf-yellow-soft: #fff0b8;
  --hf-pink-soft: #fbdce8;
  --hf-line: #d8d2c4;
  --hf-disabled: #eee9dc;
  --hf-muted-on-dark: #a8a29a;
  --hf-success: #2f6b3a;
  --hf-error: #b3261e;

  /* Semantic */
  --color-background: var(--hf-vanilla);
  --color-surface: var(--hf-white);
  --color-surface-elevated: var(--hf-white);
  --color-surface-dark: var(--hf-black);
  --color-primary: var(--hf-coral);
  --color-primary-hover: var(--hf-coral-hover);
  --color-primary-pressed: var(--hf-coral-pressed);
  --color-primary-soft: var(--hf-coral-soft);
  --color-primary-text: var(--hf-coral-text);
  --color-on-primary: var(--hf-black);
  --color-accent-yellow: var(--hf-yellow);
  --color-accent-yellow-soft: var(--hf-yellow-soft);
  --color-accent-lavender: var(--hf-lavender);
  --color-accent-mint: var(--hf-mint);
  --color-accent-blue: var(--hf-blue);
  --color-accent-pink: var(--hf-pink);
  --color-accent-pink-soft: var(--hf-pink-soft);
  --color-text-primary: var(--hf-black);
  --color-text-secondary: var(--hf-muted);
  --color-text-on-dark: var(--hf-vanilla);
  --color-text-on-dark-secondary: var(--hf-muted-on-dark);
  --color-border: var(--hf-black);
  --color-border-subtle: var(--hf-line);
  --color-shadow: var(--hf-black);
  --color-disabled: var(--hf-disabled);
  --color-focus: var(--hf-black);
  --color-success: var(--hf-success);
  --color-error: var(--hf-error);

  /* Typography */
  --font-display-stack: var(--font-display), var(--font-sans), "Segoe UI", system-ui, sans-serif;
  --font-sans-stack: var(--font-sans), "Segoe UI", "Noto Sans", system-ui, sans-serif;
  --text-display-xl: clamp(2.5rem, 1.55rem + 4.4vw, 5rem);
  --text-display: clamp(2rem, 1.45rem + 2.6vw, 3.5rem);
  --text-h1: clamp(1.875rem, 1.45rem + 1.9vw, 2.75rem);
  --text-h2: clamp(1.625rem, 1.3rem + 1.5vw, 2.375rem);
  --text-h3-display: clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem);
  --text-body-lg: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
  --text-body: 1rem;
  --text-body-sm: 0.875rem;
  --text-meta: 0.8125rem;
  --text-micro: 0.6875rem;

  /* Spacing (8px rhythm) */
  --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 0.75rem; --space-4: 1rem;
  --space-5: 1.25rem; --space-6: 1.5rem; --space-8: 2rem; --space-12: 3rem;
  --space-16: 4rem; --space-24: 6rem; --space-30: 7.5rem;

  /* Shape */
  --radius-xs: 6px; --radius-sm: 10px; --radius-md: 14px;
  --radius-lg: 20px; --radius-xl: 28px; --radius-full: 9999px;
  --border-hairline: 1px solid var(--color-border-subtle);
  --border-ui: 1.5px solid var(--color-border);
  --border-strong: 2px solid var(--color-border);

  /* Shadows */
  --shadow-hard-sm: 2px 2px 0 0 var(--color-shadow);
  --shadow-hard-md: 4px 4px 0 0 var(--color-shadow);
  --shadow-hard-lg: 6px 6px 0 0 var(--color-shadow);
  --shadow-clay-sm: inset 0 2px 0 0 rgb(255 255 255 / 0.7), 0 6px 16px -8px rgb(23 23 23 / 0.18);
  --shadow-clay-md: inset 0 2px 0 0 rgb(255 255 255 / 0.7), 0 14px 32px -14px rgb(23 23 23 / 0.24);

  /* Motion */
  --duration-fast: 120ms; --duration-base: 180ms; --duration-medium: 240ms; --duration-slow: 320ms;
  --ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);

  /* Layout */
  --container-max: 95rem;
  --header-h: 4rem;
  --bottom-nav-h: 4rem;
  --summary-w: 22rem;
}
```

Example primary button:

```css
.btn-primary {
  height: 44px;
  padding-inline: var(--space-5);
  border: var(--border-ui);
  border-radius: var(--radius-sm);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font: 700 0.9375rem/1 var(--font-sans-stack);
  letter-spacing: 0.03em;
  text-transform: uppercase;
  box-shadow: var(--shadow-hard-sm);
  transition: transform var(--duration-base) var(--ease-standard),
              box-shadow var(--duration-base) var(--ease-standard),
              background-color var(--duration-fast) var(--ease-standard);
}
.btn-primary:hover { background: var(--color-primary-hover); transform: translate(-1px, -1px); box-shadow: var(--shadow-hard-md); }
.btn-primary:active { background: var(--color-primary-pressed); transform: translate(2px, 2px); box-shadow: none; }
.btn-primary:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .btn-primary, .btn-primary:hover, .btn-primary:active { transform: none; transition: none; } }
```

shadcn/ui variable mapping: `background → --color-background`, `foreground → --color-text-primary`, `card`/`popover → --color-surface`, `primary → --color-primary`, `primary-foreground → --color-on-primary`, `muted-foreground → --color-text-secondary`, `border → --color-border-subtle`, `input → --color-border`, `ring → --color-focus`, `destructive → --color-error`.

---

# 19. DO / DON'T SUMMARY

| Do | Don't |
|---|---|
| Use Coral for every primary action, with Soft Black text | Put white text on Coral, or use Coral as text on pastels |
| Keep Vanilla Cream as the dominant background | Fill large reading areas with yellow or pink |
| Use TRT Structa Pro for hero, page and section headings | Set prices, product names, buttons or numbers in the display font |
| Outline and hard-shadow the things shoppers press | Outline every card in a grid at rest |
| Give product cards clay depth and reveal the outline on hover | Stack hard and clay shadows on one element |
| Use the radius scale by component purpose | Make every button, card and input a pill |
| Show real packshots on White at 1:1 with `contain` | Crop, tint or recolour packaging |
| Label every placeholder price, offer and testimonial as Demo | Invent ratings, counts, urgency or discounts |
| Use icons only for search, cart, menu, close, chevrons, quantity, remove, filter, sort, selected | Decorate headings, links and features with icons |
| Separate sections by surface colour and spacing | Draw divider lines between sections |
| Use one decorative shape at most, in the hero or closing CTA | Scatter blobs, stars or sparkles |
| Animate transform and opacity briefly, with a reduced-motion fallback | Float, pulse, bounce, autoplay or scroll-jack |
| Link every cart entry point to `/cart` | Reintroduce a cart drawer |

---

# 20. QUALITY CHECKLIST

Before a page or component is considered done:

- [ ] Only tokens from Section 18 are used; no raw HEX or one-off radius, border or shadow values.
- [ ] Vanilla Cream dominates; accents per section stay within two families.
- [ ] Every primary action is Coral with Soft Black text and a hard shadow; one primary action per card or section.
- [ ] Display font only on the hero, h1, h2, category names and campaign headings; numbers and prices in Manrope.
- [ ] Every text/surface pairing appears in Section 3.6.
- [ ] Product cards: 1:1 White image container, contain, name, price + pack size, category, one detail line, one ADD control, equal heights.
- [ ] Category cards use their assigned surface, `radius-xl`, `border-strong`, `shadow-hard-md`.
- [ ] No gradients, blur, glassmorphism, decorative blobs, invented badges, urgency or social proof.
- [ ] Icons only where functional.
- [ ] Hover, active, focus-visible and disabled states follow Sections 8 and 13.3; reduced motion removes movement.
- [ ] No horizontal overflow from 320px to 1920px; touch targets ≥ 44px; fixed bars cover nothing.
- [ ] Demo content is labelled and flagged.
- [ ] TRT Structa Pro commercial licence confirmed before commercial launch.

**Final directive:** Playful in shape and colour, disciplined in system. Make shopping obvious, make the brand unmistakable, and design with intention, not decoration.
