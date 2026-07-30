# EstateHaus — Luxury Real Estate Website (React)

A full, premium-styled real estate website built with **React 18 + Vite + Tailwind CSS + Framer Motion + Lucide Icons + React Router**.

## Features

- Full-bleed hero with luxury home background image and a floating glassmorphism **property search bar** (location, type, budget)
- Sticky, scroll-aware navbar with mobile menu
- Featured Listings grid with property cards (image, price, beds/baths/area, tag badge)
- Full **Properties** page with live search + tag filters (Featured / New / Exclusive)
- Dynamic **Property Detail** page (`/properties/:id`) with gallery hero, amenities list, and a "Request Viewing" form
- Agents directory (preview on home + full roster page)
- Animated stats band, "Why Choose Us" section, client testimonials
- Contact page with embedded map, info cards, and a contact form
- Fully responsive, scroll-triggered animations, visible keyboard focus, `prefers-reduced-motion` support
- Premium color palette (charcoal / warm stone / brass) with Cormorant Garamond + Manrope typography

## Getting Started

1. **Install Node.js** (v18+): https://nodejs.org
2. **Unzip this project** and open a terminal inside the folder:
   ```bash
   cd realestate-website
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Run the dev server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown (usually `http://localhost:5173`).
5. **Build for production:**
   ```bash
   npm run build
   ```
   The optimized site lands in `dist/` — upload that folder to Netlify, Vercel, GitHub Pages, or any static host.

## Project Structure

```
realestate-website/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data.js               # property + agent listings (edit here)
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── PropertyCard.jsx
    │   ├── FeaturedListings.jsx
    │   ├── Stats.jsx
    │   ├── WhyUs.jsx
    │   ├── AgentsPreview.jsx
    │   ├── Testimonials.jsx
    │   └── CtaBand.jsx
    └── pages/
        ├── Home.jsx
        ├── Properties.jsx
        ├── PropertyDetail.jsx
        ├── Agents.jsx
        ├── About.jsx
        └── Contact.jsx
```

## Customizing

- **Property listings:** edit the `properties` array in `src/data.js` — add/remove/change any listing and it updates everywhere (home, properties page, and its detail page) automatically.
- **Agents:** edit the `agents` array in `src/data.js` (home preview) and the `extended` array in `src/pages/Agents.jsx` (full roster).
- **Colors / fonts:** edit `tailwind.config.js` (the `charcoal`, `stone`, `brass` palette and `display`/`body` fonts).
- **Images:** all images currently reference free Unsplash URLs — swap the `src`/`img` values for the client's real property photography.
- **Forms:** the search bar, viewing-request form, and contact form currently just prevent default on submit — connect them to your backend, CRM, or a service like Formspree/EmailJS.

## Freelance / Client Delivery Notes

- This is a real, buildable React project — ready to hand off or deploy directly.
- Deploy on Netlify/Vercel in minutes: connect the repo or drag-drop the `dist/` build folder.
- Replace the stock photography with the client's actual listing photos before final delivery.
