import React, { useState, useEffect } from 'react';
import { sound } from '../audio/soundEngine';
import { Home, BookOpen, Layers, Activity, Sliders, Briefcase, Mail } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'HOME', icon: Home },
  { id: 'research', label: 'RESEARCH', icon: BookOpen },
  { id: 'pipeline', label: 'PIPELINE', icon: Layers },
  { id: 'wavelets', label: 'DWT SIM', icon: Activity },
  { id: 'xai', label: 'XAI SHAP', icon: Sliders },
  { id: 'projects', label: 'PROJECTS', icon: Briefcase },
  { id: 'contact', label: 'CONTACT', icon: Mail },
];

export const BottomDock = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: 0, bottom: 0 };
        const rect = el.getBoundingClientRect();
        return {
          id: item.id,
          top: rect.top + scrollY - 250,
          bottom: rect.bottom + scrollY - 250,
        };
      });

      const current = sections.find(
        (sec) => scrollY >= sec.top && scrollY <= sec.bottom
      );
      if (current && current.id !== activeSection) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollTo = (id) => {
    sound.playClick();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Section navigation dock"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-3rem)] sm:max-w-none"
    >
      <div className="relative flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full glass-panel-glow border border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.6)]">
        {NAV_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              onMouseEnter={() => sound.playHover(idx % 4)}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 active:scale-95 ${
                isActive
                  ? 'text-dark-950 font-bold'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              {/* Active Pill Glow */}
              {isActive && (
                <span
                  className="absolute inset-0 rounded-full bg-[var(--primary-color)] shadow-[0_0_16px_var(--primary-glow)] transition-all duration-300 -z-10"
                />
              )}
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px] tracking-wider">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
