import React, { useState, useEffect } from 'react';
import { sound } from '../audio/soundEngine';
import { Play, Sparkles, Terminal, ChevronRight, Image as ImageIcon, Download } from 'lucide-react';

export const Hero = ({ onOpenInfographic, onOpenProposal }) => {
  const [streamData, setStreamData] = useState({
    wellId: 'GJ-AHM-042',
    depth: 14.82,
    rainfall7d: 42.5,
    waveletA2: 13.91,
    gradientR2: 0.894,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStreamData((prev) => ({
        ...prev,
        depth: +(prev.depth + (Math.random() - 0.5) * 0.04).toFixed(2),
        rainfall7d: +(prev.rainfall7d + (Math.random() - 0.5) * 0.2).toFixed(1),
        gradientR2: +(0.88 + Math.random() * 0.04).toFixed(3),
      }));
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-32 pb-20 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Bio */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-dark-900/90 w-fit text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[var(--primary-color)] animate-ping" />
            <span className="text-[var(--primary-color)] font-semibold tracking-wider">
              M.E. RESEARCH IN SOFTWARE ENGINEERING
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">GTU / LDCE</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
            Forecasting <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-[var(--primary-color)]">
              Groundwater Dynamics
            </span>
            <br />
            with Causal Wavelets & XAI
          </h1>

          {/* Narrative */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
            I am <strong className="text-white font-semibold">Ajay Muniya</strong>, an AI researcher & software engineer specializing in spatio-temporal hydrological machine learning. My work fuses <strong className="text-cyan-300">Discrete Wavelet Transforms (DWT)</strong>, <strong className="text-teal-300">CatBoost/XGBoost ensembles</strong>, and <strong className="text-cyan-300">SHAP explainability</strong> on Indian government open datasets (India-WRIS, CGWB) to overcome black-box barriers in regional water table forecasting.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#pipeline"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover(0)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--primary-color)] text-dark-950 font-mono font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_24px_var(--primary-glow)] active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Explore Pipeline</span>
            </a>

            <a
              href="#xai"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover(1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel border border-white/15 hover:border-[var(--primary-color)] text-slate-200 font-mono text-xs uppercase tracking-wider transition-all duration-300 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--primary-color)]" />
              <span>Interactive XAI Sandbox</span>
            </a>

            <button
              onClick={() => {
                sound.playClick();
                onOpenInfographic();
              }}
              onMouseEnter={() => sound.playHover(2)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-mono text-xs tracking-wider transition-all"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[var(--primary-color)]" />
              <span>View Infographic</span>
            </button>
          </div>

          {/* Academic Meta Tags */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
            <div>
              <span className="text-slate-500">Supervision:</span> Prof. Tushar Champaneria
            </div>
            <div>
              <span className="text-slate-500">Domain Expert:</span> Akash Singh (Senior Geologist)
            </div>
            <div>
              <span className="text-slate-500">Enrollment:</span> 261190501375
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Telemetry Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl glass-panel-glow p-6 border border-white/15 overflow-hidden">
            {/* Header of Terminal */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <Terminal className="w-4 h-4 text-[var(--primary-color)]" />
                <span>TELEMETRY INGESTION ENGINE</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
            </div>

            {/* Live Metrics Display */}
            <div className="py-5 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                <span className="text-slate-400">Monitoring Station</span>
                <span className="text-[var(--primary-color)] font-semibold">
                  {streamData.wellId} (Gujarat Semi-Arid)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase">Predicted Depth (m bgl)</div>
                  <div className="text-xl font-bold text-white mt-1">
                    {streamData.depth} <span className="text-xs text-slate-400 font-normal">m</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                    <span>▲ Causal Expanding DWT</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase">Model Fit (NSE / R²)</div>
                  <div className="text-xl font-bold text-white mt-1">
                    {streamData.gradientR2}
                  </div>
                  <div className="text-[10px] text-cyan-400 mt-1 flex items-center gap-1">
                    <span>CatBoost Regressor</span>
                  </div>
                </div>
              </div>

              {/* Wavelet Component Breakdown */}
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">A2 Low-Frequency Trend</span>
                  <span className="text-slate-200">{streamData.waveletA2} m</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-[var(--primary-color)] h-full w-[78%]" />
                </div>

                <div className="flex justify-between text-[11px] pt-1">
                  <span className="text-slate-400">D1 High-Freq Noise/Extraction</span>
                  <span className="text-slate-200">±0.34 m</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-teal-400 h-full w-[35%]" />
                </div>
              </div>

              {/* Real-time pulse log */}
              <div className="text-[11px] text-slate-500 flex items-center justify-between pt-1">
                <span>Ingesting IMD 0.25° gridded rainfall</span>
                <span className="text-emerald-400 font-bold">CAUSAL LOCKED</span>
              </div>
            </div>

            {/* Terminal Action */}
            <div className="pt-2">
              <button
                onClick={() => {
                  sound.playSonar();
                  onOpenProposal();
                }}
                onMouseEnter={() => sound.playHover(3)}
                className="w-full py-2.5 px-4 rounded-xl border border-white/10 hover:border-[var(--primary-color)] bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-mono font-medium flex items-center justify-center gap-2 transition-all"
              >
                <span>Read Master's Proposal Abstract</span>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--primary-color)]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
