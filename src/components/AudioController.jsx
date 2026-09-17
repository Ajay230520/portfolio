import React, { useEffect, useState } from 'react';
import { sound } from '../audio/soundEngine';

export const AudioController = ({ theme }) => {
  const [isMuted, setIsMuted] = useState(sound.isMuted);
  const [isHovered, setIsHovered] = useState(false);
  const [waveHeights, setWaveHeights] = useState([8, 14, 22, 16, 26, 12, 18, 6]);

  useEffect(() => {
    const unsub = sound.subscribe((state) => {
      setIsMuted(state.isMuted);
    });

    // Dynamic wave animation when unmuted
    let interval = null;
    if (!isMuted) {
      interval = setInterval(() => {
        setWaveHeights([
          6 + Math.random() * 14,
          10 + Math.random() * 20,
          16 + Math.random() * 24,
          8 + Math.random() * 28,
          14 + Math.random() * 26,
          10 + Math.random() * 20,
          12 + Math.random() * 16,
          6 + Math.random() * 10,
        ]);
      }, 120);
    } else {
      setWaveHeights([4, 4, 4, 4, 4, 4, 4, 4]);
    }

    // Global keyboard shortcut 'M' to toggle sound
    const handleKeyDown = (e) => {
      if (e.key === 'm' || e.key === 'M') {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
          sound.toggleMute();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      unsub();
      if (interval) clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMuted]);

  const handleToggle = () => {
    sound.toggleMute();
  };

  const getThemeColors = () => {
    switch (theme) {
      case 'cyber':
        return {
          conic: 'from-emerald-400/40 via-teal-500/20 to-transparent',
          border: 'border-emerald-400/60',
          shadow: 'shadow-[0_0_24px_rgba(5,213,170,0.35)]',
          text: 'text-emerald-400',
          indicator: 'bg-emerald-400',
        };
      case 'solar':
        return {
          conic: 'from-amber-400/40 via-orange-500/20 to-transparent',
          border: 'border-amber-400/60',
          shadow: 'shadow-[0_0_24px_rgba(251,191,36,0.35)]',
          text: 'text-amber-400',
          indicator: 'bg-amber-400',
        };
      case 'hydro':
      default:
        return {
          conic: 'from-cyan-400/40 via-blue-500/20 to-transparent',
          border: 'border-cyan-400/60',
          shadow: 'shadow-[0_0_24px_rgba(0,242,254,0.35)]',
          text: 'text-cyan-400',
          indicator: 'bg-cyan-400',
        };
    }
  };

  const colors = getThemeColors();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip on hover */}
      <div
        className={`transition-all duration-300 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md glass-panel border border-white/10 text-xs font-mono tracking-wider ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${!isMuted ? colors.indicator + ' animate-ping' : 'bg-red-500'}`} />
        <span className="text-slate-300">
          {!isMuted ? 'AUDIO: ACTIVE [432Hz]' : 'AUDIO: MUTED'}
        </span>
        <span className="text-slate-500 text-[10px]">[M]</span>
      </div>

      {/* Floating Radar Button Inspired by khaledoghli.com */}
      <button
        type="button"
        onClick={handleToggle}
        onMouseEnter={() => {
          setIsHovered(true);
          sound.playHover(2);
        }}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={isMuted ? 'Unmute procedural audio' : 'Mute procedural audio'}
        className={`group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 active:scale-95 ${
          !isMuted
            ? `${colors.border} bg-[#04090e]/90 ${colors.shadow}`
            : 'border-slate-700/60 bg-dark-950/80 text-slate-500 shadow-none'
        }`}
      >
        {/* Rotating Conic Gradient Outer Radar Ring */}
        {!isMuted && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full opacity-80 animate-spin-slow bg-[conic-gradient(from_180deg,transparent_0deg,var(--primary-color)_60deg,transparent_120deg,var(--primary-color)_240deg,transparent_360deg)]`}
          />
        )}

        {/* Concentric Inner Bezel */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-full border border-white/10 bg-dark-900/90"
        />

        {/* Fine crosshairs */}
        <span className="pointer-events-none absolute left-1/2 top-1.5 h-1.5 w-px -translate-x-1/2 bg-white/20" />
        <span className="pointer-events-none absolute bottom-1.5 left-1/2 h-1.5 w-px -translate-x-1/2 bg-white/20" />
        <span className="pointer-events-none absolute left-1.5 top-1/2 h-px w-1.5 -translate-y-1/2 bg-white/20" />
        <span className="pointer-events-none absolute right-1.5 top-1/2 h-px w-1.5 -translate-y-1/2 bg-white/20" />

        {/* Live Audio Equalizer / Waveform Visualization */}
        <div className="relative z-10 flex items-center justify-center gap-[2.5px] h-6 w-7">
          {waveHeights.map((h, i) => (
            <span
              key={i}
              style={{
                height: `${h}px`,
                transition: 'height 120ms ease-out',
              }}
              className={`w-[2px] rounded-full ${
                !isMuted
                  ? `${colors.indicator} shadow-[0_0_6px_var(--primary-color)]`
                  : 'bg-slate-600'
              }`}
            />
          ))}
        </div>

        {/* Diagonal strike-through line when muted */}
        {isMuted && (
          <span className="pointer-events-none absolute h-[1.5px] w-7 bg-red-500/80 rotate-45 rounded-full" />
        )}
      </button>
    </div>
  );
};
