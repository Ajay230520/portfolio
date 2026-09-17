import React from 'react';
import { sound } from '../audio/soundEngine';
import { Waves, Cpu, Sun, FileText } from 'lucide-react';

export const Header = ({ theme, setTheme, onOpenInfographic, onOpenProposal }) => {
  const handleThemeChange = (newTheme) => {
    sound.setTheme(newTheme);
    setTheme(newTheme);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3.5 flex items-center justify-between glass-panel border-b border-white/10">
      {/* Monogram Logo */}
      <a
        href="#hero"
        onClick={() => sound.playClick()}
        onMouseEnter={() => sound.playHover(1)}
        className="flex items-center gap-3 group cursor-pointer"
      >
        <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-dark-900 group-hover:border-[var(--primary-color)] transition-all duration-300">
          <span className="font-mono text-sm font-bold tracking-wider text-slate-100 group-hover:text-[var(--primary-color)] transition-colors">
            AM
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[var(--primary-color)] shadow-[0_0_8px_var(--primary-color)]" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-sm tracking-widest text-slate-100 uppercase group-hover:text-[var(--primary-color)] transition-colors">
            Ajay Muniya
          </span>
          <span className="font-mono text-[10px] text-slate-400 tracking-wider">
            M.E. SOFTWARE ENGINEERING
          </span>
        </div>
      </a>

      {/* Center Status Chip */}
      <div className="hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-dark-900/80 text-xs font-mono">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary-color)] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary-color)]" />
        </span>
        <span className="text-slate-300">XAI SPATIO-TEMPORAL HYDRO-FORECASTING</span>
        <span className="text-slate-500">|</span>
        <span className="text-slate-400">GTU • L.D.C.E</span>
      </div>

      {/* Right Controls: Theme Selector + Action */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Theme Selector with sound reaction */}
        <div className="flex items-center p-1 rounded-full border border-white/10 bg-dark-900/90">
          <button
            onClick={() => handleThemeChange('hydro')}
            onMouseEnter={() => sound.playHover(0)}
            title="Hydro Cyan Theme (Oceanic Harmonics)"
            className={`p-1.5 rounded-full transition-all ${
              theme === 'hydro'
                ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(0,242,254,0.4)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Waves className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleThemeChange('cyber')}
            onMouseEnter={() => sound.playHover(1)}
            title="Cyber Emerald Theme (Telemetry Clicks)"
            className={`p-1.5 rounded-full transition-all ${
              theme === 'cyber'
                ? 'bg-emerald-500/20 text-emerald-300 shadow-[0_0_10px_rgba(5,213,170,0.4)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleThemeChange('solar')}
            onMouseEnter={() => sound.playHover(2)}
            title="Solar Amber Theme (Analog Synthesizer)"
            className={`p-1.5 rounded-full transition-all ${
              theme === 'solar'
                ? 'bg-amber-500/20 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.4)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* View Proposal Action */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenProposal();
          }}
          onMouseEnter={() => sound.playHover(3)}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[var(--primary-color)] text-xs font-mono font-medium text-slate-200 transition-all active:scale-95"
        >
          <FileText className="w-3.5 h-3.5 text-[var(--primary-color)]" />
          <span>PROPOSAL DOCS</span>
        </button>
      </div>
    </header>
  );
};
