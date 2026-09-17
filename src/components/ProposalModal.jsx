import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { X, BookOpen, FileText, CheckCircle2, ChevronRight, Bookmark } from 'lucide-react';

const SECTIONS = [
  {
    id: 'abstract',
    title: 'Proposal Abstract',
    content: `Sustainable groundwater management is an important environmental and resource-management challenge in India, particularly in semi-arid and agricultural regions where groundwater contributes substantially to irrigation and domestic water supply.

Conventional numerical groundwater models such as MODFLOW require detailed hydrogeological parameters and boundary conditions, which may not always be available at adequate spatial and temporal resolution for regional-scale studies.

This research proposes an integrated spatio-temporal machine learning framework combining Discrete Wavelet Transform (DWT), Gradient Boosted Decision Trees (CatBoost and XGBoost), spatial environmental features, and Explainable Artificial Intelligence (SHAP). Wavelet-derived features will be generated using a causal or expanding-window procedure so that future observations are not incorporated into prediction-time features.`,
  },
  {
    id: 'motivation',
    title: '1. Problem Statement & Motivation',
    content: `The research addresses three interconnected challenges:
1.1 Temporal Non-Stationarity: Short-term fluctuations caused by recharge events, unmetered pumping, and measurement noise make it difficult for standard forecasting models to isolate long-term seasonal and climatic patterns.
1.2 Spatial Heterogeneity: Aquifer response varies substantially between wells due to differences in lithology, elevation, drainage distance, and soil characteristics.
1.3 Interpretability: Black-box ML models lack scientific transparency. This research integrates SHAP attribution to validate model decisions against hydrogeological ground truth.`,
  },
  {
    id: 'data-schema',
    title: '5. Proposed Data Schema (Table 2)',
    content: `The framework integrates public Indian datasets across 12 candidate parameters:
• Depth to Water Table (gwl_depth): India-WRIS / CGWB [Target / Historical Groundwater]
• Rainfall (rainfall): IMD Gridded / National Dataset [Temporal Predictor]
• Temperature (temperature): Meteorological Dataset [Temporal Predictor]
• Relative Humidity (humidity): Meteorological Dataset [Temporal Predictor]
• Potential Evaporation (pet): Derived Meteorological [Temporal Predictor]
• Latitude / Longitude: Well Spatial Metadata [Spatial Predictor]
• Elevation (elevation): DEM / Metadata [Spatial Predictor]
• Slope / Terrain (slope): DEM Derived [Spatial Predictor]
• Drainage / Hydrology (drainage_dist): Hydrological Distance [Spatial Predictor]
• Lithology (lithology): Geological Survey of India [Categorical Hydrogeological Predictor]
• Land Use / Land Cover (lulc): Earth Observation [Categorical Environmental Predictor]`,
  },
  {
    id: 'evaluation',
    title: '8. Evaluation & Benchmark Strategy',
    content: `The proposed framework is evaluated via:
• Temporal train-validation-test splitting to strictly avoid information leakage.
• Causal expanding-window wavelet feature generation.
• Baseline comparisons: ARIMA, Random Forest, and LSTM networks.
• Gradient-boosting learner comparison: CatBoost vs XGBoost.
• Hydrologic performance metrics: RMSE, MAE, R², and Nash-Sutcliffe Efficiency (NSE).
• Ablation experiments across 4 feature subsets:
  1. Temporal + meteorological
  2. Temporal + meteorological + wavelet
  3. Temporal + meteorological + spatial
  4. Temporal + meteorological + wavelet + spatial`,
  },
  {
    id: 'references',
    title: '10. Cited References',
    content: `[1] M. G. McDonald and A. W. Harbaugh, "A modular three-dimensional finite-difference ground-water flow model," USGS Water-Resources Investigations, 1988.
[2] J. Zhang, Y. Zhu, X. Zhang, M. Ye, and J. Yang, "Developing a Long Short-Term Memory (LSTM) based model for predicting water table depth in agricultural areas," Journal of Hydrology, 2018.
[3] T. Rajaee, H. Ebrahimi, and V. Nourani, "A review of the artificial intelligence methods in groundwater level modeling," Journal of Hydrology, 2019.
[4] V. Nourani, A. Hosseini Baghanam, J. Adamowski, and O. Kisi, "Applications of hybrid wavelet-Artificial Intelligence models in hydrology: A review," Journal of Hydrology, 2014.
[5] S. M. Lundberg and S.-I. Lee, "A unified approach to interpreting model predictions," NeurIPS, 2017.
[6] L. Prokhorenkova et al., "CatBoost: unbiased boosting with categorical features," NeurIPS, 2018.`,
  },
];

export const ProposalModal = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[90vh] glass-panel-glow border border-white/20 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-dark-900/90">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[var(--primary-bg-tint)] border border-[var(--primary-color)]/30 text-[var(--primary-color)]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-display font-bold text-white">
                Master of Engineering Research Project Proposal
              </h3>
              <p className="text-xs font-mono text-slate-400">
                Gujarat Technological University • L.D. College of Engineering (2026–2027)
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close modal"
            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body: Sidebar Navigation + Main text */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Chapter Navigation */}
          <div className="md:col-span-4 border-r border-white/10 p-4 space-y-1.5 overflow-y-auto bg-dark-950/60">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block px-2 pb-2">
              Proposal Chapters
            </span>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  sound.playClick();
                  setActiveSection(sec);
                }}
                className={`w-full text-left p-2.5 rounded-xl font-mono text-xs transition-all flex items-center justify-between ${
                  activeSection.id === sec.id
                    ? 'bg-[var(--primary-bg-tint)] text-[var(--primary-color)] font-bold border border-[var(--primary-color)]/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <span className="truncate">{sec.title}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ))}

            <div className="mt-6 pt-4 border-t border-white/5 p-3 rounded-xl bg-white/[0.02] text-[11px] font-mono text-slate-400 space-y-1">
              <div><strong className="text-white">Author:</strong> Ajay Muniya</div>
              <div><strong className="text-white">Enrollment:</strong> 261190501375</div>
              <div><strong className="text-white">Guide:</strong> Prof. Tushar Champaneria</div>
              <div><strong className="text-white">Domain Expert:</strong> Akash Singh (Sr. Geologist)</div>
            </div>
          </div>

          {/* Chapter Content */}
          <div className="md:col-span-8 p-6 sm:p-8 overflow-y-auto space-y-4">
            <h4 className="text-xl font-display font-bold text-white border-b border-white/10 pb-3">
              {activeSection.title}
            </h4>

            <div className="font-mono text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed font-light">
              {activeSection.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
