# ANTIIGRAVITY Hackathon Website

<div align="center">

![ANTIIGRAVITY Logo](public/logo.png)

**Break Limits. Create Impact.**

A futuristic hackathon website featuring immersive 3D graphics, dynamic animations, and comprehensive accessibility features.

[Live Demo](https://code-gamerr.github.io/hackathon-site/) • [Report Bug](https://github.com/code-gamerr/hackathon-site/issues) • [Request Feature](https://github.com/code-gamerr/hackathon-site/issues)

</div>

---

## 🚀 About ANTIIGRAVITY

ANTIIGRAVITY is a next-generation hackathon bringing together innovators, builders, and creators to solve real-world challenges across four exciting tracks:

- 🏥 **Healthcare** - Build solutions that save lives
- 📚 **EdTech** - Reinvent how we learn
- 🔐 **Cybersecurity** - Protect the digital world
- 💡 **Open Innovation** - Innovate freely without boundaries

**Dates:** June 12–14, 2026

---

## ✨ Features

- **🎨 Immersive 3D Graphics** - Neural network visualization powered by three.js and React Three Fiber
- **🎭 Dynamic Animations** - Smooth, engaging interactions using Framer Motion
- **♿ Accessibility First** - Full ARIA support, semantic HTML, and reduced-motion preferences
- **📱 Fully Responsive** - Optimized for all devices from mobile to 4K displays
- **⚡ Blazing Fast** - Built with Vite for lightning-fast development and production builds
- **🎯 WebGL Fallback** - Graceful degradation when WebGL is unavailable
- **🧪 Thoroughly Tested** - Comprehensive test suite with Vitest and Testing Library

---

## 🛠️ Tech Stack

### Core
- **React 19** - Latest React with concurrent features
- **Vite 8** - Next-generation frontend tooling
- **Three.js** - 3D graphics library for WebGL

### Animation & 3D
- **@react-three/fiber** - React renderer for three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Framer Motion** - Production-ready animation library

### Testing
- **Vitest** - Unit testing framework
- **Testing Library** - Testing utilities for React
- **jsdom** - DOM implementation for testing

### Code Quality
- **ESLint** - Code linting and formatting
- **GitHub Actions** - CI/CD pipeline

---

## 📦 Installation

### Prerequisites
- Node.js 18+ (20+ recommended)
- npm 9+ or pnpm 8+

### Clone & Install

```bash
# Clone the repository
git clone https://github.com/code-gamerr/hackathon-site.git

# Navigate to directory
cd hackathon-site

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

---

## 🧪 Testing

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

All components have comprehensive test coverage including:
- Component rendering
- User interactions
- Accessibility attributes
- WebGL fallback scenarios
- Responsive behavior

---

## 🏗️ Building for Production

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

The optimized build will be in the `dist/` directory, ready for deployment.

---

## 🚢 Deployment

This site is configured for GitHub Pages deployment with GitHub Actions.

### GitHub Pages Setup

1. Go to repository Settings → Pages
2. Set Source to **GitHub Actions**
3. Push to `main` branch - deployment happens automatically

The site will be available at: `https://code-gamerr.github.io/hackathon-site/`

### Manual Deployment

```bash
# Build the project
npm run build

# Deploy dist/ to your hosting provider
```

---

## ♿ Accessibility Features

We're committed to making ANTIIGRAVITY accessible to everyone:

- ✅ **Semantic HTML** - Proper landmarks and heading hierarchy
- ✅ **ARIA Labels** - Descriptive labels for screen readers
- ✅ **Keyboard Navigation** - Full keyboard support
- ✅ **Reduced Motion** - Respects `prefers-reduced-motion` for animations and 3D effects
- ✅ **Alt Text** - Descriptive text for all images
- ✅ **Color Contrast** - WCAG AA compliant color ratios
- ✅ **Focus Indicators** - Visible focus states for interactive elements

---

## 🏗️ Project Structure

```
hackathon-site/
├── src/
│   ├── components/        # React components
│   │   ├── __tests__/     # Component tests
│   │   ├── Hero.jsx       # Hero section with CTA
│   │   ├── About.jsx      # About section
│   │   ├── Tracks.jsx     # Hackathon tracks
│   │   ├── Scene3D.jsx    # 3D background scene
│   │   └── ...
│   ├── data/              # Static data (tracks, timeline)
│   ├── hooks/             # Custom React hooks
│   ├── test/              # Test setup and mocks
│   ├── App.jsx            # Main app component
│   └── main.jsx           # Entry point
├── public/                # Static assets
├── .github/
│   └── workflows/         # CI/CD pipelines
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies
└── README.md              # You are here
```

---

## 🔒 Security

This project is regularly scanned for vulnerabilities:

- 🔍 **npm audit** - Dependency vulnerability scanning
- 🔐 **Gitleaks** - Secret detection
- 🛡️ **CodeQL** - Code security analysis

All production dependencies are kept up-to-date with zero known high/critical vulnerabilities.

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:
- All tests pass (`npm test`)
- Code follows ESLint rules (`npm run lint`)
- No new vulnerabilities (`npm audit`)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👥 Team

Built with ❤️ by the ANTIIGRAVITY team

- **Lead Developer**: Arnav Singh ([@code-gamerr](https://github.com/code-gamerr))

---

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [Three.js](https://threejs.org/) - 3D graphics
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Lucide Icons](https://lucide.dev/) - Icon library
- Font families: Anton, Rajdhani, Inter, Bebas Neue (Google Fonts)

---

<div align="center">

**[⬆ Back to Top](#antiigravity-hackathon-website)**

Made with 🔥 and ⚡

</div>
