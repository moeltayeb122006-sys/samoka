/**
 * =====================================================================
 *  HYBRID ROMANTIC AUDIO ENGINE
 *  - Plays real audio files (.mp3/.wav/.ogg) if track.src is provided
 *  - Plays soft Web Audio API music-box melodies if demoSynth is used
 * =====================================================================
 */

class LovelyAudioEngine {
  constructor() {
    this.audioEl = new Audio();
    this.audioEl.preload = "metadata";
    this.volume = 0.7;
    this.audioEl.volume = this.volume;

    this.mode = "synth"; // "file" | "synth"
    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = 42;
    this.activeMelodyKey = "melody1";

    this.ctx = null;
    this.masterGain = null;
    this.stepTimer = null;
    this.progressTimer = null;
    this.stepIndex = 0;

    this.onTimeUpdate = null;
    this.onEnded = null;
    this.onStateChange = null;

    this.melodies = {
      melody1: {
        bpm: 84,
        notes: [
          [523.25, 659.25], [587.33, 698.46], [659.25, 783.99], [783.99, 987.77],
          [659.25, 880.0], [587.33, 783.99], [523.25, 659.25], [493.88, 587.33],
          [440.0, 523.25], [493.88, 587.33], [523.25, 659.25], [659.25, 783.99],
          [587.33, 698.46], [523.25, 659.25], [493.88, 587.33], [523.25, 659.25]
        ]
      },
      melody2: {
        bpm: 76,
        notes: [
          [392.0, 493.88], [440.0, 523.25], [493.88, 587.33], [587.33, 739.99],
          [523.25, 659.25], [493.88, 587.33], [440.0, 523.25], [392.0, 493.88],
          [329.63, 440.0], [392.0, 493.88], [440.0, 523.25], [493.88, 659.25],
          [440.0, 523.25], [392.0, 493.88], [329.63, 440.0], [392.0, 493.88]
        ]
      },
      melody3: {
        bpm: 72,
        notes: [
          [349.23, 523.25], [440.0, 587.33], [523.25, 659.25], [659.25, 783.99],
          [587.33, 698.46], [523.25, 659.25], [440.0, 523.25], [392.0, 493.88],
          [349.23, 440.0], [392.0, 493.88], [440.0, 523.25], [523.25, 659.25],
          [493.88, 587.33], [440.0, 523.25], [392.0, 493.88], [349.23, 523.25]
        ]
      }
    };

    this.audioEl.addEventListener("timeupdate", () => {
      if (this.mode !== "file") return;
      this.currentTime = this.audioEl.currentTime || 0;
      this.duration = Number.isFinite(this.audioEl.duration) ? this.audioEl.duration : 0;
      if (this.onTimeUpdate) this.onTimeUpdate(this.currentTime, this.duration);
    });

    this.audioEl.addEventListener("ended", () => {
      if (this.mode !== "file") return;
      this.isPlaying = false;
      if (this.onStateChange) this.onStateChange(false);
      if (this.onEnded) this.onEnded();
    });

    this.audioEl.addEventListener("error", () => {
      // Fallback smoothly to romantic synth if local MP3 path doesn't exist yet
      if (this.mode === "file") {
        this.mode = "synth";
        this.duration = 42;
        if (this.isPlaying) {
          this._startSynthLoop();
        }
      }
    });
  }

  loadTrack(track, autoPlay = false) {
    this.pause();
    this.currentTime = 0;
    this.stepIndex = 0;
    this.activeMelodyKey = track.demoSynth || "melody1";

    if (track.src && track.src.trim() !== "") {
      this.mode = "file";
      this.audioEl.src = track.src;
      this.audioEl.load();
      this.duration = 0;
    } else {
      this.mode = "synth";
      this.audioEl.removeAttribute("src");
      this.duration = 42;
    }

    if (this.onTimeUpdate) this.onTimeUpdate(0, this.duration);
    if (autoPlay) {
      this.play();
    }
  }

  play() {
    if (this.mode === "file") {
      this.isPlaying = true;
      this.audioEl.play().catch(() => {
        // If browser blocks or file missing, fallback to synth
        this.mode = "synth";
        this.duration = 42;
        this._startSynthLoop();
      });
    } else {
      this.isPlaying = true;
      this._startSynthLoop();
    }
    if (this.onStateChange) this.onStateChange(true);
  }

  pause() {
    this.isPlaying = false;
    this.audioEl.pause();
    this._stopSynthLoop();
    if (this.onStateChange) this.onStateChange(false);
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  seekPercent(percent) {
    const ratio = Math.max(0, Math.min(1, percent / 100));
    if (this.mode === "file" && this.audioEl.duration) {
      this.audioEl.currentTime = ratio * this.audioEl.duration;
    } else {
      this.currentTime = ratio * this.duration;
      if (this.onTimeUpdate) this.onTimeUpdate(this.currentTime, this.duration);
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val)));
    this.audioEl.volume = this.volume;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.25, this.ctx.currentTime, 0.05);
    }
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  _playChord(freqs) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.35 : 0.18, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 1.2);
    });
  }

  _startSynthLoop() {
    this._stopSynthLoop();
    this._ensureContext();

    const melody = this.melodies[this.activeMelodyKey] || this.melodies.melody1;
    const stepMs = Math.round((60 / melody.bpm) * 1000);

    const triggerStep = () => {
      if (!this.isPlaying) return;
      const chord = melody.notes[this.stepIndex % melody.notes.length];
      this._playChord(chord);
      this.stepIndex += 1;
    };

    triggerStep();
    this.stepTimer = setInterval(triggerStep, stepMs);

    this.progressTimer = setInterval(() => {
      if (!this.isPlaying) return;
      this.currentTime += 0.25;
      if (this.currentTime >= this.duration) {
        this.currentTime = 0;
        this.pause();
        if (this.onEnded) this.onEnded();
        return;
      }
      if (this.onTimeUpdate) this.onTimeUpdate(this.currentTime, this.duration);
    }, 250);
  }

  _stopSynthLoop() {
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }
}

window.LovelyAudioEngine = LovelyAudioEngine;
