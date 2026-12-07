import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const baseHtmlPath = join(distDir, 'index.html');
const baseHtml = readFileSync(baseHtmlPath, 'utf-8');

const projectRoutes = [
  {
    slug: 'lexium-agro',
    title: 'Lexium Agro — Autonomous Greenhouse Mobile Manipulator | Adilkhan Kaldybekov',
    description:
      'KBTU diploma robotics research combining a 6-axis Schneider Electric Lexium Cobot, 8-wheel omnidirectional base, four-finger adaptive gripper, NVIDIA Isaac Sim/Lab, and fail-closed offline safety contracts.',
  },
  {
    slug: 'ugv-rover',
    title: 'UGV + Manipulator Autonomous Rover | Adilkhan Kaldybekov',
    description:
      'Autonomous ground rover integrating ROS 2 Humble, Nav2 navigation, NVIDIA Isaac Sim OmniGraph digital twin bridges, sim-real odometry synchronization, and RoArm M2-S color-based pick-and-place.',
  },
  {
    slug: 'quadruped-spider',
    title: '12-DOF Quadruped Spider Robot | Adilkhan Kaldybekov',
    description:
      'Biomimetic 4-legged walking robot with 12 PWM servo joints, Raspberry Pi Pico W MicroPython trot-gait firmware, per-joint calibration, and NVIDIA Isaac Sim URDF/USD physics simulation.',
  },
  {
    slug: 'traffic-sign-detection',
    title: 'Traffic Sign Detection with YOLO11n | Adilkhan Kaldybekov',
    description:
      'Controlled computer vision experiment evaluating HSV brightness augmentation on YOLO11n across 4 road-sign classes, achieving 0.9183 mAP@0.50 on a hash-grouped locked test split.',
  },
  {
    slug: 'bmo-voice-assistant',
    title: 'BMO Cloud Voice Assistant Prototype | Adilkhan Kaldybekov',
    description:
      'Modular bilingual RU/EN voice assistant architecture for Raspberry Pi 5 featuring local Piper TTS, deterministic state controller, SQLite cost guard, and 32 offline mock-verified tests.',
  },
  {
    slug: 'ultrasonic-servo',
    title: 'ROS 2 Ultrasonic Servo Control | Adilkhan Kaldybekov',
    description:
      'Closed-loop embedded sensing and actuation bridge connecting HC-SR04 ultrasonic ranging, Arduino Uno, and SG90 micro servo to ROS 2 Jazzy nodes over USB serial.',
  },
];

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const route of projectRoutes) {
  const canonicalUrl = `https://ravonek.github.io/projects/${route.slug}/`;
  let html = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${escapeAttr(route.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );

  const routeDir = join(distDir, 'projects', route.slug);
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(join(routeDir, 'index.html'), html, 'utf-8');
}

// GitHub Pages serves 404.html for unmatched routes; SPA router renders the NotFound view cleanly
copyFileSync(baseHtmlPath, join(distDir, '404.html'));
// Disable Jekyll processing on GitHub Pages
writeFileSync(join(distDir, '.nojekyll'), '', 'utf-8');

console.log(`Generated ${projectRoutes.length} static project entrypoints, 404.html, and .nojekyll`);
