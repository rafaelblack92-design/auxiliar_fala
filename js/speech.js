/**
 * Motor de Áudio e Síntese de Voz (PT-BR) + Efeitos Sonoros via Web Audio API.
 *
 * Pronúncia de sílabas isoladas (v3):
 *  - Nenhum narrador consegue ler sozinha uma sílaba que começa com LH ou NH
 *    (em português nenhuma palavra começa assim), então ele SOLETRA as letras
 *    ("lho" -> "L-H-Ó"). Por isso reescrevemos o som:
 *      LH -> "li" + vogal  (lho -> "liu", lha -> "lia")
 *      NH -> "ni" + vogal  (nho -> "niu", nha -> "nia")
 *      CH -> "x"           (cho -> "xu", cha -> "xa")
 *      Ç  -> "s"           (ça -> "sa")
 *  - Só a SÍLABA TÔNICA (a mais forte da palavra) recebe acento.
 *    As fracas ficam como se fala no Brasil: final "o" soa "u" e final "e" soa "i"
 *    (pi-ô-liu, bi-xu, lan-xi, sim-plis).
 *  - Vogal tônica aberta (é/ó) ou fechada (ê/ô) vem da lista OPEN_STRESS_WORDS.
 *  - Qualquer palavra pode ter um campo "speak" no banco de dados com a
 *    pronúncia exata de cada sílaba, que tem prioridade sobre as regras.
 */

const VOWELS = 'aeiouáéíóúâêôãõ';
const STRONG_ACCENT_RE = /[áéíóúâêô]/;
const TILDE_RE = /[ãõ]/;
const ANY_ACCENT_RE = /[áéíóúâêôãõ]/;

const CLOSED_ACCENT = { a: 'á', e: 'ê', i: 'í', o: 'ô', u: 'ú' };
const OPEN_ACCENT = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
const NASAL_ACCENT = { a: 'â', e: 'ê', i: 'í', o: 'ô', u: 'ú' };

/** Palavras cuja vogal tônica (sem acento escrito) é ABERTA: é / ó. */
export const OPEN_STRESS_WORDS = new Set([
  'floresta', 'bicicleta', 'atleta', 'bloco', 'flecha', 'completo', 'alegre',
  'troca', 'chinelo', 'escola', 'janela', 'filhote', 'colher', 'minhoca',
  'chiclete', 'biblioteca', 'prego', 'cobra', 'prova', 'terra', 'ferro', 'serra',
  'rosa', 'carroça', 'porta', 'corda', 'martelo', 'perna', 'cebola', 'leque',
  'poeta', 'pipoca', 'boneca', 'bola', 'velha', 'festa', 'perto', 'roda', 'nota',
  'sola', 'gola', 'cola', 'moda', 'bota', 'pedra', 'tela', 'vela'
]);

/** Índice da sílaba tônica pelas regras de acentuação do português. */
export function findStressIndex(syllables) {
  const n = syllables.length;
  if (n <= 1) return 0;
  const lower = syllables.map((s) => s.toLowerCase());

  let idx = lower.findIndex((s) => STRONG_ACCENT_RE.test(s));
  if (idx !== -1) return idx;
  idx = lower.findIndex((s) => TILDE_RE.test(s));
  if (idx !== -1) return idx;

  const word = lower.join('');
  // Paroxítonas: terminadas em a, e, o (com ou sem s), em, ens, am
  if (/(a|e|o|as|es|os|em|ens|am)$/.test(word)) return n - 2;
  // Oxítonas: terminadas em i, u, r, l, z, x, n, im, um...
  return n - 1;
}

function accentNucleus(syl, open) {
  if (ANY_ACCENT_RE.test(syl)) return syl;
  const chars = [...syl];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (!'aeiou'.includes(ch)) continue;
    // Em QUE/QUI/GUE/GUI (e QUA), o U não é o núcleo da sílaba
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

/** Reescreve começos de sílaba que nenhum narrador consegue ler isolados. */
function respellOnset(syl) {
  let s = syl;
  if (s.startsWith('ç')) s = 's' + s.slice(1);
  if (s.startsWith('ch')) s = 'x' + s.slice(2);
  if (s.startsWith('lh') || s.startsWith('nh')) {
    const base = s[0];
    const rest = s.slice(2);
    // "lhi" -> "li"; "lha" -> "lia"; "lhô" -> "liô"
    s = /^[iíî]/.test(rest) ? base + rest : base + 'i' + rest;
  }
  return s;
}

/**
 * Sílabas átonas curtas que motores TTS costumam ler como sigla de estado,
 * símbolo químico, algarismo romano ou palavra em inglês ("ni" -> "N-I",
 * "bus" -> inglês, "com" -> ".com", "ba" -> "Bahia", "es" -> "Espírito Santo").
 */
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

/**
 * Converte UMA sílaba em uma grafia que o narrador lê corretamente.
 * @param {string} syl sílaba original (ex.: "lho")
 * @param {{stressed?: boolean, isFinal?: boolean, open?: boolean}} ctx
 */
export function toSpeakableSyllable(syl, ctx = {}) {
  const { stressed = true, isFinal = false, open = false } = ctx;
  let s = String(syl || '').trim().toLowerCase();
  if (!s) return '';

  if (stressed) {
    s = accentNucleus(s, open);
  } else if (isFinal) {
    // Vogal final fraca no português do Brasil: "o" soa "u", "e" soa "i"
    s = s.replace(/o(s?)$/, 'u$1').replace(/e(s?)$/, 'i$1');
  }

  s = respellOnset(s);

  if (!stressed && ACRONYM_SAFE_MAP[s]) {
    s = ACRONYM_SAFE_MAP[s];
  }
  return s;
}

/** Monta a lista de sílabas "faláveis" para uma palavra inteira. */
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


/**
 * Pontua vozes PT-BR priorizando qualidade natural (Neural/Online/Google/Apple)
 * e colocando vozes robóticas SAPI5 antigas (Maria/Daniel) no fim da fila.
 */
export function scorePortugueseVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  let score = 0;

  if (lang === 'pt-br' || lang === 'pt_br') score += 40;
  else if (lang.startsWith('pt')) score += 15;
  else return -1;

  // Vozes neurais/naturais de altíssima qualidade (Microsoft Edge Online Natural, Android Neural)
  if (/natural|neural|online/i.test(name)) score += 100;
  if (/francisca|thalita|antonio|antônio/i.test(name)) score += 25;

  // Voz Google PT-BR (Chrome desktop e Android)
  if (/google/i.test(name)) score += 90;

  // Vozes Apple de alta qualidade (iPad / iPhone / Mac)
  if (/enhanced|premium|siri/i.test(name)) score += 85;
  if (/luciana|fernanda|felipe/i.test(name)) score += 60;

  // Penaliza vozes SAPI5 legadas do Windows (robóticas) para só usar como último recurso
  if (/microsoft\s+(maria|daniel|heloisa)/i.test(name) && !/natural|neural|online/i.test(name)) {
    score -= 25;
  }

  // Penaliza eSpeak / vozes muito sintéticas se houver opção melhor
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
    this.baseRate = 0.94;
    this.syllableMode = 'voice'; // 'voice' (palmas + voz fonética + palavra) | 'claps-only' (só palmas + palavra)
    this.muted = false;
    this.audioCtx = null;
    this.syllableTimerIds = [];
    this.playbackToken = 0;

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
    this.syllableMode = mode === 'claps-only' ? 'claps-only' : 'voice';
  }

  hasPortugueseVoice() {
    return Boolean(this.selectedVoice);
  }

  isLegacyRoboticVoice() {
    if (!this.selectedVoice) return false;
    const n = this.selectedVoice.name || '';
    return /microsoft\s+(maria|daniel)/i.test(n) && !/natural|neural|online/i.test(n);
  }

  setBaseRate(rate) {
    this.baseRate = Math.min(1.15, Math.max(0.7, Number(rate) || 0.94));
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) this.stop();
  }

  stop() {
    this.playbackToken += 1;
    this.syllableTimerIds.forEach((id) => clearTimeout(id));
    this.syllableTimerIds = [];
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignora erro intermitente em navegadores móveis
      }
    }
  }

  /**
   * Formata o texto para soar mais natural no TTS (ponto final dá entonação
   * natural de término em vez de soar cortado/suspenso).
   */
  formatUtteranceText(text) {
    const clean = String(text || '').trim();
    if (!clean) return '';
    return /[.!?]$/.test(clean) ? clean : `${clean}.`;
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

    const utterance = new SpeechSynthesisUtterance(this.formatUtteranceText(text));
    utterance.lang = this.selectedVoice?.lang || 'pt-BR';
    if (this.selectedVoice) utterance.voice = this.selectedVoice;

    // Mantém velocidade mínima em 0.72 para evitar distorção robótica/metálica
    utterance.rate = rate ?? (slow ? Math.max(0.72, Number((this.baseRate * 0.78).toFixed(2))) : this.baseRate);
    // Pitch neutro (1.0) soa muito mais humano e natural
    utterance.pitch = 1.0;

    if (onEnd) {
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        onEnd();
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

  /**
   * Lê uma palavra sílaba por sílaba com batida de palma suave,
   * encadeando via onend (sem cortar sílabas no meio!) e usando pronúncia
   * fonética corrigida (ex.: "ni" -> "ní", "bus" -> "bús").
   * Ao final, pronuncia a palavra inteira para reforçar a síntese auditiva.
   */
  speakSyllables(syllables, onStep, onComplete, fullWord = '', speakOverride = null) {
    this.stop();
    if (!syllables || !syllables.length) {
      if (onComplete) onComplete();
      return;
    }

    const token = this.playbackToken;
    const spokenTokens = buildSyllableTokens(syllables, fullWord, speakOverride);

    // Modo alternativo: apenas batidas rítmicas de palma + palavra inteira devagar no final
    if (this.syllableMode === 'claps-only' || !this.supported || this.muted) {
      const stepDelay = 580;
      syllables.forEach((_, idx) => {
        const id = setTimeout(() => {
          if (token !== this.playbackToken) return;
          this.playClap();
          if (onStep) onStep(idx);
        }, idx * stepDelay);
        this.syllableTimerIds.push(id);
      });

      const endId = setTimeout(() => {
        if (token !== this.playbackToken) return;
        if (onStep) onStep(-1);
        if (fullWord && !this.muted && this.supported) {
          this.speak(fullWord, { slow: true, onEnd: onComplete });
        } else if (onComplete) {
          onComplete();
        }
      }, syllables.length * stepDelay + 180);
      this.syllableTimerIds.push(endId);
      return;
    }

    if (!this.selectedVoice) this.loadVoices();

    const speakIndex = (idx) => {
      if (token !== this.playbackToken) return;

      if (idx >= syllables.length) {
        if (onStep) onStep(-1);
        const finishDelay = setTimeout(() => {
          if (token !== this.playbackToken) return;
          if (fullWord) {
            this.speak(fullWord, { slow: false, onEnd: onComplete });
          } else if (onComplete) {
            onComplete();
          }
        }, 280);
        this.syllableTimerIds.push(finishDelay);
        return;
      }

      this.playClap();
      if (onStep) onStep(idx);

      const spokenSyl = spokenTokens[idx];
      const u = new SpeechSynthesisUtterance(spokenSyl);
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

      // Timeout de segurança caso algum navegador móvel não dispare onend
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

  playClap() {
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
