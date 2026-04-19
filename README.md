# UzOFin - Intelligent Financial Suite

UzOFin is a high-fidelity, high-performance fintech landing page built with React. It features a sophisticated, design-aligned UI designed to deliver a premium user experience for modern financial operations.

## 🚀 Experience the Future of Payments
UzOFin offers a unified dashboard for AI-driven banking, secure payments, and frictionless merchant onboarding.

## 🛠 Tech Stack
- **Framework**: [React](https://reactjs.org/)
- **Styling**: Vanilla CSS (Custom Token System)
- **Animations**: GSAP & CSS Keyframes
- **Icons**: Lucide React & Hardcoded SVGs
- **Build Tool**: Vite

## ✨ Key Features
- **High-Fidelity Design**: Pixel-perfect implementation matching professional Figma architectures.
- **Side-by-Side Suite Layout**: Interactive staggered cards for AI Banking, Payments, and Payouts.
- **Industry Standard Rail**: Infinite horizontal scrolling rail with glassmorphism and atmospheric lighting.
- **Optimized API Banner**: Dedicated developer-focused section with localized visual assets.
- **Final CTA with Neon Graphics**: High-impact closing section using specialized neon-curve assets and typography.
- **Fully Responsive**: Manually optimized for Desktop, Tablet, and Mobile devices.

## 📦 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **Package Manager**: npm (v9+) or yarn (v1.22+)

### Step-by-Step Setup
1. **Clone the Repository**
   ```bash
   git clone https://github.com/VinaySehwag14/uzofin.git
   cd uzofin
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Development Environment**
   Run the local development server with Hot Module Replacement (HMR):
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Production Build**
   Generate an optimized production bundle:
   ```bash
   npm run build
   ```

## 🧠 Assumptions & Known Issues

### Design Assumptions
- **Asset Paths**: The implementation assumes all visual assets (PNG/SVG) are served from the `/public/assets/` and `/public/assets/images/` directories.
- **Browser Support**: The application relies on modern CSS features such as `backdrop-filter`, `mask-image`, and CSS variables. It is optimized for the latest versions of Chrome, Safari, and Firefox.
- **Viewport**: The layout is designed using a shell-based system (1680px max-width) to ensure content remains balanced on ultra-wide displays.

### Known Issues
- **Animation Syncing**: The `industry-rail` animation is CSS-driven for performance. On extremely low-end devices, the `animation-play-state: paused` (on hover) may cause a minor visual snap during frame re-calculation.
- **Dynamic Centering**: The vertical positioning of the CTA in the API section is achieved via calculated padding. Changing the aspect ratio of the `api-waves.png` asset without updating the padding values in `styles.css` may result in the button being slightly off-center.

## 📄 License
This project is for demonstration purposes. All rights reserved.

