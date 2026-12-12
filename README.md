# ThyroPulse

A full-stack MERN application (**React, Node.js, Express, MongoDB**) for thyroid throat-strain screening, instant relief recommendations, and monthly menstrual cycle tracking.

## Features
- **Voice Strain Detector:** 5-second Web Audio API recorder with a live waveform canvas that extracts average pitch, pitch variance (jitter proxy), and high-frequency noise ratio to compute a vocal strain score.
- **Webcam Neck Check:** Guided front-neck camera capture with contour symmetry screening and a red-flag swelling/tenderness toggle.
- **Composite Severity & Instant Relief Engine:** Combines voice (60%) and camera (40%) scores to classify strain as **Mild, Moderate, or Severe**, and immediately serves matching **Mudras**, **home remedies**, or an **ENT/Endocrinologist alert** from MongoDB.
- **Monthly Cycle Tracker:** Logs period dates, flow intensity, and thyroid-linked symptoms, auto-calculates average cycle length, predicts the next cycle, and flags irregularities (<21 or >35 days).
- **Screening History & Auth:** JWT-authenticated personal dashboard with a timeline of past reports.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Axios, Lucide Icons, Web Audio API
- **Backend:** Node.js, Express, JWT, bcryptjs
- **Database:** MongoDB, Mongoose

## Setup & Run Locally

### 1. Backend
```bash
cd server
npm install
node seedRemedies.js
npm run dev
```

## Landing hero
The logged-out landing hero (`client/src/components/hero/HeroParticles.jsx`) pairs a `#140B33` deep plum-night backdrop with a zero-dependency 2D canvas particle morph engine (`ParticleMorphCanvas.jsx`). On a seamless 14-second `requestAnimationFrame` loop, up to 9,000 depth-sorted particles (3,500 on mobile/low-core devices) drift with periodic trigonometric orbits and morph between five offscreen-sampled shapes (`THYROID`, `VOICE`, `CYCLE`, `LEAF`, `PULSE`) using `Float32Array` buffers, additive blending, and a downscaled bloom pass. It automatically pauses when hidden or off-screen, auto-degrades particle count if frame times exceed 24 ms, and renders a static `THYROID` frame when `prefers-reduced-motion: reduce` is enabled.

### Adding a new shape
1. Add a new drawer function to `SHAPE_DRAWERS` and keyframe entries (`[startSec, endSec, fromKey, toKey]`) to `HERO_KEYFRAMES` in `client/src/components/hero/shapes.js`.
2. Register the shape key in `SHAPE_KEYS` in `client/src/components/hero/ParticleMorphCanvas.jsx`.

