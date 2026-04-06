# NOTES.md

**Name:** Regine Thimothée

**Time to Complete:** ~20 hours across 3 days

| Day      | Focus                                                       | Time   |
| -------- | ----------------------------------------------------------- | ------ |
| Friday   | Research, inspiration, sketching, wireframes & final mockup | ~7 hrs |
| Saturday | Component architecture, functionality & full desktop build  | ~8 hrs |
| Sunday   | Responsive design, cleanup & submission prep                | ~5 hrs |

---

## Design Process

Before writing a single line of code, I spent time understanding the form and where it fell short. My process looked like this:

1. **Inspiration** : Browsed Dribbble for form design direction and visited the Giftogram site to pull their purple brand color and logo.
2. **Sketch** : Rough pencil and paper sketch to get initial ideas out quickly.
3. **Wireframes** : Low-fidelity wireframes to establish layout and structure.
4. **Component exploration** : Even knowing I'd use shadcn, I designed the components in Figma first to visualize how they'd look and behave.
5. **Final mockups** : High-fidelity designs across desktop, tablet, and mobile (see `design-spec/` folder).

---

## What I Changed & Why

### Layout & Visual Hierarchy

The original form had a flat, single-column layout where section titles, labels, and helper text all competed for attention at similar weights and sizes. On first glance my eyes didn't know where to land, and after some research I understood why.

The layout was creating an [F-shaped reading pattern](https://uxplanet.org/f-shaped-pattern-for-reading-content-80af79cd3394), which the [Nielsen Norman Group](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) describes as a sign that design lacks clear guidance, users end up scanning and missing important information as a result.

To address this I moved to a two-column layout where the left side acts as a section description panel and the right side contains the actual inputs. This does three things:

- **Wayfinding:** The bold section headings on the left act as anchors as users scroll, so they always know where they are in the form.
- **Contextual clarity:** The left side provides a "why" for each section without cluttering the input area.
- **Reduced visual noise:** The right side stays clean and focused purely on data entry.

### Typography

I introduced Inter as the typeface and established a clear type scale to create proper hierarchy:

**Desktop/Tablet:** H1 48px bold, H2 24px semibold, subtext 18px, body/placeholder 16px, labels/help text 14px semibold

**Mobile:** H1 28px bold, H2 20px semibold, subtext 18px, body/placeholder 16px, labels/help text 16px semibold

### Component Architecture

The original codebase included `Section`, `Subsection`, and `FieldRow`, components that handled layout and labeling with inline styles. These felt like they could be absorbed directly into the section container components themselves, so I removed them and let each section (e.g. `General`, `Recipients`) own its own layout using Tailwind and shadcn primitives.

**New components introduced:**

- `SectionDetails` : the left panel that renders the section title, description, and optional contextual alerts. The purple left border accent was a deliberate aesthetic choice to add brand personality and visually separate the descriptive content from the inputs.
- `ToggableCard` : a bordered card component that wraps a toggle with a title and description, used for on/off settings throughout the form.

**Updated components:**

- `TextInput`, `TextArea`, and `Status` were refactored to use shadcn primitives (`Input`, `Textarea`, `Alert`) instead of plain HTML elements with inline styles, giving them consistent styling, better accessibility defaults, and easier customization via Tailwind.

On the topic of TypeScript, I kept this in JSX since the assessment was in plain React, but in a real product context I'd advocate for migrating to TSX in waves. Starting with shared components like `Status`, `SectionDetails`, and `ToggableCard` and working outward would make the codebase more maintainable and catch prop errors early. It's something I'd flag as a natural next step.

### Form Components & UX

The original select components were visually ambiguous, labels appeared beside inputs rather than above them, and the elements looked more like static lists than interactive controls. I replaced them with shadcn components for consistency and familiarity, and used the [WDS MultiSelect](https://wds-shadcn-registry.netlify.app/components/multi-select/) (built on shadcn primitives) for fields where multiple selections made more semantic sense given the underlying data structure.

Checkboxes were replaced with toggles where the language implied a clear on/off state, phrases like "If enabled..." and "Allow..." map more naturally to a toggle interaction than a checkbox.

### Required Fields

Per [Nielsen Norman Group's guidance on required fields](https://www.nngroup.com/articles/required-fields/), I marked the only required field (Team name) with a red asterisk placed before the label, making it easy to identify by scanning the left edge. The submit button is disabled until the field is filled, reducing the need for error recovery.

### Status Components

The original form used plain inline text for important notices (billing warnings, campaign info). I introduced a `Status` component with variants (`info`, `warning`, `success`, `danger`) that uses color and iconography to communicate tone at a glance, making critical information harder to miss.

### Brand & Visual Polish

I pulled Giftogram's purple through as the primary color, applied to the submit button, focus states, toggles, and the section detail accents on the left panel. The favicon was updated to the Giftogram logo to give the tab a finished, product-ready feel.

The submit button was also made wider and centered on desktop/tablet, and full-width on mobile, making it much harder to miss than the original small bottom-right placement.

### Responsive Design

The form is fully responsive across mobile, tablet, and desktop. The two-column layout collapses to a single column on mobile, margins scale from 20px (mobile) → 32px (tablet) → centered max-width on desktop, and font sizes adjust per the type scale above.

### Known Issue

During development I encountered a horizontal overflow bug on mobile caused by the Radix UI portal used by the sersavan community MultiSelect component (an open source component built on shadcn primitives). After significant debugging (screenshot in `design-spec/`) I identified it was related to the component's internal width calculations rendering outside the DOM tree. I swapped it for the [WDS MultiSelect](https://wds-shadcn-registry.netlify.app/components/multi-select/) from Web Dev Simplified's shadcn registry, which resolved the issue cleanly. Given more time I would investigate a fully custom accessible multi-select to eliminate the third-party dependency entirely.

### Tech Stack

React, Vite, shadcn/ui, Tailwind CSS, Radix UI, Lucide icons, WDS MultiSelect. Shadcn components were used intentionally, shipping something polished within a reasonable timeframe is a product skill in itself.

---

_This is how I look when someone disagrees with me about putting the milk before the cereal 🥣_

![[gif here]](https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXVid2hqMDR4NXhsajY2YzZvdDV5Y3dsdTU4OWxxcnk3cW4zMDltaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/dUQCv3Rwe796g1mTPs/giphy.gif)
![[gif here]](https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExenBvbG1xN2tqbXhxb2xnbnllMWc3bWF2dG8zOTQ3NDdkdHg4MndnbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MMGx2wau5mRE1eP5ap/giphy.gif)
