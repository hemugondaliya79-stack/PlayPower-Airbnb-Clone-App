# AI Prompt Sequence - Playpower Labs Take-Home Assignment
**Candidate:** Gondaliya Hemankshi  
**Live Production URL:** https://playpower-airbnb-clone-rho.vercel.app  
**Repository / Stack:** React + Vite + Tailwind CSS + Lucide Icons (Desktop-First)

---

## Overview & Workflow Strategy
This document records the exact iterative AI prompt sequence used with Google Antigravity to build the desktop-only Airbnb Listing Page clone independently, matching the visual fidelity, typography, micro-interactions, photo tour gallery, and keyboard-accessible lightbox of the reference.

---

### Prompt 1: Requirements & Architecture Plan Simplification
> **User Prompt:**
> STOP. Simplify the implementation plan before coding.
> The previous plan is over-engineered for the Playpower Labs assignment.
> Use the assignment document as the source of truth.
> 
> REQUIRED:
> 1. Desktop Airbnb listing page matching the reference.
> 2. Photo Tour opened from "Show all photos" or hero image.
> 3. Lightbox opened from gallery photos.
> 4. Lightbox previous/next buttons.
> 5. LEFT/RIGHT keyboard navigation.
> 6. ESC to close.
> 7. Matching layout, spacing, typography, colors, icons, images, hover states, animations and transitions.
> 8. Keyboard accessibility and focus management.
> 9. Production-scale architecture diagram.
> 10. AI prompt sequence documentation.
> 11. Clean, complete React implementation.
> 
> NOT REQUIRED: Backend, Authentication, Database, Real booking system, Real payment, Interactive booking calendar, Real-time pricing, Guest management, Mobile UI.
> Keep the project simple and focused. Use React + Vite and reusable components.

---

### Prompt 2: Project Scaffolding & Core Navbar Component
> **User Prompt:**
> Let's begin building the Airbnb Listing Page clone following the minimal architecture plan.
> Tasks:
> 1. Initialize/Verify the React + Vite project structure with Tailwind CSS configured for Airbnb branding colors (#FF385C for primary brand red, #222222 for main text, #717171 for subtexts, #DDDDDD for borders).
> 2. Install `lucide-react` for standard Airbnb icons.
> 3. Create `src/data/listingData.js` containing complete static mock data matching the reference property ("Romantic Jacuzzi 1HK Candolim | Mirashya UG10") including title, pricing (?28,499 for 5 nights), ratings (4.95, 19 reviews), host details, specs (3 guests, 1 bedroom, 1 bed, 1 bathroom), amenities, house rules, and an organized array of high-quality categorized photos with captions.
> 4. Implement `src/components/Navbar.jsx` matching the desktop Airbnb reference:
>    - Left: Airbnb logo in brand red.
>    - Center: Interactive search pill ("Anywhere | Anytime | Add guests") with the red search icon button.
>    - Right: "Become a host", global globe icon, and the user menu pill (hamburger + profile avatar).

---

### Prompt 3: Listing Header & 5-Photo Hero Grid Components
> **User Prompt:**
> Let's continue building the main view by implementing the header section and the 5-photo hero grid.
> Tasks:
> 1. Create `src/components/ListingHeader.jsx`:
>    - Render the main property title ("Romantic Jacuzzi 1HK Candolim | Mirashya UG10") with exact Airbnb typography and weight.
>    - Render the right-aligned "Share" and "Save" action buttons with icons (upload/share arrow and heart outline) and underline/hover effects matching Airbnb.
> 2. Create `src/components/PhotoGrid.jsx`:
>    - Build the 5-photo mosaic grid layout matching the reference page: 1 large primary image on the left, and 4 smaller grid images on the right.
>    - Implement smooth hover states (subtle zoom/darkening effect) on the photos.
>    - Add the overlay "Show all photos" button with a grid icon at the bottom-right of the photo collage that triggers the Photo Tour modal.
>    - Make individual images clickable to open either the Photo Tour or directly jump to the Lightbox at the specific image index.

---

### Prompt 4: Listing Info, Amenities, and Sticky Booking Widget Components
> **User Prompt:**
> Let's proceed with the main body of the listing page, breaking down the left column information and the right column static booking card.
> Tasks:
> 1. Create `src/components/ListingInfo.jsx`:
>    - Render property type, location badge ("Entire serviced apartment in Candolim, India"), and core specs (3 guests · 1 bedroom · 1 bed · 1 bathroom).
>    - Add the "Guest favourite" badge section with rating (4.95) and review count (19 reviews) styled exactly like Airbnb.
>    - Render host profile summary, key property highlights, description section ("About this space"), and the amenities grid ("What this place offers") with corresponding icons.
> 2. Create `src/components/BookingWidget.jsx`:
>    - Build the desktop sticky booking card sidebar matching the reference.
>    - Display the pricing header (?28,499 for 5 nights) and the promotional banner ("Get 10% off your next stay. Terms apply" with a "Claim" button).
>    - Render the interactive-looking date/guest selection box border and the prominent red "Reserve" button.
>    - Include the static price calculation breakdown (nightly rate calculation, cleaning fee, service fee, total).

---

### Prompt 5: Reviews, Location, Host Details, House Rules, and Footer Components
> **User Prompt:**
> Let's continue building the remaining sections of the main listing page body and footer.
> Tasks:
> 1. Create `src/components/ReviewsSection.jsx`:
>    - Render the overall guest rating breakdown (e.g., 4.95) and category rating bars (Cleanliness, Accuracy, Check-in, Communication, Value).
>    - Display a clean grid/list of sample guest reviews with reviewer avatars, names, dates, and review text.
> 2. Create `src/components/LocationSection.jsx`:
>    - Render the location header ("Where you'll be") and a clean static map preview box with neighborhood description text for Candolim, Goa/India.
> 3. Create `src/components/HostAndRules.jsx`:
>    - Render the host profile card (Host details, co-host info if any, response time).
>    - Render the "Things to know" section covering House rules, Safety & property, and Cancellation policy.
> 4. Create `src/components/Footer.jsx`:
>    - Build the standard Airbnb desktop footer with links, copyright, and support details.

---

### Prompt 6: Photo Tour Modal and Lightbox Component with Keyboard Navigation
> **User Prompt:**
> Let's implement the two required interactive modal overlays (Photo Tour and Lightbox) with full keyboard accessibility and smooth transitions.
> Tasks:
> 1. Create `src/components/PhotoTourModal.jsx`:
>    - Full-screen modal overlay opened from the "Show all photos" button or hero images.
>    - Display a categorized gallery view showing grouped sections (Living room, Full kitchen, Bedroom, Full bathroom, Exterior, Pool) with clear titles, counts, and image thumbnails matching the reference.
>    - Include a close button (×) and top action bar (Share, Save). Clicking any photo opens the Lightbox at that specific index.
> 2. Create `src/components/Lightbox.jsx`:
>    - Full-screen single-photo viewer overlay opened from the Photo Tour or gallery grid.
>    - Display the active image with high fidelity, photo title/caption, and image counter (e.g., "1 of 9").
>    - Include previous (<) and next (>) navigation buttons.
>    - Add robust keyboard event listeners: Left Arrow (?) for previous photo, Right Arrow (?) for next photo, and ESC key to close the lightbox / return to the photo tour.
>    - Implement focus trapping and proper ARIA accessibility attributes (aria-label, role="dialog").

---

### Prompt 7: App Assembly, State Wiring, and Documentation
> **User Prompt:**
> Let's finalize the Airbnb Listing Page clone by wiring all components together in `App.jsx` and organizing the final documentation.
> Tasks:
> 1. Update `src/App.jsx`:
>    - Import all components.
>    - Manage application states cleanly (`activeModal`, `currentPhotoIndex`, `isSaved`, `toastMessage`).
>    - Wire up click handlers and global window keyboard listeners.
> 2. Verify project build & polish.
> 3. Output documentation notes and architecture guide.

---

### Prompt 8: Final Polish & Visual Parity Check
> **User Prompt:**
> Let's do a final sanity check on the deployed app for any visual bugs, overflow, or interaction hiccups.
> Tasks:
> 1. Modal Flow Check: Verify opening and transitioning between Photo Tour and Lightbox.
> 2. Keyboard Accessibility: Left/Right navigation and ESC cleanup.
> 3. Typography & Spacing: Check border-radius, font weights, and margins against the reference.
> 4. Console Errors: Clean up unused imports and verify clean build.
> 5. Confirm production readiness on Vercel live URL.
