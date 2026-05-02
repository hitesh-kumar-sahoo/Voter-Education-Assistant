---
name: Election Education Design System
colors:
  surface: '#fbf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#f0eded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#454652'
  inverse-surface: '#303030'
  inverse-on-surface: '#f2f0f0'
  outline: '#767683'
  outline-variant: '#c6c5d4'
  surface-tint: '#4c56af'
  primary: '#000666'
  on-primary: '#ffffff'
  primary-container: '#1a237e'
  on-primary-container: '#8690ee'
  inverse-primary: '#bdc2ff'
  secondary: '#785900'
  on-secondary: '#ffffff'
  secondary-container: '#fdc003'
  on-secondary-container: '#6c5000'
  tertiary: '#181b23'
  on-tertiary: '#ffffff'
  tertiary-container: '#2c3039'
  on-tertiary-container: '#9597a2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000767'
  on-primary-fixed-variant: '#343d96'
  secondary-fixed: '#ffdf9e'
  secondary-fixed-dim: '#fabd00'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5b4300'
  tertiary-fixed: '#e0e2ee'
  tertiary-fixed-dim: '#c4c6d2'
  on-tertiary-fixed: '#181b24'
  on-tertiary-fixed-variant: '#434750'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: auto
  max-width: 1200px
---

## Brand & Style
The brand personality of this design system is authoritative, non-partisan, and profoundly accessible. It is designed to serve as a high-trust digital steward for the democratic process, catering to a diverse electorate ranging from first-time student voters to senior citizens. 

The visual style is **Corporate / Modern**, heavily influenced by Material Design 3 principles. It prioritizes clarity and institutional stability through a structured, card-based layout. By balancing deep, traditional navy tones with a warm gold accent, the UI evokes a sense of "modern government"—efficient, digital-first, but rooted in tradition and reliability.

## Colors
The color palette is anchored by a deep navy primary, chosen to convey institutional strength and seriousness. The white background ensures maximum legibility and a clean "official document" feel.

- **Primary (#1A237E):** Used for navigation, headers, and primary branding elements to establish authority.
- **Accent/CTA (#FFC107):** A high-visibility amber used exclusively for primary calls-to-action and critical interactive highlights, ensuring they stand out against the navy without sacrificing accessibility.
- **Surface & Background:** Pure white is used for the main canvas, while a very light indigo-grey (#F5F5F5) is used for container backgrounds to create subtle contrast between the page and content cards.

## Typography
This design system utilizes a dual-sans-serif pairing to maximize both impact and readability.

- **Headlines:** Inter is utilized in bold weights to provide a structured, systematic, and modern feel to section titles and page headers.
- **Body & UI:** Public Sans is chosen for all body text and interface labels. As a typeface specifically designed for government interfaces, it offers exceptional legibility across various screen sizes and ensures the content feels official and accessible.
- **Readability:** Body text maintains a generous line height (1.5-1.6) to reduce cognitive load when users are reading complex election information.

## Layout & Spacing
The layout follows a **Fixed Grid** approach for desktop to ensure content density remains manageable, while transitioning to a fluid model for mobile devices. 

- **Grid:** A 12-column grid is used for desktop layouts, allowing for card spans of 4 columns (for features) or 8 columns (for main articles).
- **Rhythm:** An 8px linear scale governs all spacing. This consistent mathematical rhythm ensures that internal card padding and external margins feel intentional and balanced.
- **Card Spacing:** Cards are separated by 16px to 24px gaps, allowing the "soft shadow" elevation to define the depth without the interface feeling cluttered.

## Elevation & Depth
In alignment with Material Design 3, this design system uses **Tonal Layers** combined with **Ambient Shadows** to communicate hierarchy.

- **Resting State:** Most cards sit at a low elevation (Level 1) with a soft, diffused shadow (blur: 8px, opacity: 0.05, color: #1A237E) to differentiate them from the flat background.
- **Interactive State:** Upon hover, elements transition to Level 2 elevation, where the shadow becomes slightly more pronounced (blur: 12px, opacity: 0.10) and the element may shift slightly upwards.
- **Overlays:** Modals and dropdowns use a higher elevation (Level 4) to clearly sit above the page content, utilizing a background blur (backdrop-filter) on the page behind them to focus the user's attention.

## Shapes
The shape language is defined by **Rounded** geometry to soften the institutional feel, making the assistant feel approachable and user-friendly.

- **Core Elements:** Buttons and Input fields use a 0.5rem (8px) radius.
- **Containers:** Standard cards and content containers use a 1rem (16px) radius to create a soft, modern silhouette.
- **Interactive Accents:** Small UI elements like chips or badges utilize a pill-shape (full rounding) to distinguish them from structural components.

## Components
- **Buttons:** Primary buttons are filled with the Amber (#FFC107) accent, using black or deep navy text for high contrast. Secondary buttons use a Navy (#1A237E) outline with a transparent background.
- **Cards:** Cards are the primary container. They feature a white background, a 16px corner radius, and a subtle 1px border (#E0E0E0) combined with the Level 1 ambient shadow.
- **Input Fields:** Text fields utilize the Material "Outlined" style with a 1px border. On focus, the border thickens to 2px and changes to the Navy primary color.
- **Progress Steppers:** Essential for "Voter Journey" workflows, these use a horizontal or vertical line with Navy nodes, turning Amber once a step is completed.
- **Fact-Check Callouts:** A specialized component with a thick left-border in Navy and a very light Navy tint (#F0F2FF) for the background, used to highlight critical election data or verified facts.
- **Chips:** Small, rounded elements for "Election Type" or "Status" tags, using low-saturation versions of the brand colors to avoid visual noise.