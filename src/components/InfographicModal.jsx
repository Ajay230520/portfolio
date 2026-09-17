import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { X, ZoomIn, ZoomOut, Maximize2, Download } from 'lucide-react';

export const InfographicModal = ({ isOpen, onClose }) => {
  const [zoom, setZoom] = useState(1);

  if (!isOpen) return null;

  const handleZoomIn = () => {
    sound.playClick();
    setZoom((prev) => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    sound.playClick();
    setZoom((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = () => {
    sound.playClick();
    setZoom(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
      {/* Container */}
      <div className="relative w-full max-w-6xl max-h-[92vh] glass-panel-glow border border-white/20 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-dark-900/90">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--primary-color)]" />
            <div>
              <h3 className="text-sm font-display font-bold text-white tracking-wide">
                Next-Gen Groundwater Forecasting Framework
              </h3>
              <p className="text-[11px] font-mono text-slate-400">
                Spatio-Temporal ML Architecture • Ajay Muniya (LDCE / GTU)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center border border-white/10 rounded-lg bg-white/5 p-0.5">
              <button
                onClick={handleZoomOut}
                onMouseEnter={() => sound.playHover(0)}
                aria-label="Zoom out"
                className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 font-mono text-xs text-slate-300">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                onMouseEnter={() => sound.playHover(1)}
                aria-label="Zoom in"
                className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleResetZoom}
              onMouseEnter={() => sound.playHover(2)}
              aria-label="Reset zoom"
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <a
              href="/assets/infographic.jpg"
              download="groundwater-forecasting-framework.jpg"
              onClick={() => sound.playClick()}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10"
              title="Download Graphic"
            >
              <Download className="w-4 h-4" />
            </a>

            {/* Close Button */}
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
        </div>

        {/* Image Display Area */}
        <div className="relative flex-1 overflow-auto p-4 flex items-center justify-center bg-black/50">
          <img
            src="/assets/infographic.jpg"
            alt="Next-Gen Groundwater Forecasting: A Spatio-Temporal ML Framework by Ajay Muniya"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="max-w-full max-h-[76vh] object-contain rounded-lg transition-transform duration-200 select-none shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};
