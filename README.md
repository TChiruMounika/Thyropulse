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
