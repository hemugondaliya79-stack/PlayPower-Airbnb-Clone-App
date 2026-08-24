# PlayPower Labs - Airbnb Listing Page Clone
### Candidate Name: Gondaliya Hemankshi

This repository contains a high-fidelity, pixel-perfect frontend clone of an Airbnb listing page, built specifically for the **PlayPower Labs Software Engineer Intern** take-home assignment.

---

## 1. Project Overview & Assignment Objective

The objective of this assignment is to build a production-quality, responsive desktop clone of a specific Airbnb property listing page ("Romantic Jacuzzi 1HK Candolim | Mirashya UG10"). 

This project demonstrates:
1. **Product Thinking**: Implementing polished visual aesthetics and interactive flows that feel native to Airbnb.
2. **Component Modularity**: Organizing clean component boundaries (separating search, overview, sleeping arrangements, description, rules, calendar range picks, and gallery lightbox views).
3. **Strict Accessibility (A11y)**: Restoring focus to initiating buttons, trapping keyboard tabs inside dialog panels, and implementing proper ARIA attributes.
4. **Security Awareness**: Ensuring input sanitization, safe URL handling, and documenting OWASP recommendations.

---

## 2. Interactive Features

- **Date Range Picker & Live Pricing Engine**: In the booking widget, selecting check-in and checkout ranges dynamically computes the number of nights, applying a **10% promo discount** when claimed, and updating all tax and service fee cost rows. Includes a "Clear dates" action to reset fields.
- **Interactive Guest Count Dropdown**: Counter selectors for Adults, Children, Infants, and Pets that enforce a strict maximum occupancy of 3 guests (excluding infants).
- **Reviews Search Filter**: Real-time keyword filter input in the reviews header that dynamically matches reviewer descriptions and names with smooth fade-in animations.
- **Wishlist Save & Persistent Storage**: Wishlist heart toggles persist saved states across browser sessions using `localStorage`.
- **Lightbox Navigation Ribbon**: Horizontal thumbnail carousel in the full-screen photo lightbox, letting users view micro-previews of all 9 photos and click to jump directly to any photo.
- **Cancellation Policy Timeline Modal**: A visual refund schedule displaying milestones (Full Refund, 50% Refund, No Refund) using colored progress nodes.
- **User Profile Navigation Dropdown**: Click-outside-to-close user dropdown list on the right-hand side of the sticky Navbar header.

---

## 3. Technology Stack

- **Framework**: React 18 + Vite (fast HMR, lightweight bundling)
- **Styling**: Tailwind CSS (sleek utility styling)
- **Icons**: Lucide React (vector svg iconography)
- **Linter**: Oxlint (instant static analysis scanner)

---

## 4. Component Architecture

The codebase matches the expected component boundaries:

```
App
├── Navbar (User Profile Dropdown Menu)
├── ListingHeader
├── PhotoGrid (Hero mosaic gallery layout)
├── ListingInfo (Left Column details wrapper)
│   ├── ListingOverview (Host specs, Guest Favorite badge, and highlights list)
│   ├── SleepingArrangements (King bed and convertible sofa icons)
│   ├── ListingDescription (Expandable space overview)
│   ├── AmenitiesSection (All amenities categories dialog)
│   └── HostAndRules (Cancellation visual timeline & Detailed rules modals)
├── BookingWidget (Right Column sticky calculations & date ranges)
├── ReviewsSection (Keyword search filters)
├── LocationSection (Listing neighborhood map)
├── Footer (Support directory maps)
├── PhotoTourModal (Categorized photo collections)
└── Lightbox (Full screen overlay with scrollable preview ribbon)
```

---

## 5. Local Setup & Commands

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18+) installed.

### Setup Steps
1. Navigate to the project directory:
   ```bash
   cd Playpower_Labs_Submission_Gondaliya_hemankshi
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
   Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Available Commands
- `npm run dev`: Starts the local hot-reload dev server.
- `npm run build`: Compiles the optimized production-ready bundle inside the `dist/` folder.
- `npm run lint`: Scans the `/src` folder using Oxlint for syntax or warning violations.
- `npm run preview`: Launches a local server previewing the compiled production bundle.

---

## 6. UX & Accessibility Decisions

- **Modals Focus Management**: Open triggers on modals save `document.activeElement` into a React `useRef`. When modals close, focus is immediately restored to the button that triggered it, preventing focus loss.
- **Focus Trapping**: Photo Tour and Lightbox modals listen to `Tab` / `Shift + Tab` key presses to block focus from slipping onto hidden elements behind the backdrop.
- **Typography & Spacing**: Standardized on Inter typography with curated HSL brand colors (Airbnb red `#FF385C`, text `#222222`, and muted gray `#717171`) to convey a premium feel.
- **Lazy Loading**: `loading="lazy"` tags are attached to grid and list images below the fold, while the main hero grid images are eagerly loaded to maximize LCP speeds.

---

## 7. Security Considerations (OWASP Review)

As a high-fidelity client-only prototype, this application implements the following frontend security controls:
1. **XSS Protection**: Inputs from the review search filter query are rendered using standard React JSX curly braces (which automatically escapes text values, preventing HTML injection/XSS).
2. **API Isolation**: All listing data resides in a static read-only database asset ([listingData.js](file:///c:/Users/DELL/Downloads/Playpower_Labs_Submission_Gondaliya_hemankshi/src/data/listingData.js)). No environment variables or API keys are hardcoded in the bundle.
3. **Web Share API Failbacks**: Clipboard copying checks for `navigator.clipboard` or fallback methods, avoiding crashes on older browsers while preventing clipboard injection.
4. **Rel Target Constraints**: Outbound links (like Vercel references) use `rel="noopener noreferrer"` to block reverse-tabnabbing vulnerabilities.

---

## 8. Originality Statement & AI Disclosure

All CSS layouts, calculations, calendar day grids, and component flows are written originally for this submission. The reference page was used purely for visual alignment and feature ideas.

**AI Usage Disclosure**: Google Antigravity IDE was used as a pair-programmer to assist in refactoring inline views into modular components, auditing focus trap key listeners, cleaning up broken symbol characters from the dataset, and validating linting checks.

---

## 9. Future Production Architecture

If scaled to a global production product, the application would deploy on the following cloud architecture:

1. **Static Assets**: Compiled assets served globally via Cloudflare CDN.
2. **API Gateway**: Routing traffic to microservices (AWS API Gateway or Kong).
3. **Services**:
   - **Listing Service**: Node.js/Go backend serving listing details (cached in Redis, saved in MongoDB).
   - **Booking Engine**: Enforces transactions, dates locking, and payment capture, saving to PostgreSQL with transaction isolation levels.
   - **Search & Filter**: Elasticsearch indexing amenities, geolocation distance ranges, and ratings.
4. **Monitoring & Analytics**: OpenTelemetry logs aggregated in Datadog or Prometheus.
