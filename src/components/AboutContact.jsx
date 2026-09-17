import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, GraduationCap, MapPin, Mail, Award, Download } from 'lucide-react';

export const AboutContact = ({ onOpenProposal }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    sound.playSonar();
    confetti({
      particleCount: 65,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00f2fe', '#05d5aa', '#fbbf24', '#ffffff'],
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Academic Credentials & Supervision */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-mono text-[var(--primary-color)]">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>RESEARCHER PROFILE & AFFILIATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Ajay Muniya
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Master of Engineering (M.E.) candidate in Software Engineering at the Department of Computer Science and Engineering, <strong>L.D. College of Engineering</strong>, affiliated with <strong>Gujarat Technological University (GTU)</strong>, Ahmedabad, India.
          </p>

          {/* Institutional Dossier */}
          <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-4 font-mono text-xs">
            <div className="flex items-start gap-3 pb-3 border-b border-white/5">
              <Award className="w-4 h-4 text-[var(--primary-color)] shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-500 block text-[10px]">INTERNAL GUIDE:</span>
                <span className="text-slate-200 font-semibold">Prof. Tushar Champaneria</span>
                <p className="text-slate-400 text-[11px]">Assistant Professor, Dept. of Computer Science & Engineering</p>
              </div>
            </div>

            <div className="flex items-start gap-3 pb-3 border-b border-white/5">
              <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-500 block text-[10px]">INDUSTRY / DOMAIN EXPERT:</span>
                <span className="text-slate-200 font-semibold">Akash Singh</span>
                <p className="text-slate-400 text-[11px]">M.Sc. Geology, Senior Geologist</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-500 block text-[10px]">INSTITUTION & LOCATION:</span>
                <span className="text-slate-200 font-semibold">L.D. College of Engineering</span>
                <p className="text-slate-400 text-[11px]">Ahmedabad, Gujarat, India • Academic Year 2026–2027</p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => {
                sound.playClick();
                onOpenProposal();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-200 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-[var(--primary-color)]" />
              <span>Full Proposal Documentation</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry Form */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl glass-panel-glow border border-white/15 relative">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <div>
              <h3 className="text-lg font-display font-bold text-white">
                Connect & Research Collaboration
              </h3>
              <p className="text-xs font-mono text-slate-400">
                Inquiries regarding hydrological modeling, dataset benchmarks, or AI research.
              </p>
            </div>
            <Mail className="w-5 h-5 text-[var(--primary-color)]" />
          </div>

          {isSubmitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-display font-bold text-white">
                Message Dispatched!
              </h4>
              <p className="text-xs font-mono text-slate-400 max-w-xs">
                Thank you. Your inquiry has been routed to Ajay Muniya's research desk.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-slate-300 block mb-1.5">Full Name / Institution:</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Dr. Jane Doe / Hydro AI Lab"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900/90 border border-white/10 focus:border-[var(--primary-color)] text-white outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1.5">Email Address:</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="researcher@university.edu"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900/90 border border-white/10 focus:border-[var(--primary-color)] text-white outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1.5">Research Inquiry or Message:</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Discussing causal wavelet decomposition, Indian aquifer datasets, or collaborative publications..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-900/90 border border-white/10 focus:border-[var(--primary-color)] text-white outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                onMouseEnter={() => sound.playHover(0)}
                className="w-full py-3.5 rounded-xl bg-[var(--primary-color)] text-dark-950 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-[0_0_24px_var(--primary-glow)] transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Transmit Inquiry</span>
              </button>
            </form>
          )}

          <div className="mt-8 pt-4 border-t border-white/5 text-[11px] font-mono text-slate-500 text-center">
            Zero telemetry tracking • Open research initiative • Ready for Vercel
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          © 2026 Ajay Muniya. Gujarat Technological University / L.D. College of Engineering.
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:text-slate-300 transition-colors">Vercel Ready</span>
          <span>•</span>
          <span className="hover:text-slate-300 transition-colors">Procedural WebAudio</span>
          <span>•</span>
          <span className="text-[var(--primary-color)]">Audio Synthesis Active</span>
        </div>
      </footer>
    </section>
  );
};
