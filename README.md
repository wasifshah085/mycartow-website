# My Car Tow - Premium Towing Website

A high-conversion, mobile-first website redesign for My Car Tow - Dubai's 24/7 towing and roadside assistance service.

## Quick Start

```bash
npm install
npm run dev     # Development server
npm run build   # Production build
npm run preview # Preview production build
```

---

## Project Structure

```
src/
├── components/
│   ├── Header.jsx       # Sticky nav with emergency CTAs
│   ├── Hero.jsx         # Emergency-focused hero section
│   ├── Services.jsx     # 6 services with icons
│   ├── HowItWorks.jsx   # 4-step process
│   ├── WhyUs.jsx        # Trust & USP section
│   ├── Areas.jsx        # Dubai service coverage
│   ├── Reviews.jsx      # Customer testimonials
│   ├── FAQ.jsx          # Accordion FAQ (SEO)
│   ├── Contact.jsx      # Contact methods
│   ├── Footer.jsx       # Footer with links
│   └── FloatingCTA.jsx  # Fixed call/WhatsApp buttons
├── styles/
│   └── index.css        # Global styles & CSS variables
├── App.jsx              # Main app component
└── main.jsx             # Entry point
```

---

## Design Decisions

### Emergency-First UX
- **Sticky header** with always-visible call/WhatsApp buttons
- **Floating CTA** that follows users as they scroll
- **Mobile bottom bar** for thumb-friendly emergency contact
- **High contrast orange CTAs** on dark background for visibility at night

### Mobile-First Approach
- All sections designed for mobile first
- Touch-friendly button sizes (min 44px tap targets)
- Bottom fixed CTA bar on mobile for easy access
- Responsive breakpoints: 480px, 768px, 1024px

### Visual Hierarchy
1. Emergency badge + headline
2. Call/WhatsApp CTAs (most prominent)
3. Quick stats (response time, coverage)
4. Services overview
5. Trust elements (reviews, why us)
6. FAQ (for SEO + user clarity)

### Dark Theme Rationale
- Night-friendly for roadside emergencies
- Reduces eye strain
- Orange CTAs pop against dark background
- Premium, modern aesthetic

---

## SEO Implementation

### Meta Tags (index.html)
- Title: "My Car Tow | 24/7 Emergency Towing & Roadside Assistance Dubai"
- Description with keywords and phone number
- Open Graph + Twitter cards
- Geo tags for Dubai location

### Structured Data (JSON-LD)
1. **LocalBusiness** - Company info, hours, location
2. **Service** - All 6 services listed
3. **FAQPage** - 5 FAQ questions for rich snippets

### H-Tag Structure
- H1: "Stuck on the Road? We're on Our Way." (Hero)
- H2: Section titles (Services, How It Works, etc.)
- H3: Individual service/feature names
- H4: Footer section titles

### Target Keywords
- towing dubai
- car tow dubai
- roadside assistance dubai
- 24/7 towing uae
- emergency towing dubai
- car recovery dubai
- flat tyre dubai
- battery replacement dubai
- luxury car towing
- motorcycle towing dubai

---

## Contact Information

All contact details extracted from mycartow.co:

- **Phone:** +971 50 680 8091
- **WhatsApp:** +971 50 680 8091
- **Email:** towingcar44@gmail.com
- **Hours:** 24/7, 365 days
- **Location:** Dubai, UAE

---

## Services Offered

1. **Car Towing** - Flatbed towing for all vehicles
2. **Tyre Replacement** - On-site tyre change
3. **Motorcycle Towing** - Specialized bike transport
4. **Luxury Car Towing** - Premium vehicle handling
5. **Roadside Assistance** - Lockout, jump start, minor repairs
6. **Battery Replacement** - Mobile battery installation

---

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **CSS Variables** - Theming

---

## Performance

- HTML: 8.5KB (2.3KB gzipped)
- CSS: 29.6KB (5.5KB gzipped)
- JS: 347KB (109KB gzipped)

---

## Deployment

The `dist/` folder is ready for deployment to any static hosting:
Netlify, Vercel, Cloudflare Pages, AWS S3, GitHub Pages

---

## License

Private - My Car Tow Dubai
