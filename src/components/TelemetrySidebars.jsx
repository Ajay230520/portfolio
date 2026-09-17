import React from 'react';
import { sound } from '../audio/soundEngine';
import { Mail, GraduationCap } from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const TelemetrySidebars = () => {
  return (
    <>
      {/* Left Social Links Sidebar */}
      <nav
        aria-label="Social and academic profiles"
        className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-5"
      >
        <div className="h-16 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

        <a
          href="https://github.com/Ajay230520"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          onMouseEnter={() => sound.playHover(0)}
          onClick={() => sound.playClick()}
          className="p-2 rounded-lg text-slate-400 hover:text-[var(--primary-color)] hover:bg-white/5 transition-all duration-300 hover:scale-110"
        >
          <GithubIcon className="w-4 h-4" />
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          onMouseEnter={() => sound.playHover(1)}
          onClick={() => sound.playClick()}
          className="p-2 rounded-lg text-slate-400 hover:text-[var(--primary-color)] hover:bg-white/5 transition-all duration-300 hover:scale-110"
        >
          <LinkedinIcon className="w-4 h-4" />
        </a>

        <a
          href="https://scholar.google.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Google Scholar research"
          onMouseEnter={() => sound.playHover(2)}
          onClick={() => sound.playClick()}
          className="p-2 rounded-lg text-slate-400 hover:text-[var(--primary-color)] hover:bg-white/5 transition-all duration-300 hover:scale-110"
        >
          <GraduationCap className="w-4 h-4" />
        </a>

        <a
          href="mailto:ajaybhaimuniya@gmail.com"
          aria-label="Send email"
          onMouseEnter={() => sound.playHover(3)}
          onClick={() => sound.playClick()}
          className="p-2 rounded-lg text-slate-400 hover:text-[var(--primary-color)] hover:bg-white/5 transition-all duration-300 hover:scale-110"
        >
          <Mail className="w-4 h-4" />
        </a>

        <div className="h-16 w-px bg-gradient-to-t from-transparent via-white/20 to-transparent" />
      </nav>

      {/* Right Telemetry Telemetry Metric Rail */}
      <aside
        aria-label="Hydrological and ML benchmark metrics"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-6 select-none"
      >
        <div className="h-14 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

        <div
          onMouseEnter={() => sound.playHover(1)}
          className="flex flex-col items-center justify-center cursor-default group"
        >
          <span
            className="font-mono text-xs font-bold text-[var(--primary-color)] tracking-tighter group-hover:scale-110 transition-transform"
            style={{ writingMode: 'vertical-rl' }}
          >
            0.91+
          </span>
          <span
            className="font-mono text-[9px] text-slate-500 tracking-widest mt-1.5"
            style={{ writingMode: 'vertical-rl' }}
          >
            NSE
          </span>
        </div>

        <div
          onMouseEnter={() => sound.playHover(2)}
          className="flex flex-col items-center justify-center cursor-default group"
        >
          <span
            className="font-mono text-xs font-bold text-[var(--primary-color)] tracking-tighter group-hover:scale-110 transition-transform"
            style={{ writingMode: 'vertical-rl' }}
          >
            1.14m
          </span>
          <span
            className="font-mono text-[9px] text-slate-500 tracking-widest mt-1.5"
            style={{ writingMode: 'vertical-rl' }}
          >
            RMSE
          </span>
        </div>

        <div
          onMouseEnter={() => sound.playHover(3)}
          className="flex flex-col items-center justify-center cursor-default group"
        >
          <span
            className="font-mono text-xs font-bold text-[var(--primary-color)] tracking-tighter group-hover:scale-110 transition-transform"
            style={{ writingMode: 'vertical-rl' }}
          >
            420+
          </span>
          <span
            className="font-mono text-[9px] text-slate-500 tracking-widest mt-1.5"
            style={{ writingMode: 'vertical-rl' }}
          >
            WELLS
          </span>
        </div>

        <div
          onMouseEnter={() => sound.playHover(4)}
          className="flex flex-col items-center justify-center cursor-default group"
        >
          <span
            className="font-mono text-xs font-bold text-[var(--primary-color)] tracking-tighter group-hover:scale-110 transition-transform"
            style={{ writingMode: 'vertical-rl' }}
          >
            SHAP
          </span>
          <span
            className="font-mono text-[9px] text-slate-500 tracking-widest mt-1.5"
            style={{ writingMode: 'vertical-rl' }}
          >
            XAI
          </span>
        </div>

        <div className="h-14 w-px bg-gradient-to-t from-transparent via-white/20 to-transparent" />
      </aside>
    </>
  );
};
