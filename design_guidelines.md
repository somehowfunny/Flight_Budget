# Design Guidelines: Travel Deal Finder Application

## Design Approach
**Reference-Based Approach** drawing from travel industry leaders (Airbnb, Google Flights, Skyscanner) with a focus on discovery and visual appeal. This app transforms flight searching from a utility into an exciting deal-hunting experience.

## Core Design Principles
1. **Discovery-First**: Emphasize the thrill of finding unexpected destinations at great prices
2. **Visual Hierarchy**: Price and destination immediately scannable
3. **Trust & Transparency**: Clear pricing, direct booking links, no hidden information
4. **Speed & Efficiency**: Fast loading, instant visual feedback

## Color Palette

**Primary Brand Colors:**
- Primary: 220 90% 56% (Vibrant travel blue - trust and sky)
- Primary Dark: 220 85% 45% (Deeper blue for dark mode)

**Supporting Colors:**
- Background Light: 0 0% 98% (Clean white base)
- Background Dark: 220 20% 12% (Rich dark blue-gray)
- Success/Deal: 142 76% 45% (Fresh green for great deals)
- Warning: 38 92% 50% (Amber for price alerts)
- Surface Light: 0 0% 100% (Card backgrounds)
- Surface Dark: 220 18% 16% (Dark mode cards)

**Text Colors:**
- Text Primary Light: 220 15% 15%
- Text Secondary Light: 220 10% 45%
- Text Primary Dark: 210 20% 95%
- Text Secondary Dark: 210 15% 65%

## Typography

**Font Families:**
- Primary: 'Inter' (Google Fonts) - Clean, modern sans-serif for all UI
- Accent: 'Plus Jakarta Sans' (Google Fonts) - Rounded, friendly for headings and CTAs

**Scale:**
- Hero Heading: text-5xl md:text-6xl lg:text-7xl font-bold
- Section Heading: text-3xl md:text-4xl font-bold
- Card Title: text-xl font-semibold
- Body: text-base
- Caption/Meta: text-sm text-secondary

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing (icons, inline elements): p-2, gap-2
- Component spacing: p-4, p-6, gap-4
- Section spacing: py-12 md:py-16 lg:py-20
- Container max-width: max-w-7xl

**Grid System:**
- Search Section: Single column, centered, max-w-4xl
- Results Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Mobile: Always single column with full-width cards

## Component Library

### Hero Section
- Full-width gradient background (220 90% 56% to 280 85% 65%)
- Centered content with max-w-4xl
- Large heading: "Find Amazing Flight Deals Anywhere" with accent on "Anywhere"
- Subheading explaining the concept
- Integrated search form as hero CTA
- Background: Subtle travel-themed illustration or abstract wave pattern (not photo)

### Search Form (Hero/Sticky)
- Floating card design with shadow-xl and backdrop-blur
- Three inputs side-by-side on desktop, stacked on mobile:
  - Date Range Picker (From - To dates)
  - Max Price per Person (number input with currency)
  - Search button (vibrant primary color, icon + text)
- Icons from Heroicons (calendar, currency, search)
- Input styling: rounded-lg, focus:ring-2, border-2 border-transparent focus:border-primary

### Flight Card (Results)
- Rounded-xl card with hover:shadow-xl transition
- Card layout:
  - Destination name (large, bold, with country flag emoji)
  - Airline logo area (placeholder or fetched)
  - Price (huge, accent color if great deal)
  - Date range summary
  - "Book Now" button (outline variant with backdrop-blur if over image)
  - External link icon
- Visual indicator: Green "Great Deal!" badge if price is significantly below average
- Skeleton loaders while fetching

### Header/Navigation
- Sticky header with backdrop-blur-lg
- Logo/Brand on left
- Quick filters on right (Sort by: Price, Destination, Airline)
- Search count indicator: "Found 47 deals"

### Empty States
- Friendly illustration placeholder
- Clear messaging: "No deals found. Try adjusting your dates or budget"
- Suggestion chips to modify search

### Loading States
- Skeleton cards in grid layout (6-9 placeholders)
- Animated shimmer effect
- "Searching flights..." with subtle plane animation

## Visual Enhancements

**Micro-interactions:**
- Card hover: scale-105 transform with shadow increase
- Button hover: brightness adjustment only
- Search button: Subtle pulse animation when idle
- Success toast for deal alerts

**Icons:**
- Use Heroicons throughout via CDN
- Plane, calendar, currency-dollar, external-link, location-marker icons

**Badges & Tags:**
- Pill-shaped with rounded-full
- Color-coded: Green (Great Deal), Blue (Popular), Amber (Limited)

## Images

**Hero Section:**
- Abstract geometric travel pattern or gradient illustration (not photo)
- SVG-based for performance
- Subtle animation on scroll

**Flight Cards:**
- Airline logos from public APIs or placeholders
- Small destination thumbnail (optional, only if API provides)
- Flag emojis for countries (built-in, no images needed)

## Accessibility

- Dark mode toggle in header (moon/sun icon)
- All interactive elements: min-height 44px touch target
- Form inputs: clear labels, ARIA attributes
- Focus states: 2px ring offset
- Skip to results link for keyboard users
- Screen reader announcements for search results count

## Responsive Strategy

**Mobile (< 768px):**
- Single column layout
- Stacked search inputs
- Full-width cards
- Sticky search button at bottom

**Tablet (768px - 1024px):**
- 2-column results grid
- Search form in 2 columns (dates + price)

**Desktop (> 1024px):**
- 3-column results grid
- Full search form horizontal
- Sticky header with all filters visible

## Performance

- Lazy load results as user scrolls (infinite scroll or pagination)
- Debounced search input (500ms)
- Optimistic UI updates
- Progressive enhancement for animations

This creates a modern, exciting travel search experience that makes finding deals feel like a discovery adventure rather than a chore.