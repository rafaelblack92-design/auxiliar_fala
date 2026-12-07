/**
 * Motor de Áudio e Síntese de Voz (PT-BR) + Efeitos Sonoros via Web Audio API.
 * - Ranking inteligente de vozes PT-BR priorizando vozes Neurais/Naturais e Google
 *   antes de vozes SAPI5 legadas (como Microsoft Maria/Daniel).
 * - Mapeamento fonético completo de sílabas para impedir que o TTS leia sílabas
 *   isoladas como siglas/abreviações (ex.: "ni" virando "N-I", "com" virando ".com",
 *   "ba"/"es"/"pa" virando siglas de estados ou "bus" saindo em inglês).
 * - Encadeamento natural via onend (sem cortes bruscos com cancel()).
 * - Pitch neutro (1.0) e velocidade "devagar" calibrada para não distorcer a voz.
 */

const SYLLABLE_PHONETIC_MAP = {
  // Vogais isoladas
  a: 'á',
  e: 'ê',
  i: 'í',
  o: 'ô',
  u: 'ú',
  ô: 'ô',
  ár: 'ár',
  mú: 'mú',
  xí: 'xí',
  péu: 'péu',
  gão: 'gão',

  // Sílabas CV / CVC / VC (acentuadas para nunca virarem sigla nem inglês!)
  an: 'ãn',
  ba: 'bá',
  bai: 'bái',
  be: 'bê',
  bi: 'bí',
  bo: 'bô',
  bor: 'bôr',
  bus: 'bús',
  ca: 'cá',
  cai: 'cái',
  ce: 'cê',
  ci: 'cí',
  co: 'cô',
  com: 'côm',
  da: 'dá',
  de: 'dê',
  dei: 'dêi',
  do: 'dô',
  dor: 'dôr',
  du: 'dú',
  en: 'êm',
  es: 'ês',
  fai: 'fái',
  fan: 'fãn',
  fe: 'fê',
  fo: 'fô',
  gar: 'gár',
  ge: 'gê',
  go: 'gô',
  ja: 'já',
  jo: 'jô',
  la: 'lá',
  lan: 'lãn',
  le: 'lê',
  li: 'lí',
  lo: 'lô',
  ma: 'má',
  mal: 'mál',
  me: 'mê',
  mei: 'mêi',
  mi: 'mí',
  mo: 'mô',
  na: 'ná',
  ne: 'nê',
  ni: 'ní',
  pa: 'pá',
  pas: 'pás',
  pe: 'pê',
  pei: 'pêi',
  pu: 'pú',
  qua: 'quá',
  ra: 'rá',
  re: 'rê',
  res: 'rês',
  ri: 'rí',
  ro: 'rô',
  ru: 'rú',
  sa: 'sá',
  sal: 'sál',
  sen: 'sêm',
  si: 'sí',
  sim: 'sím',
  ta: 'tá',
  te: 'tê',
  ti: 'tí',
  to: 'tô',
  va: 'vá',
  ve: 'vê',
  vi: 'ví',
  vo: 'vô',
  xa: 'xá',
  xar: 'xár',
  xe: 'xê',
  xer: 'xêr',
  xi: 'xí',
  xo: 'xô',
  xu: 'xú',
  ze: 'zê',
  ça: 'çá',
  ço: 'çô',

  // Encontros consonantais com L e R
  ble: 'blê',
  bli: 'blí',
  blo: 'blô',
  blu: 'blú',
  bra: 'brá',
  bri: 'brí',
  bru: 'brú',
  cla: 'clá',
  cle: 'clê',
  cli: 'clí',
  clu: 'clú',
  cra: 'crá',
  cri: 'crí',
  dra: 'drá',
  drez: 'drês',
  dro: 'drô',
  flau: 'fláu',
  fle: 'flê',
  flo: 'flô',
  fri: 'frí',
  fru: 'frú',
  glo: 'glô',
  gran: 'grãn',
  gre: 'grê',
  pla: 'plá',
  plan: 'plãn',
  ple: 'plê',
  ples: 'plês',
  pra: 'prá',
  pre: 'prê',
  prin: 'prím',
  pro: 'prô',
  tle: 'tlê',
  tre: 'trê',
  tri: 'trí',
  tro: 'trô',
  vra: 'vrá',
  vro: 'vrô',

  // Dígrafos CH, LH, NH
  cha: 'chá',
  char: 'chár',
  che: 'chê',
  chi: 'chí',
  cho: 'chô',
  chor: 'chôr',
  chu: 'chú',
  lha: 'lhá',
  lhe: 'lhê',
  lho: 'lhô',
  nha: 'nhá',
  nho: 'nhô'
};

/**
 * Converte uma sílaba isolada para sua grafia fonética segura em PT-BR,
 * evitando que o sintetizador leia siglas (ex.: "ni" -> "N-I") ou inglês ("bus").
 */
export function toSpeakableSyllable(syl) {
  const clean = String(syl || '').trim().toLowerCase();
  if (!clean) return '';
  if (SYLLABLE_PHONETIC_MAP[clean]) return SYLLABLE_PHONETIC_MAP[clean];

  // Fallback genérico para sílabas futuras: acentua a primeira vogal não acentuada
  if (/[áàâãéêíóôõú]/.test(clean)) return clean;
  const accentMap = { a: 'á', e: 'ê', i: 'í', o: 'ô', u: 'ú' };
  return clean.replace(/[aeiou]/, (v) => accentMap[v] || v);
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
  speakSyllables(syllables, onStep, onComplete, fullWord = '') {
    this.stop();
    if (!syllables || !syllables.length) {
      if (onComplete) onComplete();
      return;
    }

    const token = this.playbackToken;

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

      const spokenSyl = toSpeakableSyllable(syllables[idx]);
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
