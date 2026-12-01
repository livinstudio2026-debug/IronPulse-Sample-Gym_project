# Iron Pulse Fitness - Premium Gym Landing Page

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **UI**: React 18+
- **Styling**: Tailwind CSS 3.4+
- **Animation**: GSAP 3.12+
- **Language**: TypeScript 5+

## Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles + Tailwind
├── components/            # Reusable UI components
│   ├── Navbar.tsx          # Premium transparent navbar
│   ├── Button.tsx          # Reusable button component
│   ├── SectionWrapper.tsx  # Section container with animations
│   └── Footer.tsx          # Site footer
├── sections/              # Page sections (Hero, About, etc.)
├── lib/                   # Utilities and helpers
└── styles/                # Additional styles
```

## Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Black | `#050505` | Primary background |
| Charcoal | `#111111` | Cards, elevated surfaces |
| Graphite | `#1A1A1A` | Secondary surfaces |
| White | `#FFFFFF` | Primary text |
| Gray | `#B0B0B0` | Secondary text |
| Metallic Red | `#C1121F` | Accent/CTA |
| Deep Crimson | `#8B0000` | Hover states |

## Design Principles
- Dark luxury theme with premium spacing
- Large bold headings with modern sans-serif
- Smooth GSAP animations throughout
- Fully responsive (mobile-first)
- Accessible with keyboard navigation