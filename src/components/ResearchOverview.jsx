import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { ShieldCheck, AlertCircle, Compass, Layers, CheckCircle2, XCircle } from 'lucide-react';

const COMPARISON_DATA = [
  {
    phase: 'Phase 1: Physical / Numerical',
    study: 'McDonald & Harbaugh (MODFLOW)',
    core: 'Finite-difference groundwater-flow approximation.',
    limitations: 'Requires extensive hydrogeological parameters and boundary conditions rarely available at regional scales.',
    status: 'High Data Burden',
  },
  {
    phase: 'Phase 2: Linear Statistical',
    study: 'Box, Jenkins et al. (ARIMA)',
    core: 'Autoregressive Integrated Moving Average.',
    limitations: 'Strictly assumes linearity and stationarity; fails during intense monsoon shocks and agricultural pumping shifts.',
    status: 'Fails Non-Linearity',
  },
  {
    phase: 'Phase 3: Machine Learning & DL',
    study: 'Zhang et al., Rajaee et al. (LSTM / RF)',
    core: 'Deep recurrent networks and tree ensembles.',
    limitations: 'High risk of overfitting, difficult hydrogeological interpretability ("black-box"), and poor spatial transferability.',
    status: 'Opaque Black Box',
  },
  {
    phase: 'Phase 4: Signal Hybrids',
    study: 'Nourani et al. (Wavelet-ANN)',
    core: 'Wavelet-Artificial Neural Network approaches.',
    limitations: 'Limited investigation of modern gradient boosting with spatial geospatial covariates and often ignores future-leakage.',
    status: 'Information Leakage Risk',
  },
  {
    phase: 'Proposed Research (This Work)',
    study: 'Ajay Muniya (LDCE / GTU 2026)',
    core: 'Causal DWT + CatBoost/XGBoost + Geospatial Features + SHAP.',
    limitations: 'Addresses temporal multiscale dynamics, spatial heterogeneity, zero future-leakage, and full hydrogeological explainability.',
    status: 'Holistic & Causal',
    highlight: true,
  },
];

export const ResearchOverview = () => {
  const [activeTab, setActiveTab] = useState('challenges');

  return (
    <section id="research" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Tag */}
      <div className="flex flex-col items-center text-center gap-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
          <Compass className="w-3.5 h-3.5" />
          <span>RESEARCH FOUNDATION & LITERATURE GAPS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Solving the 3 Trilemma Challenges
        </h2>
        <p className="text-slate-400 text-base max-w-2xl font-light">
          Why traditional groundwater models struggle in Indian semi-arid agro-ecosystems and how this framework bridges the gap.
        </p>
      </div>

      {/* 3 Core Challenges Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div
          onMouseEnter={() => sound.playHover(0)}
          className="p-7 rounded-2xl glass-panel border border-white/10 hover:border-cyan-400/50 transition-all duration-300 group"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-semibold text-white mb-2">
            1. Temporal Non-Stationarity
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Groundwater records exhibit rapid high-frequency pumping shocks overlaid on multi-year seasonal monsoon cycles. Classical models fail to isolate short-term anthropogenic noise from deep hydrogeological trends without wavelet multi-resolution.
          </p>
        </div>

        <div
          onMouseEnter={() => sound.playHover(1)}
          className="p-7 rounded-2xl glass-panel border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-semibold text-white mb-2">
            2. Spatial Heterogeneity
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Two adjacent wells can behave drastically differently based on lithology, DEM elevation, soil permeability, and proximity to drainage networks. Temporal-only ML fails to account for regional hydrogeological variability across Indian aquifers.
          </p>
        </div>

        <div
          onMouseEnter={() => sound.playHover(2)}
          className="p-7 rounded-2xl glass-panel border border-white/10 hover:border-amber-400/50 transition-all duration-300 group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-semibold text-white mb-2">
            3. Model Interpretability (XAI)
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Black-box deep neural networks (LSTMs) provide predictions with zero physical justification. By pairing CatBoost and XGBoost with Shapley Additive Explanations (SHAP), every forecast is validated against hydrogeological ground truth.
          </p>
        </div>
      </div>

      {/* Comparative Matrix Table */}
      <div className="rounded-2xl glass-panel-glow border border-white/15 p-6 sm:p-8 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <h3 className="text-xl font-display font-bold text-white">
              Groundwater Modeling Evolution & Comparative Matrix
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Adapted from Research Proposal Table 1 (L.D. College of Engineering, GTU)
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[var(--primary-color)] self-start sm:self-center">
            5-Phase Benchmark
          </span>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Modeling Phase</th>
                <th className="py-3 px-4">Landmark Study</th>
                <th className="py-3 px-4">Core Methodology</th>
                <th className="py-3 px-4">Critical Limitations & Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPARISON_DATA.map((row, idx) => (
                <tr
                  key={idx}
                  onMouseEnter={() => sound.playHover(idx)}
                  className={`transition-colors ${
                    row.highlight
                      ? 'bg-[var(--primary-bg-tint)] border-l-2 border-[var(--primary-color)]'
                      : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                    {row.phase}
                  </td>
                  <td className="py-4 px-4 text-slate-300 whitespace-nowrap">
                    {row.study}
                  </td>
                  <td className="py-4 px-4 text-slate-400 max-w-xs">
                    {row.core}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-300">{row.limitations}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-bold text-[11px] ${
                          row.highlight ? 'text-[var(--primary-color)]' : 'text-rose-400/80'
                        }`}
                      >
                        {row.highlight ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        {row.status}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
