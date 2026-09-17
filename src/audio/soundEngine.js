/**
 * Procedural Web Audio Engine for Ajay Muniya's Portfolio
 * Inspired by khaledoghli.com sound design
 * 100% synthesized in real-time - Zero external audio file dependencies
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.masterGain = null;
    this.compressor = null;
    this.ambientNodes = null;
    this.isAmbientPlaying = false;
    this.activeTheme = 'hydro'; // 'hydro' | 'cyber' | 'solar'
    this.listeners = new Set();

    // Check localStorage
    if (typeof window !== 'undefined') {
      const storedMute = localStorage.getItem('am_sound_muted');
      this.isMuted = storedMute === 'true';
    }
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master dynamics compressor to ensure smooth acoustic warmth
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(30, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(10, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.7, this.ctx.currentTime);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      if (!this.isMuted) {
        this.startAmbient();
      }
    } catch (e) {
      console.warn('Web Audio API not supported or user blocked audio context', e);
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify() {
    this.listeners.forEach((cb) => cb({ isMuted: this.isMuted, theme: this.activeTheme }));
  }

  setTheme(theme) {
    if (this.activeTheme === theme) return;
    this.activeTheme = theme;
    this.playThemeTransition(theme);
    this.notify();
  }

  toggleMute() {
    this.init();
    this.isMuted = !this.isMuted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('am_sound_muted', this.isMuted ? 'true' : 'false');
    }

    if (this.masterGain && this.ctx) {
      const t = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(t);
      if (this.isMuted) {
        this.masterGain.gain.setTargetAtTime(0, t, 0.05);
        this.stopAmbient();
      } else {
        this.masterGain.gain.setTargetAtTime(0.7, t, 0.05);
        this.startAmbient();
        this.playClick();
      }
    }

    this.notify();
    return this.isMuted;
  }

  /**
   * Generative Ambient Hydro-Subsurface Bed
   * Creates a deep, serene subharmonic resonant drone
   */
  startAmbient() {
    if (this.isMuted || !this.ctx || this.isAmbientPlaying) return;

    try {
      const t = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const ambientGain = this.ctx.createGain();

      // Theme-specific ambient tuning
      let freq1 = 55; // Sub-bass A1
      let freq2 = 110;
      let filterFreq = 350;

      if (this.activeTheme === 'cyber') {
        freq1 = 65.4; // C2
        freq2 = 130.8;
        filterFreq = 450;
      } else if (this.activeTheme === 'solar') {
        freq1 = 73.4; // D2
        freq2 = 146.8;
        filterFreq = 400;
      }

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq1, t);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq2 + 0.35, t); // Slight detune for spatial richness

      // Gentle LFO filter modulation (simulates underground hydrostatic pulse)
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08, t);
      lfoGain.gain.setValueAtTime(120, t);
      lfo.connect(lfoGain);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, t);
      filter.Q.setValueAtTime(2.5, t);
      lfoGain.connect(filter.frequency);

      ambientGain.gain.setValueAtTime(0.0001, t);
      ambientGain.gain.linearRampToValueAtTime(0.035, t + 3.0); // Gentle fade-in

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(this.compressor);

      osc1.start(t);
      osc2.start(t);
      lfo.start(t);

      this.ambientNodes = { osc1, osc2, lfo, ambientGain };
      this.isAmbientPlaying = true;
    } catch (e) {
      console.warn('Ambient drone initialization notice:', e);
    }
  }

  stopAmbient() {
    if (!this.ambientNodes || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      this.ambientNodes.ambientGain.gain.setTargetAtTime(0.0001, t, 0.4);
      setTimeout(() => {
        try {
          this.ambientNodes?.osc1?.stop();
          this.ambientNodes?.osc2?.stop();
          this.ambientNodes?.lfo?.stop();
        } catch (_) {}
        this.ambientNodes = null;
        this.isAmbientPlaying = false;
      }, 500);
    } catch (_) {
      this.ambientNodes = null;
      this.isAmbientPlaying = false;
    }
  }

  /**
   * Tactile High-End UI Click
   */
  playClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    let startFreq = 820;
    let endFreq = 220;

    if (this.activeTheme === 'cyber') {
      startFreq = 980;
      endFreq = 280;
      osc.type = 'triangle';
    } else if (this.activeTheme === 'solar') {
      startFreq = 740;
      endFreq = 240;
      osc.type = 'sine';
    } else {
      osc.type = 'sine';
    }

    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.045);

    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);

    osc.connect(gain);
    gain.connect(this.compressor);

    osc.start(t);
    osc.stop(t + 0.05);
  }

  /**
   * Subtle Micro Hover Pip
   */
  playHover(variation = 0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = this.activeTheme === 'cyber' ? 780 : this.activeTheme === 'solar' ? 620 : 680;
    const freq = baseFreq + (variation * 40);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.08, t + 0.025);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

    osc.connect(gain);
    gain.connect(this.compressor);

    osc.start(t);
    osc.stop(t + 0.038);
  }

  /**
   * Resonant Wavelet Frequency Tone
   * Used when scrubbing through multiscale wavelet decomposition (A2, D2, D1)
   */
  playWaveletTone(scale = 1, factor = 0.5) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Scale 0: A2 approximation (low frequency trend 140Hz - 220Hz)
    // Scale 1: D2 intermediate detail (350Hz - 550Hz)
    // Scale 2: D1 high-frequency pumping / noise (800Hz - 1400Hz)
    const baseFreqs = [180, 440, 960];
    const targetFreq = (baseFreqs[scale] || 440) * (0.8 + factor * 0.4);

    osc.type = scale === 2 ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(targetFreq, t);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(targetFreq, t);
    filter.Q.setValueAtTime(4.0, t);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(t);
    osc.stop(t + 0.13);
  }

  /**
   * SHAP Feature Slider Tone
   */
  playShapAdjust(valuePercent = 0.5) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const freq = 320 + valuePercent * 480;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.compressor);

    osc.start(t);
    osc.stop(t + 0.065);
  }

  /**
   * Sonar Telemetry Ping (Geospatial scan effect)
   */
  playSonar() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, t);
    osc.frequency.exponentialRampToValueAtTime(440, t + 0.28);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);

    osc.connect(gain);
    gain.connect(this.compressor);

    osc.start(t);
    osc.stop(t + 0.31);
  }

  /**
   * Theme Transition Arpeggio
   */
  playThemeTransition(theme) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    // Chords tailored to each theme
    let chords = [311.13, 415.30, 466.16]; // Hydro: Eb4, Ab4, Bb4
    if (theme === 'cyber') {
      chords = [293.66, 392.00, 440.00]; // Cyber: D4, G4, A4
    } else if (theme === 'solar') {
      chords = [369.99, 466.16, 554.37]; // Solar: F#4, A#4, C#5
    }

    const t = this.ctx.currentTime;
    chords.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + idx * 0.05);

      gain.gain.setValueAtTime(0, t);
      gain.gain.setValueAtTime(0.12, t + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.05 + 0.25);

      osc.connect(gain);
      gain.connect(this.compressor);

      osc.start(t + idx * 0.05);
      osc.stop(t + idx * 0.05 + 0.26);
    });

    // Reset ambient drone with new theme frequencies if playing
    if (this.isAmbientPlaying) {
      this.stopAmbient();
      setTimeout(() => this.startAmbient(), 300);
    }
  }
}

export const sound = new SoundEngine();
