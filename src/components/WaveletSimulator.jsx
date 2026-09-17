import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../audio/soundEngine';
import { Activity, Sliders, Play, Volume2, ShieldAlert } from 'lucide-react';

export const WaveletSimulator = () => {
  const canvasRef = useRef(null);
  const [horizon, setHorizon] = useState(3); // 1, 3, 6 months
  const [showA2, setShowA2] = useState(true);
  const [showD2, setShowD2] = useState(true);
  const [showD1, setShowD1] = useState(true);
  const [waveletFamily, setWaveletFamily] = useState('db4'); // Daubechies 4
  const [isAnimating, setIsAnimating] = useState(true);

  // Time-series generation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let timeOffset = 0;

    const points = 160;
    const draw = () => {
      if (isAnimating) {
        timeOffset += 0.02;
      }

      const w = (canvas.width = canvas.offsetWidth);
      const h = (canvas.height = canvas.offsetHeight);

      ctx.clearRect(0, 0, w, h);

      // Grid background lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let y = 30; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Generate synthetic signals
      const rawSignal = [];
      const a2Signal = [];
      const d2Signal = [];
      const d1Signal = [];
      const combined = [];

      for (let i = 0; i < points; i++) {
        const t = (i * 0.1) + timeOffset;

        // A2: Low-frequency long-term aquifer recharge/depletion trend
        const a2 = Math.sin(t * 0.15) * 28 + Math.cos(t * 0.08) * 15;

        // D2: Seasonal monsoon cycle (annual 12-month periodicity)
        const d2 = Math.sin(t * 0.8) * 22;

        // D1: High-frequency unmetered agricultural pumping and sensor noise
        const d1 = (Math.sin(t * 3.5) * 9 + Math.cos(t * 6.2) * 5) * (0.8 + Math.sin(t * 0.3) * 0.4);

        const raw = a2 + d2 + d1;

        rawSignal.push(raw);
        a2Signal.push(a2);
        d2Signal.push(d2);
        d1Signal.push(d1);

        let sum = 0;
        if (showA2) sum += a2;
        if (showD2) sum += d2;
        if (showD1) sum += d1;
        combined.push(sum);
      }

      const centerY = h * 0.52;
      const stepX = w / (points - 1);

      // 1. Draw Raw Ground Truth (Ghosted)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      for (let i = 0; i < points; i++) {
        const x = i * stepX;
        const y = centerY + rawSignal[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // 2. Draw A2 Trend if enabled
      if (showA2) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.45)';
        ctx.lineWidth = 2;
        for (let i = 0; i < points; i++) {
          const x = i * stepX;
          const y = centerY + a2Signal[i];
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3. Draw Causal Wavelet Reconstructed Target
      ctx.beginPath();
      ctx.strokeStyle = 'var(--primary-color)';
      ctx.lineWidth = 3;
      for (let i = 0; i < points; i++) {
        const x = i * stepX;
        const y = centerY + combined[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw Forecast Horizon Target Indicator at prediction head
      const predIndex = Math.min(points - 1, Math.floor(points * 0.85));
      const predX = predIndex * stepX;
      const predY = centerY + combined[predIndex];

      // Vertical line indicating forecast origin
      ctx.beginPath();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.moveTo(predX, 0);
      ctx.lineTo(predX, h);
      ctx.stroke();
      ctx.setLineDash([]);

      // Forecast point glow
      ctx.beginPath();
      ctx.arc(predX, predY, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'var(--primary-color)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(predX, predY, 14, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Forecast label
      ctx.fillStyle = '#f8fafc';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`t + ${horizon}m Horizon`, predX - 35, 20);

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animId);
  }, [horizon, showA2, showD2, showD1, isAnimating]);

  const handleHorizonChange = (val) => {
    setHorizon(val);
    sound.playWaveletTone(1, val / 6);
  };

  return (
    <section id="wavelets" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
          <Activity className="w-3.5 h-3.5" />
          <span>CAUSAL MULTI-SCALE DECOMPOSITION SIMULATOR</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Interactive Causal DWT Engine
        </h2>
        <p className="text-slate-400 text-base max-w-2xl font-light">
          Experience how Discrete Wavelet Transform (DWT) deconstructs non-stationary groundwater time series without future data leakage.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl glass-panel-glow border border-white/15">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-300 font-semibold">
              WAVELET FILTER:
            </span>
            <div className="flex rounded-lg border border-white/10 p-1 bg-dark-900">
              {['db4', 'sym4', 'coif2'].map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    sound.playClick();
                    setWaveletFamily(f);
                  }}
                  className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                    waveletFamily === f
                      ? 'bg-[var(--primary-color)] text-dark-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {f.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-band Toggles */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <button
              onClick={() => {
                sound.playWaveletTone(0, 0.3);
                setShowA2(!showA2);
              }}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                showA2
                  ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                  : 'border-white/10 bg-white/5 text-slate-500 line-through'
              }`}
            >
              A2 Trend (Climate)
            </button>
            <button
              onClick={() => {
                sound.playWaveletTone(1, 0.6);
                setShowD2(!showD2);
              }}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                showD2
                  ? 'border-teal-400/60 bg-teal-500/20 text-teal-200'
                  : 'border-white/10 bg-white/5 text-slate-500 line-through'
              }`}
            >
              D2 Seasonal (Monsoon)
            </button>
            <button
              onClick={() => {
                sound.playWaveletTone(2, 0.9);
                setShowD1(!showD1);
              }}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                showD1
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/10 bg-white/5 text-slate-500 line-through'
              }`}
            >
              D1 Detail (Pumping)
            </button>
          </div>
        </div>

        {/* Live Canvas Graph */}
        <div className="relative h-72 sm:h-80 w-full my-6 rounded-xl bg-dark-950/80 border border-white/5 overflow-hidden">
          <canvas ref={canvasRef} className="w-full h-full block" />

          {/* Watermark legend */}
          <div className="absolute top-3 left-4 flex flex-col gap-1 text-[11px] font-mono pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-0.5 bg-[var(--primary-color)]" />
              <span className="text-white font-semibold">Causal DWT Synthesized Signal</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-0.5 border-b border-dashed border-slate-400" />
              <span className="text-slate-400">Raw Historical Observations (m bgl)</span>
            </div>
          </div>

          <div className="absolute bottom-3 right-4 flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-dark-900/80 px-2.5 py-1 rounded border border-emerald-500/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>EXPANDING WINDOW: ZERO FUTURE LEAKAGE</span>
          </div>
        </div>

        {/* Horizon Slider Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pt-2 font-mono text-xs">
          <div className="sm:col-span-8 flex flex-col gap-2">
            <div className="flex justify-between text-slate-300">
              <span>Forecasting Horizon (h):</span>
              <span className="text-[var(--primary-color)] font-bold">
                t + {horizon} Month(s) Ahead
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={horizon}
              onChange={(e) => handleHorizonChange(Number(e.target.value))}
              className="w-full accent-[var(--primary-color)] cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>Short-term (1m)</span>
              <span>Seasonal Monsoon (3m)</span>
              <span>Semi-annual (6m)</span>
            </div>
          </div>

          <div className="sm:col-span-4 flex justify-end">
            <button
              onClick={() => {
                sound.playClick();
                setIsAnimating(!isAnimating);
              }}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-white/10 hover:border-[var(--primary-color)] bg-white/5 text-slate-300 flex items-center justify-center gap-2"
            >
              <Play className={`w-3.5 h-3.5 ${isAnimating ? 'text-[var(--primary-color)]' : ''}`} />
              <span>{isAnimating ? 'Pause Simulation' : 'Resume Flow'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
