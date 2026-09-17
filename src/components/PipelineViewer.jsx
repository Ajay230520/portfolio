import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { Database, Waves, GitMerge, Cpu, Search, CheckCircle } from 'lucide-react';

const STAGES = [
  {
    id: 1,
    title: 'Data Acquisition & Geospatial Ingestion',
    icon: Database,
    tag: 'OPEN DATASETS',
    summary: 'Harmonizing multi-resolution Indian governmental open data into a unified spatio-temporal schema.',
    details: [
      'India-WRIS & CGWB: Historical groundwater level time-series (m bgl) across monitoring wells.',
      'IMD (India Meteorological Dept): Gridded daily precipitation, maximum/minimum temperature.',
      'ISRO Bhuvan & SRTM: Digital Elevation Models (DEM) providing slope, aspect, and catchment relief.',
      'Geological Survey of India (GSI): Lithological classifications and aquifer boundary formations.',
      'NRSC Land Use/Land Cover (LULC): Crop cycles, irrigated land, and recharge barriers.',
    ],
  },
  {
    id: 2,
    title: 'Causal Signal Decomposition (DWT)',
    icon: Waves,
    tag: 'LEAKAGE PREVENTION',
    summary: 'Expanding-window Discrete Wavelet Transform separating multiscale groundwater frequency bands.',
    details: [
      'Decomposition into Low-pass approximation (y_low[k] = ∑ x[n]h[2k-n]) and High-pass detail (y_high[k]).',
      'Strict Causal Boundary: At prediction time t, strictly observations x[0...t] are used, avoiding lookahead leakage.',
      'Multi-Scale Resolution: Separates multi-year climate trends (A2) from monthly pumping drawdown spikes (D1).',
      'Edge effect mitigation via causal reflection padding.',
    ],
  },
  {
    id: 3,
    title: 'Spatio-Temporal Feature Matrix',
    icon: GitMerge,
    tag: 'X_{s,t} REPRESENTATION',
    summary: 'Vectorized formulation X_{s,t} = [T_{s,t}, M_{s,t}, W_{s,t}, S_s] unifying time and geography.',
    details: [
      'T_{s,t}: Autoregressive lags (t-1, t-3, t-12 months) + 30/90-day rolling mean & volatility.',
      'M_{s,t}: Cumulative monsoon rainfall, monsoon regime indicator (June-Sept), evapotranspiration (PET).',
      'W_{s,t}: Wavelet approximation coefficients and detail power energy.',
      'S_s: Monitoring-well elevation (m), slope (deg), distance to surface river/canal drainage (km), categorical lithology.',
    ],
  },
  {
    id: 4,
    title: 'Gradient Boosting & Explainable AI',
    icon: Cpu,
    tag: 'CATBOOST • XGBOOST • SHAP',
    summary: 'High-efficiency gradient-boosted decision trees paired with Shapley feature attribution.',
    details: [
      'Objective: Minimizes L^(t) = ∑ l(y_i, ŷ_i^(t-1) + f_t(x_i)) + Ω(f_t) with tree-leaf regularization.',
      'CatBoost native categorical encoding of lithological formations without target leakage.',
      'SHAP Attribution: Calculates marginal Shapley contribution ϕ_i(x) for each hydrological variable.',
      'Validation against physical hydrogeology and hydrologic metrics (NSE > 0.85, low RMSE).',
    ],
  },
];

export const PipelineViewer = () => {
  const [selectedStage, setSelectedStage] = useState(STAGES[0]);

  const handleSelect = (stage) => {
    sound.playClick();
    setSelectedStage(stage);
  };

  return (
    <section id="pipeline" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
          <GitMerge className="w-3.5 h-3.5" />
          <span>END-TO-END METHODOLOGY</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Proposed 4-Stage Architecture
        </h2>
        <p className="text-slate-400 text-base max-w-2xl font-light">
          An integrated framework unifying multiresolution signal processing, geospatial variables, and explainability.
        </p>
      </div>

      {/* Interactive Pipeline Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Stage Selector Cards */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = selectedStage.id === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => handleSelect(stage)}
                onMouseEnter={() => sound.playHover(idx)}
                className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                  isSelected
                    ? 'border-[var(--primary-color)] bg-dark-900/90 shadow-[0_0_24px_var(--primary-bg-tint)]'
                    : 'border-white/10 bg-dark-900/50 hover:border-white/20 hover:bg-white/[0.02]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[var(--primary-color)] text-dark-950 font-bold'
                      : 'bg-white/5 text-slate-400 border border-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-[var(--primary-color)]">
                      STAGE 0{stage.id}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-[9px] font-mono text-slate-400 tracking-wider">
                      {stage.tag}
                    </span>
                  </div>
                  <h3
                    className={`text-sm sm:text-base font-display font-semibold transition-colors truncate ${
                      isSelected ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 font-light">
                    {stage.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Deep Dive Stage View */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl glass-panel-glow border border-white/15 relative overflow-hidden">
            {/* Top Stage Indicator */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[var(--primary-bg-tint)] border border-[var(--primary-color)]/30 flex items-center justify-center text-[var(--primary-color)]">
                  {React.createElement(selectedStage.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-xs font-mono text-[var(--primary-color)] uppercase tracking-wider font-semibold">
                    STAGE 0{selectedStage.id} SPECIFICATION
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                    {selectedStage.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-300 leading-relaxed my-6 font-light">
              {selectedStage.summary}
            </p>

            {/* Architectural Highlights */}
            <div className="space-y-3 font-mono text-xs">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                Implementation Protocols:
              </span>
              {selectedStage.details.map((item, i) => (
                <div
                  key={i}
                  onMouseEnter={() => sound.playHover(i)}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3 hover:border-white/15 transition-colors"
                >
                  <CheckCircle className="w-4 h-4 text-[var(--primary-color)] shrink-0 mt-0.5" />
                  <span className="text-slate-300 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            {/* Mathematical note for Stage 2 & 3 */}
            {selectedStage.id === 2 && (
              <div className="mt-6 p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/20 font-mono text-xs text-cyan-200">
                <span className="font-bold text-cyan-400">Expanding Window Protocol:</span>{' '}
                ∀ t, W_(s,t) is computed strictly using x[0...t]. Future values x[t+1...N] are never present in the filter convolution memory.
              </div>
            )}

            {selectedStage.id === 4 && (
              <div className="mt-6 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/20 font-mono text-xs text-emerald-200">
                <span className="font-bold text-emerald-400">Hydrogeological Sanity Check:</span>{' '}
                SHAP feature contributions are cross-checked against hydrogeological knowledge (e.g., rainfall increases must raise water levels, extraction must lower them) without confusing model attribution with strict physical causality.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
