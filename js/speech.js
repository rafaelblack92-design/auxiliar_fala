/**
 * Motor de Áudio Neural (MP3 pré-gerados pt-BR-FranciscaNeural) +
 * Fallback Web Speech API + Efeitos Sonoros Web Audio API.
 *
 * Prioridade de reprodução:
 *  1. Áudio MP3 neural pré-gerado em ./audio/ (idêntico no Chrome, Safari iOS, Android e Edge,
 *     com controle de velocidade preservando o tom natural).
 *  2. Fallback automático para Web Speech API PT-BR se algum texto não estiver no manifest
 *     ou estiver offline sem ter sido salvo no cache ainda.
 */

const AUDIO_CACHE_NAME = 'som-e-hora-audio-v1';

const VOWELS = 'aeiouáéíóúâêôãõ';
const STRONG_ACCENT_RE = /[áéíóúâêô]/;
const TILDE_RE = /[ãõ]/;
const ANY_ACCENT_RE = /[áéíóúâêôãõ]/;

const CLOSED_ACCENT = { a: 'á', e: 'ê', i: 'í', o: 'ô', u: 'ú' };
const OPEN_ACCENT = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
const NASAL_ACCENT = { a: 'â', e: 'ê', i: 'í', o: 'ô', u: 'ú' };

export const OPEN_STRESS_WORDS = new Set([
  'floresta', 'bicicleta', 'atleta', 'bloco', 'flecha', 'completo', 'alegre',
  'troca', 'chinelo', 'escola', 'janela', 'filhote', 'colher', 'minhoca',
  'chiclete', 'biblioteca', 'prego', 'cobra', 'prova', 'terra', 'ferro', 'serra',
  'rosa', 'carroça', 'porta', 'corda', 'martelo', 'perna', 'cebola', 'leque',
  'poeta', 'pipoca', 'boneca', 'bola', 'velha', 'festa', 'perto', 'roda', 'nota',
  'sola', 'gola', 'cola', 'moda', 'bota', 'pedra', 'tela', 'vela', 'papel',
  'anel', 'pastel', 'caracol', 'girassol', 'futebol', 'pincel', 'sol', 'mel',
  'farol', 'hora', 'horta', 'gelo', 'cereja', 'beleza', 'natureza'
]);

export function normalizeAudioKey(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ');
}

export function findStressIndex(syllables) {
  const n = syllables.length;
  if (n <= 1) return 0;
  const lower = syllables.map((s) => s.toLowerCase());

  let idx = lower.findIndex((s) => STRONG_ACCENT_RE.test(s));
  if (idx !== -1) return idx;
  idx = lower.findIndex((s) => TILDE_RE.test(s));
  if (idx !== -1) return idx;

  const word = lower.join('');
  if (/(a|e|o|as|es|os|em|ens|am)$/.test(word)) return n - 2;
  return n - 1;
}

function accentNucleus(syl, open) {
  if (ANY_ACCENT_RE.test(syl)) return syl;
  const chars = [...syl];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (!'aeiou'.includes(ch)) continue;
    if (ch === 'u' && i > 0 && 'qg'.includes(chars[i - 1]) && i + 1 < chars.length && 'aeiou'.includes(chars[i + 1])) {
      continue;
    }
    const next = chars[i + 1] || '';
    const after = chars[i + 2];
    const isNasal = (next === 'm' || next === 'n') && (!after || !VOWELS.includes(after));
    const table = isNasal ? NASAL_ACCENT : open ? OPEN_ACCENT : CLOSED_ACCENT;
    chars[i] = table[ch] || ch;
    return chars.join('');
  }
  return syl;
}

function respellOnset(syl) {
  let s = syl;
  if (s.startsWith('ç')) s = 's' + s.slice(1);
  if (s.startsWith('ch')) s = 'x' + s.slice(2);
  if (s.startsWith('lh') || s.startsWith('nh')) {
    const base = s[0];
    const rest = s.slice(2);
    s = /^[iíî]/.test(rest) ? base + rest : base + 'i' + rest;
  }
  return s;
}

const ACRONYM_SAFE_MAP = {
  a: 'á', e: 'ê', o: 'ô',
  al: 'ál', an: 'ãn', en: 'êm', es: 'ês', ex: 'ês',
  com: 'côm', bus: 'bús',
  ba: 'bá', ca: 'cá', ma: 'má', na: 'ná', pa: 'pá', sa: 'sá', va: 'vá',
  ce: 'cê', de: 'dê', fe: 'fê', ge: 'gê', ne: 'nê', pe: 'pê', re: 'rê', se: 'sê',
  bi: 'bí', ci: 'cí', di: 'dí', fi: 'fí', gi: 'gí', li: 'lí', mi: 'mí',
  ni: 'ní', pi: 'pí', ri: 'rí', si: 'sí', ti: 'tí', vi: 'ví', xi: 'xí',
  co: 'cô', go: 'gô', ro: 'rô', to: 'tô'
};

export function toSpeakableSyllable(syl, ctx = {}) {
  const { stressed = true, isFinal = false, open = false } = ctx;
  let s = String(syl || '').trim().toLowerCase();
  if (!s) return '';

  if (stressed) {
    s = accentNucleus(s, open);
  } else if (isFinal) {
    s = s.replace(/o(s?)$/, 'u$1').replace(/e(s?)$/, 'i$1');
  }

  s = respellOnset(s);
  if (!stressed && ACRONYM_SAFE_MAP[s]) s = ACRONYM_SAFE_MAP[s];
  return s;
}

export function buildSyllableTokens(syllables, fullWord = '', override = null) {
  if (Array.isArray(override) && override.length === syllables.length) {
    return override.slice();
  }
  const word = (fullWord || syllables.join('')).toLowerCase();
  const stressIdx = findStressIndex(syllables);
  const open = OPEN_STRESS_WORDS.has(word);
  const last = syllables.length - 1;
  return syllables.map((syl, i) =>
    toSpeakableSyllable(syl, { stressed: i === stressIdx, isFinal: i === last, open })
  );
}

export function scorePortugueseVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  let score = 0;

  if (lang === 'pt-br' || lang === 'pt_br') score += 40;
  else if (lang.startsWith('pt')) score += 15;
  else return -1;

  if (/natural|neural|online/i.test(name)) score += 100;
  if (/francisca|thalita|antonio|antônio/i.test(name)) score += 25;
  if (/google/i.test(name)) score += 90;
  if (/enhanced|premium|siri/i.test(name)) score += 85;
  if (/luciana|fernanda|felipe/i.test(name)) score += 60;
  if (/microsoft\s+(maria|daniel|heloisa)/i.test(name) && !/natural|neural|online/i.test(name)) {
    score -= 25;
  }
  if (/espeak|eloquence/i.test(name)) score -= 40;
  return score;
}

class SpeechEngine {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.voices = [];
    this.ptVoices = [];
    this.selectedVoice = null;
    this.preferredVoiceUri = '';
    this.baseRate = 0.96;
    this.syllableMode = 'rhythm'; // 'rhythm' | 'syllable-voice'
    this.useNeuralAudio = true;
    this.praiseEnabled = true;
    this.muted = false;

    this.audioCtx = null;
    this.currentAudio = null;
    this.syllableTimerIds = [];
    this.playbackToken = 0;

    this.manifest = null;
    this.manifestReady = false;
    this.manifestCount = 0;

    if (this.supported) {
      this.loadVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => this.loadVoices());
    }
    if (typeof window !== 'undefined' && typeof fetch === 'function') {
      this.loadAudioManifest();
    }
  }

  async loadAudioManifest() {
    try {
      const res = await fetch('./audio/manifest.json');
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.words) {
        this.manifest = data;
        this.manifestReady = true;
        this.manifestCount =
          Object.keys(data.words || {}).length +
          Object.keys(data.phrases || {}).length +
          Object.keys(data.clock || {}).length +
          Object.keys(data.ui || {}).length;
      }
    } catch {
      // Sem manifest disponível: usa Web Speech API normalmente
    }
  }

  getAllManifestUrls() {
    if (!this.manifest) return [];
    return [
      ...Object.values(this.manifest.words || {}),
      ...Object.values(this.manifest.phrases || {}),
      ...Object.values(this.manifest.clock || {}),
      ...Object.values(this.manifest.ui || {})
    ].map((rel) => `./${rel}`);
  }

  async countCachedAudio() {
    if (typeof caches === 'undefined') return { cached: 0, total: this.manifestCount };
    const urls = this.getAllManifestUrls();
    if (!urls.length) return { cached: 0, total: 0 };
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const keys = await cache.keys();
      return { cached: Math.min(keys.length, urls.length), total: urls.length };
    } catch {
      return { cached: 0, total: urls.length };
    }
  }

  async prefetchAllAudio(onProgress) {
    if (typeof caches === 'undefined') {
      throw new Error('Cache offline não suportado neste navegador.');
    }
    if (!this.manifestReady) await this.loadAudioManifest();
    const urls = this.getAllManifestUrls();
    if (!urls.length) throw new Error('Manifesto de áudios não encontrado.');

    const cache = await caches.open(AUDIO_CACHE_NAME);
    let done = 0;
    let errors = 0;
    const batchSize = 6;

    for (let i = 0; i < urls.length; i += batchSize) {
      const slice = urls.slice(i, i + batchSize);
      await Promise.all(
        slice.map(async (url) => {
          try {
            const existing = await cache.match(url);
            if (!existing) {
              const res = await fetch(url);
              if (res.ok) await cache.put(url, res);
              else errors++;
            }
          } catch {
            errors++;
          } finally {
            done++;
          }
        })
      );
      if (onProgress) onProgress({ done, total: urls.length, errors });
    }
    return { done, total: urls.length, errors };
  }

  loadVoices() {
    if (!this.supported) return;
    const all = window.speechSynthesis.getVoices();
    if (!all.length) return;
    this.voices = all;

    const ptRanked = all
      .filter((v) => v.lang && v.lang.toLowerCase().startsWith('pt'))
      .map((voice) => ({ voice, score: scorePortugueseVoice(voice) }))
      .sort((a, b) => b.score - a.score)
      .map((item) => item.voice);

    this.ptVoices = ptRanked;

    if (this.preferredVoiceUri) {
      const saved = ptRanked.find((v) => v.voiceURI === this.preferredVoiceUri || v.name === this.preferredVoiceUri);
      if (saved) {
        this.selectedVoice = saved;
        return;
      }
    }
    this.selectedVoice = ptRanked[0] || null;
  }

  getPortugueseVoices() {
    if (!this.ptVoices.length) this.loadVoices();
    return this.ptVoices;
  }

  setPreferredVoice(voiceUri) {
    this.preferredVoiceUri = voiceUri || '';
    this.loadVoices();
  }

  setSyllableMode(mode) {
    this.syllableMode = mode === 'syllable-voice' ? 'syllable-voice' : 'rhythm';
  }

  setUseNeuralAudio(enabled) {
    this.useNeuralAudio = enabled !== false;
  }

  setPraiseEnabled(enabled) {
    this.praiseEnabled = enabled !== false;
  }

  hasPortugueseVoice() {
    return Boolean(this.selectedVoice);
  }

  isLegacyRoboticVoice() {
    if (this.useNeuralAudio && this.manifestReady) return false;
    if (!this.selectedVoice) return false;
    const n = this.selectedVoice.name || '';
    return /microsoft\s+(maria|daniel)/i.test(n) && !/natural|neural|online/i.test(n);
  }

  setBaseRate(rate) {
    this.baseRate = Math.min(1.15, Math.max(0.75, Number(rate) || 0.96));
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) this.stop();
  }

  stop() {
    this.playbackToken += 1;
    this.syllableTimerIds.forEach((id) => clearTimeout(id));
    this.syllableTimerIds = [];
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
      } catch {
        // ignora
      }
      this.currentAudio = null;
    }
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignora
      }
    }
  }

  lookupNeuralUrl(text) {
    if (!this.useNeuralAudio || !this.manifest) return null;
    const key = normalizeAudioKey(text);
    const rel = this.manifest.words?.[key] || this.manifest.phrases?.[key];
    return rel ? `./${rel}` : null;
  }

  /**
   * Reproduz um MP3 neural respeitando o token de cancelamento e preservando o tom.
   * Retorna false via callback onFail se não conseguir tocar (aciona fallback TTS).
   */
  playAudioUrl(url, { rate = 1.0, token = this.playbackToken, onEnd = null, onFail = null } = {}) {
    if (this.muted || token !== this.playbackToken) {
      if (onEnd) onEnd();
      return;
    }
    const audio = new Audio(url);
    audio.preload = 'auto';
    audio.preservesPitch = true;
    if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;
    audio.playbackRate = Math.min(1.25, Math.max(0.68, rate));
    this.currentAudio = audio;

    let finished = false;
    const cleanup = () => {
      if (this.currentAudio === audio) this.currentAudio = null;
      audio.onended = null;
      audio.onerror = null;
    };

    audio.onended = () => {
      if (finished) return;
      finished = true;
      cleanup();
      if (token === this.playbackToken && onEnd) onEnd();
    };

    audio.onerror = () => {
      if (finished) return;
      finished = true;
      cleanup();
      if (token === this.playbackToken) {
        if (onFail) onFail();
        else if (onEnd) onEnd();
      }
    };

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (finished) return;
        finished = true;
        cleanup();
        if (token === this.playbackToken) {
          if (onFail) onFail();
          else if (onEnd) onEnd();
        }
      });
    }
  }

  playAudioSequence(urls, { rate = 1.0, gapMs = 45, onEnd = null, onFail = null } = {}) {
    if (this.muted || !urls.length) {
      if (onEnd) onEnd();
      return;
    }
    this.stop();
    const token = this.playbackToken;

    const playNext = (idx) => {
      if (token !== this.playbackToken) return;
      if (idx >= urls.length) {
        if (onEnd) onEnd();
        return;
      }
      this.playAudioUrl(urls[idx], {
        rate,
        token,
        onEnd: () => {
          if (token !== this.playbackToken) return;
          if (idx + 1 >= urls.length) {
            if (onEnd) onEnd();
            return;
          }
          const id = setTimeout(() => playNext(idx + 1), gapMs);
          this.syllableTimerIds.push(id);
        },
        onFail
      });
    };

    playNext(0);
  }

  formatUtteranceText(text) {
    const clean = String(text || '').trim();
    if (!clean) return '';
    return /[.!?]$/.test(clean) ? clean : `${clean}.`;
  }

  speakWithBrowserTts(text, { slow = false, rate = null, token = this.playbackToken, onEnd = null } = {}) {
    if (this.muted || !text || !this.supported || token !== this.playbackToken) {
      if (onEnd) onEnd();
      return;
    }
    if (!this.selectedVoice) this.loadVoices();

    const utterance = new SpeechSynthesisUtterance(this.formatUtteranceText(text));
    utterance.lang = this.selectedVoice?.lang || 'pt-BR';
    if (this.selectedVoice) utterance.voice = this.selectedVoice;
    utterance.rate = rate ?? (slow ? Math.max(0.74, Number((this.baseRate * 0.8).toFixed(2))) : this.baseRate);
    utterance.pitch = 1.0;

    if (onEnd) {
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (token === this.playbackToken) onEnd();
      };
      utterance.onend = done;
      utterance.onerror = done;
    }

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      if (onEnd) onEnd();
    }
  }

  speak(text, { slow = false, rate = null, onEnd = null } = {}) {
    if (this.muted || !text) {
      if (onEnd) onEnd();
      return;
    }
    this.stop();
    const token = this.playbackToken;

    const neuralUrl = this.lookupNeuralUrl(text);
    if (neuralUrl) {
      const mp3Rate = rate ?? (slow ? Math.max(0.74, Number((this.baseRate * 0.78).toFixed(2))) : this.baseRate);
      this.playAudioUrl(neuralUrl, {
        rate: mp3Rate,
        token,
        onEnd,
        onFail: () => this.speakWithBrowserTts(text, { slow, rate, token, onEnd })
      });
      return;
    }

    this.speakWithBrowserTts(text, { slow, rate, token, onEnd });
  }

  /**
   * Narra qualquer horário (12h ou 24h) combinando as peças neurais da Francisca!
   */
  speakClock(hour, minute, { is24h = false, fallbackText = '', onEnd = null } = {}) {
    if (this.muted) {
      if (onEnd) onEnd();
      return;
    }

    if (this.useNeuralAudio && this.manifest?.clock) {
      const c = this.manifest.clock;
      const urls = [];
      const h24 = ((hour % 24) + 24) % 24;
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;

      if (is24h) {
        const hRel = c[`h-${h24}`];
        if (hRel) urls.push(`./${hRel}`);
        if (!(minute === 0 && (h24 === 0 || h24 === 12))) {
          const mRel = c[`m-${minute}`];
          if (mRel) urls.push(`./${mRel}`);
        }
      } else {
        const hKey = h12 === 12 ? 'h-12-horas' : `h-${h12}`;
        const hRel = c[hKey];
        if (hRel) urls.push(`./${hRel}`);
        const mKey = minute === 30 ? 'm-meia' : `m-${minute}`;
        const mRel = c[mKey];
        if (mRel) urls.push(`./${mRel}`);
      }

      if (urls.length) {
        this.playAudioSequence(urls, {
          rate: this.baseRate,
          gapMs: 35,
          onEnd,
          onFail: () => {
            if (fallbackText) this.speak(fallbackText, { onEnd });
            else if (onEnd) onEnd();
          }
        });
        return;
      }
    }

    if (fallbackText) this.speak(fallbackText, { onEnd });
    else if (onEnd) onEnd();
  }

  /**
   * Toca uma frase de interface ou instrução pré-gravada (manifest.ui).
   */
  speakUi(uiKey, fallbackText = '', { onEnd = null } = {}) {
    if (this.muted) {
      if (onEnd) onEnd();
      return;
    }
    this.stop();
    const token = this.playbackToken;
    const rel = this.useNeuralAudio ? this.manifest?.ui?.[uiKey] : null;
    if (rel) {
      this.playAudioUrl(`./${rel}`, {
        rate: this.baseRate,
        token,
        onEnd,
        onFail: () => {
          if (fallbackText) this.speakWithBrowserTts(fallbackText, { token, onEnd });
          else if (onEnd) onEnd();
        }
      });
      return;
    }
    if (fallbackText) this.speakWithBrowserTts(fallbackText, { token, onEnd });
    else if (onEnd) onEnd();
  }

  /**
   * Som de acerto + elogio curto aleatório com a voz neural da Francisca.
   */
  playPraise() {
    this.playSuccess();
    if (!this.praiseEnabled || this.muted) return;
    const idx = Math.floor(Math.random() * 6) + 1;
    const key = `ok-${idx}`;
    const rel = this.useNeuralAudio ? this.manifest?.ui?.[key] : null;
    if (!rel) return;

    const token = this.playbackToken;
    const id = setTimeout(() => {
      if (token !== this.playbackToken || this.muted) return;
      this.playAudioUrl(`./${rel}`, { rate: 1.0, token });
    }, 260);
    this.syllableTimerIds.push(id);
  }

  /**
   * Ritmo das sílabas:
   *  - Padrão ('rhythm'): Francisca fala a palavra inteira devagar (MP3 neural) ->
   *    palmas musicais com batida destacada na sílaba tônica -> Francisca repete normal!
   */
  speakSyllables(syllables, onStep, onComplete, fullWord = '', speakOverride = null) {
    this.stop();
    if (!syllables || !syllables.length) {
      if (onComplete) onComplete();
      return;
    }

    const token = this.playbackToken;
    const word = fullWord || syllables.join('');
    const stressIdx = findStressIndex(syllables);

    const runClapSequence = (afterClaps) => {
      const stepDelay = 560;
      syllables.forEach((_, idx) => {
        const id = setTimeout(() => {
          if (token !== this.playbackToken) return;
          this.playClap(idx === stressIdx);
          if (onStep) onStep(idx);
        }, idx * stepDelay);
        this.syllableTimerIds.push(id);
      });

      const endId = setTimeout(() => {
        if (token !== this.playbackToken) return;
        if (onStep) onStep(-1);
        if (afterClaps) afterClaps();
      }, syllables.length * stepDelay + 180);
      this.syllableTimerIds.push(endId);
    };

    if (this.syllableMode !== 'syllable-voice' || this.muted) {
      if (this.muted) {
        runClapSequence(onComplete);
        return;
      }

      let startedClaps = false;
      const startClaps = () => {
        if (startedClaps || token !== this.playbackToken) return;
        startedClaps = true;
        clearTimeout(guardFirst);
        const pauseId = setTimeout(() => {
          if (token !== this.playbackToken) return;
          runClapSequence(() => {
            const repeatId = setTimeout(() => {
              if (token !== this.playbackToken) return;
              this.speak(word, { slow: false, onEnd: onComplete });
            }, 220);
            this.syllableTimerIds.push(repeatId);
          });
        }, 260);
        this.syllableTimerIds.push(pauseId);
      };

      const guardFirst = setTimeout(startClaps, 2600);
      this.syllableTimerIds.push(guardFirst);

      // Usa a mesma prioridade neural da Francisca (sem resetar playbackToken!)
      const neuralUrl = this.lookupNeuralUrl(word);
      if (neuralUrl) {
        this.playAudioUrl(neuralUrl, {
          rate: Math.max(0.74, Number((this.baseRate * 0.78).toFixed(2))),
          token,
          onEnd: startClaps,
          onFail: () => this.speakWithBrowserTts(word, { slow: true, token, onEnd: startClaps })
        });
      } else {
        this.speakWithBrowserTts(word, { slow: true, token, onEnd: startClaps });
      }
      return;
    }

    // Modo experimental opcional: voz sílaba por sílaba via TTS do navegador
    const spokenTokens = buildSyllableTokens(syllables, word, speakOverride);
    if (!this.selectedVoice) this.loadVoices();

    const speakIndex = (idx) => {
      if (token !== this.playbackToken) return;
      if (idx >= syllables.length) {
        if (onStep) onStep(-1);
        const finishDelay = setTimeout(() => {
          if (token !== this.playbackToken) return;
          this.speak(word, { slow: false, onEnd: onComplete });
        }, 280);
        this.syllableTimerIds.push(finishDelay);
        return;
      }

      this.playClap(idx === stressIdx);
      if (onStep) onStep(idx);

      const u = new SpeechSynthesisUtterance(spokenTokens[idx]);
      u.lang = this.selectedVoice?.lang || 'pt-BR';
      if (this.selectedVoice) u.voice = this.selectedVoice;
      u.rate = 0.84;
      u.pitch = 1.0;

      let advanced = false;
      const advance = () => {
        if (advanced || token !== this.playbackToken) return;
        advanced = true;
        clearTimeout(guardTimer);
        const pauseId = setTimeout(() => speakIndex(idx + 1), 220);
        this.syllableTimerIds.push(pauseId);
      };

      const guardTimer = setTimeout(advance, 1350);
      this.syllableTimerIds.push(guardTimer);
      u.onend = advance;
      u.onerror = advance;

      try {
        window.speechSynthesis.speak(u);
      } catch {
        advance();
      }
    };

    speakIndex(0);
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

  playClap(stressed = false) {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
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
    filter.frequency.value = stressed ? 1350 : 1000;
    filter.Q.value = 1.3;

    const gain = ctx.createGain();
    gain.gain.value = stressed ? 0.28 : 0.17;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    this.playTone(stressed ? 587.33 : 392.0, stressed ? 0.14 : 0.1, 'triangle', stressed ? 0.13 : 0.07, 0);
  }
}

export const speech = new SpeechEngine();
