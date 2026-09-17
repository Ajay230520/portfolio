# Ajay Muniya — Spatio-Temporal Hydro-AI & XAI Portfolio

Interactive, minimal, and visually appealing research portfolio with real-time procedural sound design (inspired by [khaledoghli.com](https://www.khaledoghli.com)) showcasing Ajay Muniya's M.Tech research on **Spatio-Temporal Groundwater Level Forecasting using Wavelet-Enhanced Gradient Boosting and Explainable AI (XAI)** at L.D. College of Engineering (Gujarat Technological University).

## ✨ Key Features

- 🔊 **Procedural Web Audio Engine**:
  - Zero external MP3/audio files to fail or lag; 100% synthesized in real-time via the browser's **Web Audio API**.
  - Floating radar audio controller with rotating conic gradient and dynamic SVG equalizer bars.
  - Generative ambient hydro-subsurface resonant drone.
  - Tactile UI click chirps, hover micro-pips, and frequency-scrubbing oscillator feedback.
  - **Theme-reactive sound design**: Dynamic frequency shifts across 3 selectable themes (**Hydro Cyan**, **Cyber Emerald**, and **Solar Amber**).
- 🌊 **Interactive Causal Wavelet Decomposition (DWT) Simulator**:
  - Live canvas rendering multiscale groundwater decomposition: Low-frequency climate trend ($A_2$), seasonal monsoon cycle ($D_2$), and high-frequency agricultural pumping ($D_1$).
  - Expanding-window causal filter avoiding future lookahead leakage.
  - Forecast horizon slider ($t+1$, $t+3$, $t+6$ months) with resonant audio scrubbing.
- 🧪 **Interactive SHAP Feature Attribution Sandbox**:
  - Real-time model simulator allowing visitors to tweak Monsoon Rainfall, DEM Elevation, Drainage Distance, Pumping Rate, and Lithology.
  - Live animated waterfall SHAP bar chart showing how each parameter impacts predicted water table depth ($m\text{ bgl}$).
- 📊 **Academic Research Dossier & Infographic Viewer**:
  - Embedded high-resolution architectural framework infographic with zoom and pan controls.
  - Complete proposal chapters (Supervised by Prof. Tushar Champaneria and Akash Singh, Senior Geologist).
  - Mathematical formulations card for DWT filters, XGBoost loss objective $\mathcal{L}^{(t)}$, Shapley formula $\phi_i(x)$, and hydrologic metrics ($RMSE$, $NSE$).
- ⚡ **Engineering Ecosystem**:
  - Open-source packages showcase: *GeoWave-XAI Toolkit*, *AquaStream Ingestion Engine*, *Sentinel-DEM GeoExtractor*, and *HydroBench Gujarat*.
- 🚀 **100% Ready for Vercel Deployment**:
  - Configured with `vercel.json` for single-page routing, immutable asset caching, and zero-config deployment.

---

## 🛠️ Local Development

Ensure you have [Node.js](https://nodejs.org/) installed:

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. Build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🚀 Deploying to Vercel

### Option 1: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: Via Git & Vercel Dashboard
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your repository.
4. Framework Preset: **Vite** (detected automatically).
5. Click **Deploy**.

---

## 📜 Academic Attribution
- **Author**: Ajay Muniya (Enrollment: 261190501375)
- **Institution**: Department of Computer Science & Engineering, L.D. College of Engineering, Ahmedabad, Gujarat, India
- **University**: Gujarat Technological University (GTU), Academic Year 2026–2027
- **Internal Guide**: Prof. Tushar Champaneria (Assistant Professor, Dept. of CSE)
- **Industry / Domain Expert**: Akash Singh (M.Sc. Geology, Senior Geologist)
