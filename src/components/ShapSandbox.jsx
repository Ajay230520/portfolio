import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { Sliders, Sparkles, TrendingUp, TrendingDown, HelpCircle, Check } from 'lucide-react';

export const ShapSandbox = () => {
  // Input features based on proposal Table 2
  const [rainfall, setRainfall] = useState(140); // 0 - 300 mm
  const [elevation, setElevation] = useState(65); // 10 - 250 m
  const [drainageDist, setDrainageDist] = useState(3.5); // 0.2 - 20 km
  const [pumpingIntensity, setPumpingIntensity] = useState(60); // 0 - 100 %
  const [lithology, setLithology] = useState('Alluvium'); // Alluvium, Basalt, Sandstone, Granite

  // Base expected water table depth (m bgl)
  const baseValue = 16.5;

  // Hydrogeologically grounded SHAP contributions:
  // Rainfall reduces depth (pushes water table closer to surface: negative m bgl)
  const shapRainfall = -((rainfall - 80) * 0.038);

  // High elevation increases depth (water table is deeper: positive m bgl)
  const shapElevation = (elevation - 50) * 0.024;

  // Far distance to drainage reduces surface recharge (positive m bgl)
  const shapDrainage = (drainageDist - 2.0) * 0.28;

  // Heavy agricultural pumping increases depth (positive m bgl)
  const shapPumping = (pumpingIntensity - 40) * 0.065;

  // Lithology modifier
  const lithologyMap = {
    Alluvium: -1.2, // High permeability / porous recharge
    Sandstone: -0.4,
    Basalt: 0.8, // Fractured volcanic trap
    Granite: 1.6, // Low primary porosity crystalline rock
  };
  const shapLithology = lithologyMap[lithology] || 0;

  // Final predicted depth
  const predictedDepth = Math.max(
    2.0,
    +(baseValue + shapRainfall + shapElevation + shapDrainage + shapPumping + shapLithology).toFixed(2)
  );

  const features = [
    {
      name: 'Monsoon Rainfall Lag (rainfall)',
      category: 'Meteorological',
      shap: shapRainfall,
      unit: 'mm',
      val: rainfall,
      interpretation: shapRainfall < 0 ? 'Recharge effect (Rises water table)' : 'Deficit stress (Lowers level)',
    },
    {
      name: 'Agricultural Pumping Intensity (D1 wavelet)',
      category: 'Anthropogenic',
      shap: shapPumping,
      unit: '%',
      val: pumpingIntensity,
      interpretation: shapPumping > 0 ? 'Cone of depression drawdown' : 'Low extraction rate',
    },
    {
      name: 'Distance to Drainage / River (drainage_dist)',
      category: 'Geospatial Hydro',
      shap: shapDrainage,
      unit: 'km',
      val: drainageDist,
      interpretation: shapDrainage < 0 ? 'Close to continuous recharge source' : 'Distant from surface recharge',
    },
    {
      name: 'DEM Elevation & Terrain Relief (elevation)',
      category: 'Topographic',
      shap: shapElevation,
      unit: 'm',
      val: elevation,
      interpretation: shapElevation > 0 ? 'Topographic gravitational head' : 'Valley lowland accumulation',
    },
    {
      name: 'Aquifer Lithology Formation (lithology)',
      category: 'Hydrogeological',
      shap: shapLithology,
      unit: '',
      val: lithology,
      interpretation: shapLithology < 0 ? 'High specific yield & transmissivity' : 'Low storage crystalline rock',
    },
  ];

  return (
    <section id="xai" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
          <Sliders className="w-3.5 h-3.5" />
          <span>EXPLAINABLE ARTIFICIAL INTELLIGENCE (XAI)</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Interactive SHAP Attribution Sandbox
        </h2>
        <p className="text-slate-400 text-base max-w-2xl font-light">
          Manipulate environmental drivers and observe real-time Shapley value contributions \(\phi_i(x)\) explaining the gradient boosting prediction.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Predictor Sliders */}
        <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl glass-panel-glow border border-white/15 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="font-mono text-xs text-slate-300 font-bold uppercase tracking-wider">
              Environmental Predictor Inputs
            </span>
            <span className="text-[10px] font-mono text-[var(--primary-color)]">
              LIVE GRADIENT MODEL
            </span>
          </div>

          {/* 1. Rainfall */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Monsoon Rainfall:</span>
              <span className="text-cyan-400 font-bold">{rainfall} mm</span>
            </div>
            <input
              type="range"
              min="0"
              max="300"
              step="5"
              value={rainfall}
              onChange={(e) => {
                const val = Number(e.target.value);
                setRainfall(val);
                sound.playShapAdjust(val / 300);
              }}
              className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>Dry / Non-monsoon (0mm)</span>
              <span>Heavy Monsoon (300mm)</span>
            </div>
          </div>

          {/* 2. Pumping */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Agricultural Pumping Extraction:</span>
              <span className="text-rose-400 font-bold">{pumpingIntensity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="2"
              value={pumpingIntensity}
              onChange={(e) => {
                const val = Number(e.target.value);
                setPumpingIntensity(val);
                sound.playShapAdjust(val / 100);
              }}
              className="w-full accent-rose-400 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>Fallow period</span>
              <span>Intensive unmetered tube wells</span>
            </div>
          </div>

          {/* 3. Drainage Distance */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Distance to Stream/Drainage:</span>
              <span className="text-teal-400 font-bold">{drainageDist} km</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="15"
              step="0.2"
              value={drainageDist}
              onChange={(e) => {
                const val = Number(e.target.value);
                setDrainageDist(val);
                sound.playShapAdjust(val / 15);
              }}
              className="w-full accent-teal-400 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
          </div>

          {/* 4. Elevation */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">DEM Well Elevation:</span>
              <span className="text-amber-400 font-bold">{elevation} m</span>
            </div>
            <input
              type="range"
              min="10"
              max="250"
              step="5"
              value={elevation}
              onChange={(e) => {
                const val = Number(e.target.value);
                setElevation(val);
                sound.playShapAdjust(val / 250);
              }}
              className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
          </div>

          {/* 5. Lithology */}
          <div className="space-y-2 font-mono text-xs pt-1">
            <span className="text-slate-300 block">Aquifer Geological Lithology:</span>
            <div className="grid grid-cols-2 gap-2">
              {['Alluvium', 'Sandstone', 'Basalt', 'Granite'].map((lit) => (
                <button
                  key={lit}
                  onClick={() => {
                    sound.playClick();
                    setLithology(lit);
                  }}
                  className={`p-2 rounded-lg border text-left flex items-center justify-between transition-all ${
                    lithology === lit
                      ? 'border-[var(--primary-color)] bg-[var(--primary-bg-tint)] text-white font-bold'
                      : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{lit}</span>
                  {lithology === lit && <Check className="w-3.5 h-3.5 text-[var(--primary-color)]" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: SHAP Attribution Bar Chart & Forecast */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl glass-panel-glow border border-white/15 space-y-6">
          {/* Prediction Result Banner */}
          <div className="p-5 rounded-xl bg-dark-900/90 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Model Predicted Water Table Depth
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                  {predictedDepth}
                </span>
                <span className="text-sm font-mono text-slate-400">m bgl (meters below ground)</span>
              </div>
            </div>
            <div className="text-right font-mono text-xs">
              <span className="text-slate-500 block">Regional Base Expectation E[f(x)]:</span>
              <span className="text-slate-300 font-semibold">{baseValue} m bgl</span>
            </div>
          </div>

          {/* SHAP Waterfall Attribution Bars */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>FEATURE ATTRIBUTION \(\phi_i\)</span>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
                  Raises Water Table (-)
                </span>
                <span className="flex items-center gap-1.5 text-rose-400">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-400" />
                  Deepens Water Table (+)
                </span>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {features.map((feat, idx) => {
                const isPositive = feat.shap >= 0;
                const absVal = Math.min(Math.abs(feat.shap), 4.5);
                const percent = (absVal / 4.5) * 100;

                return (
                  <div
                    key={idx}
                    onMouseEnter={() => sound.playHover(idx)}
                    className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-2 hover:border-white/15 transition-colors"
                  >
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-200 font-medium">{feat.name}</span>
                      <span
                        className={`font-bold ${
                          isPositive ? 'text-rose-400' : 'text-cyan-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {feat.shap.toFixed(2)} m
                      </span>
                    </div>

                    {/* Bar visualizer */}
                    <div className="h-2 w-full bg-slate-800/80 rounded-full overflow-hidden flex">
                      {isPositive ? (
                        <div
                          style={{ width: `${percent}%` }}
                          className="h-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)] transition-all duration-200"
                        />
                      ) : (
                        <div
                          style={{ width: `${percent}%` }}
                          className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(0,242,254,0.5)] transition-all duration-200"
                        />
                      )}
                    </div>

                    <div className="text-[10px] text-slate-500 flex justify-between">
                      <span>{feat.category}</span>
                      <span className="italic text-slate-400">{feat.interpretation}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-xs font-mono text-slate-400 pt-2 border-t border-white/10 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[var(--primary-color)]" />
            <span>
              SHAP attribution strictly fulfills local accuracy: \(f(x) = E[f(x)] + \sum \phi_i(x)\).
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
