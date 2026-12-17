---
name: ui-design-layout
description: Standards for UI layout, styling, and visual design in the Shop_Project. Use whenever refactoring, styling, or creating React components, pages, forms, or views. Strictly prohibits modifying any application logic, Redux state, event handlers, Firebase service layer, or Formik validation schemas while applying design.
---

# UI Design & Layout Guidelines (ui-design-layout)

This skill provides styling guidelines, design system tokens, and layout best practices for the Shop_Project. It also enforces a strict boundary between presentation (UI/CSS/HTML structure) and application logic.

---

## 1. Strict Boundary: No Application Logic Modifications

> [!IMPORTANT]
> **CRITICAL DIRECTIVE: DO NOT MUTATE APPLICATION LOGIC**
> When using this skill to implement design, layout, or visual styling, you are **strictly prohibited** from altering the application's runtime logic, state flow, and data management. 

### What You CANNOT Modify:
- **Redux Store & Actions:** Do not change, delete, or add files under `src/redux/`. Do not modify Redux hook invocations (`useAppSelector`, `useAppDispatch`).
- **React State Hooks:** Do not alter the initialized values, updater functions, or types of `useState`, `useReducer`, `useEffect`, or `useMemo` hooks unless explicitly adding visual-only flags (e.g., toggling a modal's visual transition state).
- **Form Validation & Event Handlers:** Do not modify `Formik` configuration structures, `Yup` validation schemas, or the logical execution flow inside submit handlers (`onSubmit`, `handleSubmit`). Keep user inputs, type constraints, and validation schemas exactly as they are.
- **Service & API Layer:** Do not change Firebase database connectors, authorization listeners (`connectToApp`), local storage synchronizations (`HistorySync`, `FavSync`), or utility files under `src/services/`.
- **Navigation Flow:** Do not modify routing paths in `<Routes>` or route parameter handling.

### What You CAN Modify:
- **Styling Files:** Edit CSS Modules (e.g., `*.module.css`), inline style definitions, global CSS variables in `src/index.css`, or Material UI `sx` props.
- **HTML / React Structural Elements:** Rearrange tags, introduce wrapper `<div>` containers, or convert plain blocks into Flexbox/Grid wrappers for layout alignment.
- **Typography and Semantic Elements:** Replace plain `div` tags with semantically correct header (`<h1>`-`<h6>`), footer, header, main, section, or article tags to improve layout structure.
- **CSS Classes:** Add, delete, or toggle `className` values using imported CSS modules (e.g., `className={styles.container}`).

---

## 2. Design System & CSS Tokens

Always utilize the standardized design tokens defined as CSS variables in [index.css](file:///Users/ladakojceva/Shop_Project/src/index.css). Do not use hardcoded color values.

### Color Tokens
- **Backgrounds:**
  - App Canvas background: `var(--bg-primary)` (`#0B0D0E`)
  - Elevated Container / Cards: `var(--bg-surface)` (`#16191C`)
  - Inputs & Dropdowns: `var(--bg-interactive)` (`#202428`)
  - Hover States: `var(--bg-surface-hover)` (`#1F242A`)
- **Borders:**
  - Subtle divider: `var(--border-subtle)` (`#2E343B`)
  - Active input / highlight border: `var(--border-active)` (`#4B5563`)
- **Accents:**
  - Brand Primary (Electric Blue): `var(--accent-brand)` (`#3B82F6`)
  - Stock indicator (In-stock emerald): `var(--accent-stock)` (`#10B981`)
  - Stock background: `var(--accent-stock-bg)` (`#064E3B`)
  - Out of stock / Error / Cancel: `var(--accent-danger)` (`#EF4444`)
  - Rating stars: `var(--accent-star)` (`#EAB308`)

### Typography
- **Primary Font Family:** `var(--sans)` (`Inter`, system-ui, sans-serif) for all headers, body copy, and UI text.
- **Code/Data Font Family:** `var(--mono)` for IDs, numbers, and tabular data metadata.
- **Hierarchy Rules:**
  - Title headers (H1/H2): `font-weight: 700`, `letter-spacing: -0.02em`
  - Subsections & labels: `font-weight: 500` or `600`
  - Body & normal text: `line-height: 1.5`, `color: var(--text-primary)`

### Geometry & Spacing Tokens
- **Padding & Margins:**
  - Extra Small: `var(--space-xs)` (4px)
  - Small: `var(--space-sm)` (8px)
  - Medium: `var(--space-md)` (16px)
  - Large: `var(--space-lg)` (24px)
  - Extra Large: `var(--space-xl)` (32px)
- **Border Radius:**
  - Container cards and lists: `16px`
  - Buttons, inputs, and form controls: `12px`

---

## 3. Styling Best Practices in Shop_Project

1. **CSS Modules over Ad-hoc CSS:** 
   Prioritize writing component styles inside local CSS Module files (e.g., `Header.module.css`). Use the `styles.className` import pattern rather than writing global classes unless modifying `index.css`.
2. **Unified States:**
   All interactive components (buttons, text inputs, clickable links) must explicitly declare hover (`:hover`), active (`:active`), and focus (`:focus` / `:focus-visible`) styles to improve responsiveness.
3. **Contrast Verification:**
   Ensure text is always legible. Muted labels must be `var(--text-secondary)` or `var(--text-muted)`. Do not render light text over light colors or dark text over dark colors.
4. **Layout Alignment:**
   Align card items, prices, action buttons, and control elements horizontally using Flexbox (`display: flex; align-items: center; justify-content: space-between;`) or CSS Grid.

---

## 4. Verification Workflow

After modifying files to improve the layout or design:
1. Run local TypeScript and compiler checks (`npm run build` or Vite compiler indicators) to ensure no syntax errors were introduced.
2. Manually test the components to verify that:
   - Form inputs still accept values, and validation errors display correctly when submitted.
   - Click events, route transitions, and UI toggles trigger the expected behavior.
   - Redux actions dispatch properly and components re-render with updated state.
