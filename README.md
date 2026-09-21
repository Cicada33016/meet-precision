# Meet Precision Engineering Works (I) Pvt. Ltd.

Official web platform for Meet Precision Engineering Works (I) Pvt. Ltd., an industrial manufacturing leader specializing in high-precision CNC turning, VMC milling, and precision-engineered metal components.

---

## Technical Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: Vanilla CSS Modules with custom Design Tokens & [Tailwind CSS](https://tailwindcss.com/)
- **Animation & Motion**: [GSAP](https://gsap.com/) & ScrollTrigger
- **Typography**: Inter (Google Fonts via `next/font`)
- **Video & Media**: High-definition video integration with Git LFS tracking

---

## Project Structure

```
meet-precision/
├── public/
│   ├── images/          # Optimized WebP imagery and MP Logo SVG
│   └── videos/          # High-definition process videos (Git LFS)
├── src/
│   ├── app/             # Next.js App Router (pages, layout, metadata, legal routes)
│   ├── components/      # Modular UI sections (Hero, About, Capabilities, Process, Products, CTA, Footer)
│   └── lib/             # Content data, utilities, and navigation controllers
├── next.config.mjs      # Production security headers and compiler configuration
└── .env.example         # Canonical environment template
```

---

## Getting Started

### Prerequisites

- Node.js 18.18+ or 20+
- Git & Git LFS (`git lfs install`)

### Installation

```bash
# Clone the repository
git clone https://github.com/Cicada33016/meet-precision.git
cd meet-precision

# Install dependencies
npm install

# Initialize Git LFS and pull media objects
git lfs pull
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Linting

```bash
# Run lint check
npm run lint

# Compile optimized production build
npm run build

# Start production server
npm run start
```

---

## Environment Configuration

Copy `.env.example` to `.env.local` for local overrides:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_SITE_URL`: Production canonical domain (`https://meetprecision.com`).

---

## Security & Compliance

- **No Secrets in Code**: Environment configuration is strictly managed through deployment variables.
- **Enterprise Security Headers**: Strict-Transport-Security (HSTS), Content-Security-Policy (CSP), X-Frame-Options (DENY), Cross-Origin policies, and comprehensive Permissions-Policy.
- **Legal Compliance**: Full privacy policy and terms of service compliant with DPDP Act 2023 and CPA 2019.

---

## License

Proprietary — All rights reserved. &copy; Meet Precision Engineering Works (I) Pvt. Ltd.

