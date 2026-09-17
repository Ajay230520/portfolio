import React from 'react';
import { sound } from '../audio/soundEngine';
import { ExternalLink, Terminal, Database, Cpu, MapPin } from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const PROJECTS = [
  {
    id: 1,
    title: 'GeoWave-XAI Toolkit',
    category: 'Core Python Research Library',
    desc: 'High-performance Python library integrating PyWavelets, CatBoost, and SHAP for spatio-temporal environmental series with zero future-leakage causal constraints.',
    tech: ['Python', 'PyWavelets', 'CatBoost', 'XGBoost', 'SHAP', 'NumPy'],
    stats: 'v0.4.2 • Open Source',
    github: 'https://github.com/Ajay230520',
  },
  {
    id: 2,
    title: 'AquaStream Telemetry ETL',
    category: 'Distributed Data Engineering',
    desc: 'Automated time-series ingestion pipeline collecting well telemetry from India-WRIS and CGWB portals, featuring spatial kriging and model-based missing data imputation.',
    tech: ['FastAPI', 'PostGIS', 'Celery', 'Redis', 'Pandas'],
    stats: '420+ Wells Ingested Daily',
    github: 'https://github.com/Ajay230520',
  },
  {
    id: 3,
    title: 'Sentinel-DEM GeoExtractor',
    category: 'Geospatial Feature Pipeline',
    desc: 'Automated raster pipeline for downloading SRTM DEM and Sentinel Earth observations, calculating slope, topographic wetness index (TWI), and distance to hydrological drainage.',
    tech: ['GDAL', 'Rasterio', 'GeoPandas', 'Shapely'],
    stats: '30m Resolution DEM',
    github: 'https://github.com/Ajay230520',
  },
  {
    id: 4,
    title: 'HydroBench Gujarat Visualizer',
    category: 'Interactive Web GIS',
    desc: 'Full-stack reactive dashboard rendering groundwater table depletion heatmaps, seasonal drawdown forecasts, and interactive SHAP dependence plots for state hydrologists.',
    tech: ['React', 'Deck.gl', 'MapLibre', 'Tailwind', 'WebAudio'],
    stats: '33 Gujarat Districts Covered',
    github: 'https://github.com/Ajay230520',
  },
];

export const ProjectsGrid = () => {
  return (
    <section id="projects" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
          <Terminal className="w-3.5 h-3.5" />
          <span>RESEARCH SOFTWARE & ENGINEERING ECOSYSTEM</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Featured Engineering Projects
        </h2>
        <p className="text-slate-400 text-base max-w-2xl font-light">
          Open-source computational toolkits, GIS pipelines, and distributed ingestion engines developed alongside the M.Tech thesis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((proj, idx) => (
          <div
            key={proj.id}
            onMouseEnter={() => sound.playHover(idx)}
            className="p-6 sm:p-7 rounded-2xl glass-panel border border-white/10 hover:border-[var(--primary-color)]/50 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <span className="text-[11px] font-mono text-[var(--primary-color)] tracking-wider uppercase">
                  {proj.category}
                </span>
                <span className="text-[10px] font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded">
                  {proj.stats}
                </span>
              </div>

              <h3 className="text-xl font-display font-bold text-white mt-3 group-hover:text-[var(--primary-color)] transition-colors">
                {proj.title}
              </h3>

              <p className="text-sm text-slate-300 my-4 font-light leading-relaxed">
                {proj.desc}
              </p>
            </div>

            <div>
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {proj.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded-md bg-dark-900 border border-white/5 text-[10px] font-mono text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>

                <button
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--primary-color)] hover:underline"
                >
                  <span>Architecture Docs</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
