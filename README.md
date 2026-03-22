# 🇱🇰 LANKA MULTISHOP

A premium, localized e-commerce platform built for the Sri Lankan market. This project follows **Atomic Design Architecture** and provides a high-end commercial experience with WhatsApp-based ordering.

## 🚀 Key Features

- **🛍 Multi-Shop Design**: Clean, modern aesthetics suitable for diverse product ranges.
- **📱 Ultra-Responsive**: Fully optimized for iPhone 14 Pro Max and all modern mobile devices.
- **🌙 Persistent Dark Mode**: Smooth theme transitions with user preference memory.
- **💬 WhatsApp Ordering**: One-tap order routing for quick business interactions.
- **🖼 Premium Visuals**: Adaptive background illustrations and lazy-loaded products.

## 🛠 Tech Stack

- **Core**: React 18 + TypeScript
- **Styling**: Vanilla CSS (CSS Modules)
- **Tooling**: Vite (Fast HMR)
- **Architecture**: Atomic Design (Atoms, Molecules, Organisms, Templates, Pages)

## 🏗 Project Architecture (Atomic Design)

- **Atoms**: Basic building blocks (Buttons, Inputs, PriceTags).
- **Molecules**: Groups of atoms (ProductCard, ContactItem, PageHeader).
- **Organisms**: Complex sections (Navbar, HeroSection, ProductGrid, Footer).
- **Templates**: Layout structure (ShopTemplate).
- **Pages**: Content assembly (HomePage, ShopPage, ContactPage).

## ⚙️ Development Workflow

1.  **Component Creation**: Build pure Atoms and Molecules first in `/src/components`.
2.  **Organism Assembly**: Combine components into functional sections in `/src/organisms`.
3.  **Data Management**: Manage the product catalog in `src/data/products.json`.
4.  **Localization**: Update business details in `src/components/organisms/ContactSection`.
5.  **Build**: Run `npm run build` for a production-ready optimized bundle.

## 💻 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

---
*Built for excellence by Lanka Multishop Team.*
