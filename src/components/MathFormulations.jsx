import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { Sigma, Binary, Award, Copy, Check } from 'lucide-react';

const FORMULAS = [
  {
    id: 'dwt',
    title: '4.1 Discrete Wavelet Transform & Causal Filter',
    desc: 'Low-pass approximation and high-pass detail decomposition with strict expanding causal window.',
    equations: [
      'y_{low}[k] = \\sum_{n} x[n] \\cdot h[2k - n]',
      'y_{high}[k] = \\sum_{n} x[n] \\cdot g[2k - n]',
    ],
    note: 'Causal condition: For any prediction time t, the filter only convolves over historical groundwater levels x[n] where n ≤ t, preventing lookahead leakage.',
  },
  {
    id: 'spatio-temporal',
    title: '4.2 Spatio-Temporal Feature Vector',
    desc: 'Unification of temporal lags, meteorological variables, wavelet power, and static geospatial features.',
    equations: [
      'X_{s,t} = [T_{s,t}, \\, M_{s,t}, \\, W_{s,t}, \\, S_s]',
      '\\hat{y}_{s,t+h} = f(X_{s,t})',
    ],
    note: 'T_{s,t}: Autoregressive lags & rolling stats. M_{s,t}: Meteorological rainfall & PET. W_{s,t}: Wavelet sub-band coefficients. S_s: Static DEM elevation, drainage distance & lithology.',
  },
  {
    id: 'boosting',
    title: '4.3 Gradient Boosting Objective Function',
    desc: 'Second-order Taylor expanded tree loss with L2 leaf weights and complexity regularization.',
    equations: [
      '\\mathcal{L}^{(t)} = \\sum_{i=1}^N l\\left(y_i, \\hat{y}_i^{(t-1)} + f_t(x_i)\\right) + \\Omega(f_t)',
      '\\Omega(f_t) = \\gamma T + \\frac{1}{2}\\lambda \\sum_{j=1}^T w_j^2',
    ],
    note: 'T represents the number of terminal leaves, w_j represents leaf weight vector, while γ and λ control tree structural complexity and prevent overfitting on sparse well data.',
  },
  {
    id: 'shap',
    title: '4.4 Shapley Additive Explanations (SHAP)',
    desc: 'Fair game-theoretic marginal contribution attribution across all feature subsets.',
    equations: [
      '\\phi_i(x) = \\sum_{S \\subseteq F \\setminus \\{i\\}} \\frac{|S|!(|F| - |S| - 1)!}{|F|!} \\left[ f_x(S \\cup \\{i\\}) - f_x(S) \\right]',
    ],
    note: 'Evaluates the exact attribution of meteorological rainfall vs wavelet high-frequency pumping on water table fluctuations, benchmarked with domain hydrogeological knowledge.',
  },
  {
    id: 'metrics',
    title: '4.5 Hydrologic Benchmark Metrics (NSE & RMSE)',
    desc: 'Standardized hydro-forecasting performance metrics evaluating model skill vs mean benchmark.',
    equations: [
      'RMSE = \\sqrt{ \\frac{1}{N} \\sum_{i=1}^N (y_i - \\hat{y}_i)^2 }',
      'NSE = 1 - \\frac{ \\sum_{i=1}^N (y_i - \\hat{y}_i)^2 }{ \\sum_{i=1}^N (y_i - \\bar{y})^2 }',
    ],
    note: 'NSE = 1 corresponds to a perfect match. An NSE > 0.85 reflects exceptional predictive skill capturing seasonal monsoon aquifer recharges.',
  },
];

export const MathFormulations = () => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    sound.playClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center gap-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
          <Sigma className="w-3.5 h-3.5" />
          <span>FORMAL MATHEMATICAL SPECIFICATIONS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
          Rigorous Formulations & Objectives
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl font-light">
          Extracted directly from Section 4 of the approved GTU / LDCE research proposal document.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FORMULAS.map((item, idx) => (
          <div
            key={item.id}
            onMouseEnter={() => sound.playHover(idx)}
            className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="font-display font-bold text-sm sm:text-base text-white">
                  {item.title}
                </h3>
                <button
                  onClick={() => handleCopy(item.id, item.equations.join('\n'))}
                  className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white"
                  title="Copy LaTeX"
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-400 mt-2 mb-4 font-light leading-relaxed">
                {item.desc}
              </p>

              {/* Equation Boxes */}
              <div className="space-y-2 font-mono text-xs sm:text-sm bg-dark-950/90 p-4 rounded-xl border border-white/5 text-[var(--primary-color)] overflow-x-auto">
                {item.equations.map((eq, eqIdx) => (
                  <div key={eqIdx} className="tracking-wide">
                    {eq}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-500 leading-relaxed">
              <strong className="text-slate-400">Context:</strong> {item.note}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
