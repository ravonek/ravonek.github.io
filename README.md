# Adilkhan Kaldybekov (`ravonek`) — Robotics & AI Engineering Portfolio

Production static portfolio website for **Adilkhan Kaldybekov**, Robotics & Mechatronics undergraduate at **Kazakh-British Technical University (KBTU)** and AI Implementation Specialist at **AVC Group**.

**Target Production URL:** `https://ravonek.github.io/`

---

## Featured Engineering Projects

1. **Lexium Agro — Greenhouse Mobile Manipulator** ([`ravonek/Lexium_cobot`](https://github.com/ravonek/Lexium_cobot))
   6-axis Schneider Electric Lexium Cobot, 8-wheel omnidirectional base, 4-finger adaptive gripper, NVIDIA Isaac Sim/Lab workflows, and fail-closed offline safety contracts (30/30 offline tests passing).
2. **UGV + Manipulator Autonomous Rover** ([`ravonek/ugvrover-project`](https://github.com/ravonek/ugvrover-project))
   ROS 2 Humble, Nav2 navigation, NVIDIA Isaac Sim OmniGraph digital-twin bridges, sim-real odometry synchronization, and RoArm M2-S pick-and-place.
3. **12-DOF Quadruped Spider Robot** ([`ravonek/RobotSpiderFinalProject`](https://github.com/ravonek/RobotSpiderFinalProject))
   4-legged 12-DOF biomimetic quadruped running MicroPython 50 Hz PWM firmware on Raspberry Pi Pico W, validated with URDF/USD physics in NVIDIA Isaac Sim.
4. **Traffic Sign Detection with YOLO11n** ([`ravonek/Traffic-Sign-Detection`](https://github.com/ravonek/Traffic-Sign-Detection))
   Controlled single-variable HSV brightness study (`hsv_v: 0.00` vs `0.35`) with hash-grouped split hygiene, locked test evaluation (`0.9183 mAP@0.50`), and manual failure analysis.
5. **BMO Cloud Voice Assistant Prototype** ([`ravonek/BMO_voiceAssistant`](https://github.com/ravonek/BMO_voiceAssistant))
   Modular Python 3.11 bilingual RU/EN voice assistant targeting Raspberry Pi 5 with local Piper TTS, atomic SQLite cost ledger, and 32 offline mock tests (Pi hardware acceptance pending).
6. **ROS 2 Ultrasonic Servo Control** ([`ravonek/supersonic-servo`](https://github.com/ravonek/supersonic-servo))
   Closed-loop HC-SR04 ultrasonic sensor, Arduino Uno USB-serial bridge, and SG90 micro servo controlled by two decoupled ROS 2 Jazzy nodes.

---

## Technology Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 with persistent Dark (default) and Light themes
- **Routing & Static SEO:** `react-router-dom` + post-build static route entrypoints (`/projects/<slug>/index.html`, `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`)
- **Icons:** `lucide-react`
- **Hosting:** Static GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

---

## Local Development

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Type-check only
npm run typecheck

# Production build (TypeScript check + Vite bundle + static GitHub Pages routes)
npm run build

# Preview production bundle locally
npm run preview
```

---

## Project Structure

```text
ravonek.github.io/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD workflow
├── public/
│   ├── favicon.svg                # Geometric AK robotics emblem
│   ├── og-image.png               # Open Graph preview image
│   ├── robots.txt                 # Search engine directives
│   └── sitemap.xml                # Canonical URLs for home & case studies
├── scripts/
│   └── postbuild-pages.mjs        # Generates static /projects/<slug>/index.html, 404.html, .nojekyll
├── src/
│   ├── components/                # Navbar, Hero, Sections, ArchitectureDiagram, LazyVideoCard, Lightbox
│   ├── context/                   # ThemeContext (dark default) & LightboxContext
│   ├── data/                      # Verified local portfolio data (profile.ts, projects.ts)
│   ├── hooks/                     # Reduced-motion-safe scroll reveal hook
│   ├── pages/                     # HomePage, ProjectDetailPage (10 sections), NotFoundPage
│   └── types/                     # Strict TypeScript domain interfaces
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Deployment to GitHub Pages (`ravonek.github.io`)

1. Create a **public** repository named `ravonek.github.io` under `https://github.com/ravonek`.
2. Push this repository to `main`:
   ```bash
   git remote add origin https://github.com/ravonek/ravonek.github.io.git
   git push -u origin main
   ```
3. In GitHub repository settings, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` builds `dist/` and deploys directly to `https://ravonek.github.io/`.

---

## Content Integrity Policy

- All project descriptions, architectures, media assets, and metrics are sourced directly from public repositories under `github.com/ravonek`.
- Simulation results, offline test suites, and physical hardware status are explicitly separated.
- Third-party character assets restricted under `BMO_voiceAssistant/THIRD_PARTY.md` are excluded from this public site.
