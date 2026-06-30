# 📍 ServiceConnect — Skilled Local Workers Finder

ServiceConnect is a premium, highly responsive React web application designed to connect users with skilled, verified local service professionals (plumbers, electricians, carpenters, painters, and more). Featuring an interactive map interface, real-time proximity calculation, advanced sorting/filtering, and a seamless checkout/booking system, it brings local services right to the user's doorstep.

---

## ✨ Features

- **📍 Proximity-Based Search**: Instantly calculates the distance between the user's location (via GPS or custom location picker) and the service professionals using the **Haversine formula**.
- **🗺️ Interactive Map Layer**: Utilizes Leaflet maps (OpenStreetMap tiles) to display real-time positions of nearby workers, with dynamic custom marker icons matching category colors and availability status.
- **🔍 Granular Filters & Sorting**:
  - **Category**: Plumber, Electrician, Carpenter, Painter, AC Repair, Mechanic, Cleaner, Gardener.
  - **Proximity Radius**: Custom distance radius selector (e.g., 2km, 5km, 10km).
  - **Availability**: Instantly filter for "Available" vs. "Busy" workers.
  - **Rating**: Filter for high-performing professionals (e.g., 4.5+ stars).
  - **Pricing**: Filter by hourly charges.
- **📅 Intuitive Booking System**: A multi-step appointment scheduler that lets users choose a date and time slot, input their address, view detailed payment breakdowns, and confirm bookings with a download receipt option.
- **👤 Rich Worker Profiles**: Beautiful profile pages displaying work experience, ratings, worker specialties, verification badges, contact information (phone/email), and actual customer reviews.
- **🌗 Dark Mode**: A custom, fully-styled dark mode toggle designed using rich, premium color palettes.
- **📱 Fully Responsive UI**: Optimized for mobile, tablet, and desktop viewports, featuring fluid CSS layouts and custom responsive design hooks.

---

## 🛠️ Tech Stack

- **Core**: React 19, JavaScript (ES6+)
- **Build Tool**: Vite 8
- **Styling**: Vanilla CSS (Premium, cohesive design tokens, smooth animations, and layout adjustments)
- **Maps**: Leaflet JS (loaded dynamically via CDN)
- **Linter**: Oxlint (ultra-fast JS/JSX linter)

---

## 📂 Project Structure

```
service-connet/
├── index.html               # Main entry point with dynamically injected scripts
├── package.json             # Scripts and dependencies
├── vite.config.js           # Vite server configuration
├── .oxlintrc.json           # Oxlint code quality configuration
├── src/
│   ├── App.jsx              # Main app container, handles page routing and Dark Mode state
│   ├── index.css            # Base stylesheet containing CSS custom properties and global animations
│   ├── components/          # Reusable UI component library
│   │   ├── Avatar.jsx       # Custom text-based fallback avatars
│   │   ├── Badge.jsx        # Pill-shaped status indicators
│   │   ├── Btn.jsx          # Reusable buttons with multiple style variants
│   │   ├── Dropdown.jsx     # Dropdown filters
│   │   ├── Field.jsx        # Standard styled text inputs
│   │   ├── LeafletMap.jsx   # Interactive map layer using Leaflet API
│   │   ├── Logo.jsx         # Custom SVG Logo component
│   │   ├── Navbar.jsx       # Application header, nav menu, and dark mode toggle
│   │   ├── SetLocationModal.jsx # Location coordinate setup interface
│   │   ├── StarRating.jsx   # Dynamic rating stars layout
│   │   └── TextArea.jsx     # Text input blocks for addresses/notes
│   ├── constants/           # Global constants
│   │   └── colors.js        # Dynamic color theme palettes
│   ├── data/                # Mock databases
│   │   ├── categories.js    # Available service types
│   │   ├── cities.js        # Default city center locations (Karur)
│   │   ├── faqs.js          # Frequently Asked Questions
│   │   ├── testimonials.js  # App reviews
│   │   └── workers.js       # Mock service professionals list with GPS coordinates
│   ├── hooks/               # Custom React hooks
│   │   ├── useIsMobile.js   # Detects mobile viewports
│   │   └── useIsTablet.js   # Detects tablet viewports
│   └── utils/               # Utility functions
│       └── haversine.js     # Calculates distance between latitude/longitude pairs
```

---

## 🚀 Getting Started

Follow these steps to run ServiceConnect locally:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Install Dependencies
Clone the repository, navigate to the directory, and install:
```bash
npm install
```

### 3. Run Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to the address shown in the terminal (typically `http://localhost:5173`).

### 4. Build for Production
To build a highly optimized bundle for production:
```bash
npm run build
```
To run the production build locally for verification:
```bash
npm run preview
```

### 5. Linting
Verify code quality using Oxlint:
```bash
npm run lint
```

---

## 🧭 Key Technical Logic: Distance Calculations

Proximity mapping relies on the **Haversine Formula** (located in `src/utils/haversine.js`), which calculates the shortest distance over the earth's surface between two sets of GPS coordinates:

$$\text{distance} = 2 R \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta \text{lat}}{2}\right) + \cos(\text{lat}_1) \cos(\text{lat}_2) \sin^2\left(\frac{\Delta \text{lon}}{2}\right)}\right)$$

Where $R$ is the Earth's radius ($6371 \text{ km}$).

This logic powers both the worker filters and list order, ensuring users always see the closest service professionals first.
