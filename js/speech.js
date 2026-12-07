/**
 * Motor de Áudio e Síntese de Voz (PT-BR) + Efeitos Sonoros via Web Audio API.
 * - Funciona 100% offline usando vozes nativas do dispositivo (Web Speech API).
 * - Suporta leitura normal, devagar (0.65x) e silabada com batida rítmica.
 * - Efeitos suaves (acerto, tentativa, palma de sílaba, tique do relógio) sem arquivos MP3 externos.
 */

class SpeechEngine {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.voices = [];
    this.selectedVoice = null;
    this.baseRate = 0.92;
    this.muted = false;
    this.audioCtx = null;
    this.syllableTimerIds = [];

    if (this.supported) {
      this.loadVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => this.loadVoices());
    }
  }

  loadVoices() {
    if (!this.supported) return;
    const all = window.speechSynthesis.getVoices();
    if (!all.length) return;
    this.voices = all;

    // Prioriza vozes pt-BR de maior qualidade (Google / Microsoft / Luciana / Maria / Francisca)
    const ptBR = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('pt-br'));
    const ptAny = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('pt'));
    const pool = ptBR.length ? ptBR : ptAny;

    if (pool.length) {
      this.selectedVoice =
        pool.find((v) => /google|natural|neural|luciana|francisca|maria/i.test(v.name)) ||
        pool[0];
    }
  }

  hasPortugueseVoice() {
    return Boolean(this.selectedVoice);
  }

  setBaseRate(rate) {
    this.baseRate = Math.min(1.15, Math.max(0.55, Number(rate) || 0.92));
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) this.stop();
  }

  stop() {
    this.syllableTimerIds.forEach((id) => clearTimeout(id));
    this.syllableTimerIds = [];
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignora erro intermitente em alguns navegadores móveis
      }
    }
  }

  speak(text, { slow = false, rate = null, onEnd = null } = {}) {
    if (this.muted || !text) {
      if (onEnd) onEnd();
      return;
    }
    this.stop();

    if (!this.supported) {
      if (onEnd) onEnd();
      return;
    }

    if (!this.selectedVoice) this.loadVoices();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    if (this.selectedVoice) utterance.voice = this.selectedVoice;
    utterance.rate = rate ?? (slow ? Math.max(0.55, this.baseRate * 0.68) : this.baseRate);
    utterance.pitch = 1.03;

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      if (onEnd) onEnd();
    }
  }

  /**
   * Lê uma palavra sílaba por sílaba com batida de palma suave e callback visual
   * para destacar cada sílaba sincronizada na tela.
   */
  speakSyllables(syllables, onStep, onComplete) {
    this.stop();
    if (!syllables || !syllables.length) {
      if (onComplete) onComplete();
      return;
    }

    const stepDelay = 680;
    syllables.forEach((syl, idx) => {
      const id = setTimeout(() => {
        this.playClap();
        if (onStep) onStep(idx);
        if (!this.muted && this.supported) {
          if (!this.selectedVoice) this.loadVoices();
          const u = new SpeechSynthesisUtterance(syl);
          u.lang = 'pt-BR';
          if (this.selectedVoice) u.voice = this.selectedVoice;
          u.rate = 0.78;
          u.pitch = 1.05;
          try {
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(u);
          } catch {
            // Sem impacto crítico
          }
        }
      }, idx * stepDelay);
      this.syllableTimerIds.push(id);
    });

    const endId = setTimeout(() => {
      if (onStep) onStep(-1);
      if (onComplete) onComplete();
    }, syllables.length * stepDelay + 250);
    this.syllableTimerIds.push(endId);
  }

  ensureAudioContext() {
    if (this.muted) return null;
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  playSuccess() {
    this.playTone(523.25, 0.13, 'triangle', 0.14, 0);
    this.playTone(659.25, 0.13, 'triangle', 0.14, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.16, 0.18);
  }

  playGentleHint() {
    this.playTone(349.23, 0.14, 'sine', 0.1, 0);
    this.playTone(311.13, 0.18, 'sine', 0.09, 0.11);
  }

  playTick() {
    this.playTone(900, 0.035, 'triangle', 0.06, 0);
  }

  playCut() {
    this.playTone(640, 0.05, 'sine', 0.08, 0);
  }

  playClap() {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    // Estalo rítmico suave de palma pedagógica
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.value = 0.22;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }
}

export const speech = new SpeechEngine();
