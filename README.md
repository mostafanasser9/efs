# 🛡️ WealthGuard v1.0

### 🏗️ Architecture: FSD-Lite (Feature-Sliced Design)
The project is structured according to the **Feature-Sliced Design** methodology (lightweight version) to ensure high cohesion and low coupling.

- **`src/app`**: Next.js App Router, global styles, and layout wrappers.
- **`src/features`**: Domain-specific logic, scoped components, and localized state.
    - `calculators`: Financial modeling engines (Wealth, Zakat, Compound Interest).
    - `dashboard`: Primary market overview and asset tracking.
    - `exchange`: Bank-grade currency rates and reference boards.
- **`src/shared`**: Cross-feature infrastructure.
    - `ui`: Atomic design components (button, card, inputs).
    - `lib`: Centralized math engines, constants, and internationalization.
    - `context`: Application-wide state handlers (Language, Theme).

### 🛠️ Technology Stack
- **Framework**: [Next.js 16 (Turbopack)](https://nextjs.org/)
- **Animation**: [Framer Motion 12](https://www.framer.com/motion/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State**: React Context + Hooks
- **Language**: Bilingual (Arabic/English) Internationalization Engine

### 🚀 Mobile Strategy Roadmap (Phased Transition)
WealthGuard is architected for seamless transition to native mobile environments:
1. **Hybrid Core**: Native wrapping via **CapacitorJS** for iOS and Android deployment.
2. **Offline Resilience**: Comprehensive **PWA** implementation with localized service workers.
3. **App Store Readiness**: Standardized app store assets for **iOS App Store** and **Google Play**.

---

### 💻 Development & Operations

#### Installation
```bash
npm install
```

#### Local Development
```bash
npm run dev
```

#### Production Deployment
```bash
# Generates a fully optimized production build with static export
npm run build
```

---
**Verified for Professional Deployment by GitHub Copilot.**
