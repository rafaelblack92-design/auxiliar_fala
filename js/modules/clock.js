import { speech } from '../speech.js';

const HOUR_NAMES_12 = [
  'doze', 'uma', 'duas', 'três', 'quatro', 'cinco',
  'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'
];

const HOUR_NAMES_24 = [
  'zero', 'uma', 'duas', 'três', 'quatro', 'cinco',
  'seis', 'sete', 'oito', 'nove', 'dez', 'onze',
  'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete',
  'dezoito', 'dezenove', 'vinte', 'vinte e uma', 'vinte e duas', 'vinte e três'
];

const MINUTE_NAMES = {
  0: '', 1: 'um', 2: 'dois', 3: 'três', 4: 'quatro', 5: 'cinco',
  6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez',
  11: 'onze', 12: 'doze', 13: 'treze', 14: 'quatorze', 15: 'quinze',
  16: 'dezesseis', 17: 'dezessete', 18: 'dezoito', 19: 'dezenove', 20: 'vinte',
  25: 'vinte e cinco', 30: 'trinta', 35: 'trinta e cinco', 40: 'quarenta',
  45: 'quarenta e cinco', 50: 'cinquenta', 55: 'cinquenta e cinco'
};

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function numberToMinuteWords(m) {
  if (MINUTE_NAMES[m] !== undefined) return MINUTE_NAMES[m];
  const tens = Math.floor(m / 10) * 10;
  const units = m % 10;
  const tensNames = { 20: 'vinte', 30: 'trinta', 40: 'quarenta', 50: 'cinquenta' };
  return `${tensNames[tens]} e ${MINUTE_NAMES[units]}`;
}

export function getPeriodInfo(hour24) {
  const h = ((hour24 % 24) + 24) % 24;
  if (h === 0) return { id: 'madrugada', emoji: '🌌', label: 'Meia-noite', speechLabel: 'da madrugada', isAfterNoon: false };
  if (h < 6) return { id: 'madrugada', emoji: '🌌', label: 'Madrugada', speechLabel: 'da madrugada', isAfterNoon: false };
  if (h < 12) return { id: 'manha', emoji: '☀️', label: 'Manhã', speechLabel: 'da manhã', isAfterNoon: false };
  if (h === 12) return { id: 'tarde', emoji: '☀️', label: 'Meio-dia', speechLabel: 'do meio-dia', isAfterNoon: true };
  if (h < 18) return { id: 'tarde', emoji: '🌤️', label: 'Tarde', speechLabel: 'da tarde', isAfterNoon: true };
  return { id: 'noite', emoji: '🌙', label: 'Noite', speechLabel: 'da noite', isAfterNoon: true };
}

export function formatDigital(hour, minute, { is24h = false } = {}) {
  const h = is24h ? ((hour % 24) + 24) % 24 : (hour % 12 === 0 ? 12 : hour % 12);
  return `${String(h).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function formatTimeInWords(hour, minute, { is24h = false } = {}) {
  if (is24h) {
    const h24 = ((hour % 24) + 24) % 24;
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const period = getPeriodInfo(h24);
    const w24 = HOUR_NAMES_24[h24];
    const w12 = HOUR_NAMES_12[h12];

    if (h24 === 0 && minute === 0) return 'Meia-noite (zero hora)';
    if (h24 === 12 && minute === 0) return 'Meio-dia (doze horas)';

    const base24 = minute === 0
      ? `${capitalize(w24)} ${h24 <= 1 ? 'hora' : 'horas'}`
      : `${capitalize(w24)} e ${numberToMinuteWords(minute)}`;

    if (h24 >= 13) {
      const alt12 = minute === 0
        ? `${w12} ${h12 === 1 ? 'hora' : 'horas'} ${period.speechLabel}`
        : minute === 30
          ? `${w12} e meia ${period.speechLabel}`
          : `${w12} e ${numberToMinuteWords(minute)} ${period.speechLabel}`;
      return `${base24} (${alt12})`;
    }
    if (h24 === 0) {
      return `${base24} (meia-noite e ${numberToMinuteWords(minute)})`;
    }
    return `${base24} (${period.speechLabel})`;
  }

  const h = hour % 12 === 0 ? 12 : hour % 12;
  const hWord = HOUR_NAMES_12[h];
  const nextH = h === 12 ? 1 : h + 1;
  const nextWord = HOUR_NAMES_12[nextH];

  if (minute === 0) {
    if (h === 1) return 'Uma hora em ponto';
    if (h === 12) return 'Doze horas em ponto (meio-dia)';
    return `${capitalize(hWord)} horas em ponto`;
  }
  if (minute === 30) {
    return `${capitalize(hWord)} e meia (${hWord} e trinta)`;
  }
  if (minute === 45) {
    const prep = nextH === 1 ? 'a uma' : `as ${nextWord}`;
    return `${capitalize(hWord)} e quarenta e cinco (quinze para ${prep})`;
  }
  return `${capitalize(hWord)} e ${numberToMinuteWords(minute)}`;
}

/**
 * Explica a conversão entre relógio de ponteiros e digital 24h
 * usando a tática do "-12" / "+12".
 */
export function explain24hTrick(hour24, direction = 'both') {
  const h = ((hour24 % 24) + 24) % 24;
  if (h === 0) {
    return {
      formula: '12 − 12 = 00h',
      text: 'É meia-noite! O ponteiro curto fica no <strong>12</strong>, mas no relógio 24h o dia começa no <strong>00</strong>.'
    };
  }
  if (h === 12) {
    return {
      formula: 'Meio-dia = 12h',
      text: 'É meio-dia! O ponteiro curto fica no <strong>12</strong> e o relógio 24h também marca <strong>12</strong>.'
    };
  }
  if (h >= 13) {
    const h12 = h - 12;
    if (direction === 'to-analog') {
      return {
        formula: `${h} − 12 = ${h12}`,
        text: `Passou do meio-dia (12h)! Tire 12 de cabeça: <strong>${h} − 12 = ${h12}</strong> → o ponteiro curto vai no <strong>${h12}</strong>!`
      };
    }
    if (direction === 'to-digital') {
      return {
        formula: `${h12} + 12 = ${h}`,
        text: `Como já passou do meio-dia, some 12 ao ponteiro curto: <strong>${h12} + 12 = ${h}h</strong>!`
      };
    }
    return {
      formula: `${h} − 12 = ${h12}  ·  ${h12} + 12 = ${h}`,
      text: `Truque rápido depois do meio-dia: <strong>${h} − 12 = ${h12}</strong> (ponteiro no ${h12}) ou <strong>${h12} + 12 = ${h}h</strong> (no digital).`
    };
  }
  return {
    formula: `Antes do meio-dia: ${String(h).padStart(2, '0')}h = ponteiro no ${h}`,
    text: `Antes do meio-dia, não precisa somar nem tirar 12: o número do digital (<strong>${String(h).padStart(2, '0')}</strong>) é igual ao ponteiro!`
  };
}

/**
 * Gera SVG nítido de relógio analógico.
 * Suporta anel opcional de minutos (05..55) e anel interno de horas 24h (13..23, 00).
 * Também exportado para ser reutilizado nas folhas A4 de impressão!
 */
export function renderAnalogClockSvg(hour, minute, {
  size = 290,
  showMinuteHints = true,
  show24hHints = false,
  blank = false,
  interactive = false,
  label = ''
} = {}) {
  const cx = 150;
  const cy = 150;
  const rOuter = 132;

  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 - 90) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const r1 = isHour ? 114 : 121;
    const r2 = 128;
    const x1 = cx + r1 * Math.cos(angle);
    const y1 = cy + r1 * Math.sin(angle);
    const x2 = cx + r2 * Math.cos(angle);
    const y2 = cy + r2 * Math.sin(angle);
    ticks.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isHour ? '#1E293B' : '#94A3B8'}" stroke-width="${isHour ? 3.2 : 1.5}" stroke-linecap="round"/>`
    );
  }

  const numbers = [];
  for (let h = 1; h <= 12; h++) {
    const angle = (h * 30 - 90) * (Math.PI / 180);
    const rx = cx + 96 * Math.cos(angle);
    const ry = cy + 96 * Math.sin(angle);
    numbers.push(
      `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${show24hHints ? 18 : 20}" font-weight="700" fill="#1E293B">${h}</text>`
    );

    if (show24hHints) {
      const h24 = h === 12 ? '00' : String(h + 12);
      const r24x = cx + 73 * Math.cos(angle);
      const r24y = cy + 73 * Math.sin(angle);
      numbers.push(
        `<text x="${r24x.toFixed(1)}" y="${r24y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="800" fill="#7C3AED">${h24}</text>`
      );
    }

    if (showMinuteHints) {
      const mVal = (h * 5) % 60;
      const mx = cx + 141 * Math.cos(angle);
      const my = cy + 141 * Math.sin(angle);
      numbers.push(
        `<text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="700" fill="#2563EB">${String(mVal).padStart(2, '0')}</text>`
      );
    }
  }

  let hands = '';
  if (!blank) {
    const hAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);
    const mAngle = (minute * 6 - 90) * (Math.PI / 180);

    const hLen = show24hHints ? 54 : 62;
    const hx = cx + hLen * Math.cos(hAngle);
    const hy = cy + hLen * Math.sin(hAngle);
    const mx = cx + 104 * Math.cos(mAngle);
    const my = cy + 104 * Math.sin(mAngle);

    hands = `
      <!-- Ponteiro das Horas (curto, coral) -->
      <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#EA580C" stroke-width="9" stroke-linecap="round"/>
      <!-- Ponteiro dos Minutos (longo, azul) -->
      <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>
      ${interactive ? `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="10" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2"/>` : ''}
    `;
  }

  const aria = label || (blank ? 'Relógio analógico em branco' : `Relógio marcando ${formatDigital(hour, minute)}`);

  return `
    <svg
      class="analog-clock-svg ${interactive ? 'is-interactive' : ''}"
      viewBox="0 0 300 300"
      width="${size}"
      height="${size}"
      role="img"
      aria-label="${aria}"
    >
      <circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
      ${show24hHints ? `<circle cx="${cx}" cy="${cy}" r="83" fill="none" stroke="#EDE9FE" stroke-width="1.5" stroke-dasharray="3 3"/>` : ''}
      ${ticks.join('')}
      ${numbers.join('')}
      ${hands}
      <circle cx="${cx}" cy="${cy}" r="8" fill="#0F172A"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#FFFFFF"/>
    </svg>
  `;
}

function randomMinuteForLevel(level) {
  if (level === 'easy') return Math.random() < 0.5 ? 0 : 30;
  if (level === 'medium') return [0, 15, 30, 45][Math.floor(Math.random() * 4)];
  if (level === 'hard') return Math.floor(Math.random() * 12) * 5;
  return Math.floor(Math.random() * 60);
}

function randomTimeForLevel(level, { is24h = false, favorAfternoon = false } = {}) {
  let hour;
  if (is24h) {
    if (favorAfternoon && Math.random() < 0.78) {
      // 78% de chance de horário entre 13h e 23h (ou 00h) para treinar muito a conta de +12/-12
      hour = Math.random() < 0.1 ? 0 : Math.floor(Math.random() * 11) + 13;
    } else {
      hour = Math.floor(Math.random() * 24);
    }
  } else {
    hour = Math.floor(Math.random() * 12) + 1;
  }
  return { hour, minute: randomMinuteForLevel(level) };
}

function generateDistractorTimes(target, level, is24h) {
  const seen = new Set([formatDigital(target.hour, target.minute, { is24h })]);
  const options = [target];

  // Em modo 24h, adiciona a pegadinha educativa de 12h vs 24h (ex.: 15:30 vs 03:30)
  if (is24h) {
    const opposite = { hour: (target.hour + 12) % 24, minute: target.minute };
    const oppKey = formatDigital(opposite.hour, opposite.minute, { is24h: true });
    if (!seen.has(oppKey)) {
      seen.add(oppKey);
      options.push(opposite);
    }
  }

  let guard = 0;
  while (options.length < 4 && guard < 100) {
    guard++;
    const cand = randomTimeForLevel(level, { is24h });
    if (!is24h && guard === 1 && target.minute % 5 === 0 && target.minute > 0) {
      const swappedH = target.minute / 5;
      const swappedM = (target.hour % 12) * 5;
      const key = formatDigital(swappedH, swappedM, { is24h: false });
      if (!seen.has(key)) {
        seen.add(key);
        options.push({ hour: swappedH, minute: swappedM });
        continue;
      }
    }
    const key = formatDigital(cand.hour, cand.minute, { is24h });
    if (!seen.has(key)) {
      seen.add(key);
      options.push(cand);
    }
  }

  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

export function createClockModule(container, { recordResult }) {
  let mode = 'explore'; // 'explore' | 'read' | 'set' | 'convert24'
  let level = 'medium'; // 'easy' | 'medium' | 'hard' | 'master'
  let use24h = true;
  let showMinuteHints = true;
  let show24hHints = false;
  let dragTarget = 'minute'; // 'minute' | 'hour'

  // Submodo do conversor 24h
  let convertDirPref = 'mixed'; // 'mixed' | 'to-digital' | 'to-analog'
  let currentConvertDir = 'to-digital';
  let showTrickHint = false;

  // Estado do relógio atual (0..23 internamente!)
  let currentHour = 15;
  let currentMinute = 15;

  // Estado do relógio digital editável no modo Conversor (Ponteiros -> Digital 24h)
  let guessHour24 = 12;
  let guessMinute = 0;

  // Estado dos desafios
  let targetTime = { hour: 16, minute: 30 };
  let readOptions = [];
  let solved = false;
  let feedbackHtml = '';
  let feedbackClass = '';

  function startNewChallenge() {
    solved = false;
    showTrickHint = false;
    feedbackHtml = '';
    feedbackClass = '';

    const active24h = mode === 'convert24' ? true : use24h;
    targetTime = randomTimeForLevel(level, {
      is24h: active24h,
      favorAfternoon: mode === 'convert24'
    });

    if (mode === 'read') {
      currentHour = targetTime.hour;
      currentMinute = targetTime.minute;
      readOptions = generateDistractorTimes(targetTime, level, use24h);
    } else if (mode === 'set') {
      currentHour = 12;
      currentMinute = 0;
    } else if (mode === 'convert24') {
      currentConvertDir = convertDirPref === 'mixed'
        ? (Math.random() < 0.5 ? 'to-digital' : 'to-analog')
        : convertDirPref;

      if (currentConvertDir === 'to-digital') {
        // Mostra o relógio analógico no horário alvo e zera o digital para a criança montar
        currentHour = targetTime.hour;
        currentMinute = targetTime.minute;
        guessHour24 = targetTime.hour % 12 === 0 ? 12 : targetTime.hour % 12;
        guessMinute = targetTime.minute; // Mantém minutos visíveis ou ajustáveis; na prática deixa ajustar hora e minuto!
      } else {
        // Mostra o relógio digital 24h e zera os ponteiros para ela girar
        currentHour = 12;
        currentMinute = 0;
      }
    }
    render();
  }

  function adjustTime(deltaHours, deltaMinutes) {
    let total = currentHour * 60 + currentMinute + deltaHours * 60 + deltaMinutes;
    total = ((total % 1440) + 1440) % 1440;
    currentHour = Math.floor(total / 60);
    currentMinute = total % 60;
    speech.playTick();
    render();
  }

  function adjustGuessDigital(deltaHours, deltaMinutes) {
    let total = guessHour24 * 60 + guessMinute + deltaHours * 60 + deltaMinutes;
    total = ((total % 1440) + 1440) % 1440;
    guessHour24 = Math.floor(total / 60);
    guessMinute = total % 60;
    speech.playTick();
    render();
  }

  function updateClockFromPointer(svgEl, clientX, clientY) {
    const rect = svgEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    let deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (deg < 0) deg += 360;

    const pmOffset = currentHour >= 12 ? 12 : 0;

    if (dragTarget === 'hour') {
      const h12 = Math.round(deg / 30) % 12;
      currentHour = pmOffset + h12;
    } else {
      let step = 1;
      if ((mode === 'set' || mode === 'convert24') && level === 'easy') step = 30;
      else if ((mode === 'set' || mode === 'convert24') && level === 'medium') step = 15;
      else if ((mode === 'set' || mode === 'convert24') && level === 'hard') step = 5;

      const rawMin = Math.round(deg / 6) % 60;
      const snapped = (Math.round(rawMin / step) * step) % 60;
      const prev = currentMinute;
      if (prev >= 45 && snapped <= 15) {
        currentHour = (currentHour + 1) % 24;
      } else if (prev <= 15 && snapped >= 45) {
        currentHour = (currentHour + 23) % 24;
      }
      currentMinute = snapped;
    }

    const wrap = container.querySelector('#clock-svg-wrap');
    if (wrap) {
      wrap.innerHTML = renderAnalogClockSvg(currentHour, currentMinute, {
        size: 290,
        showMinuteHints,
        show24hHints,
        interactive: true
      });
    }
    const digitalEl = container.querySelector('#clock-digital-live');
    if (digitalEl) digitalEl.textContent = formatDigital(currentHour, currentMinute, { is24h: use24h });
    const wordsEl = container.querySelector('#clock-words-live');
    if (wordsEl) wordsEl.textContent = formatTimeInWords(currentHour, currentMinute, { is24h: use24h });
    const trickEl = container.querySelector('#clock-trick-live');
    if (trickEl && use24h) {
      const trick = explain24hTrick(currentHour);
      trickEl.innerHTML = `<span class="trick-formula">${trick.formula}</span><p>${trick.text}</p>`;
    }
    const periodEl = container.querySelector('#clock-period-live');
    if (periodEl && use24h) {
      const p = getPeriodInfo(currentHour);
      periodEl.textContent = `${p.emoji} ${p.label}`;
    }
  }

  function handleReadAnswer(h, m) {
    if (solved) return;
    const isCorrect = use24h
      ? (h === targetTime.hour && m === targetTime.minute)
      : (h % 12 === targetTime.hour % 12 && m === targetTime.minute);

    recordResult(use24h ? 'relogio-24h' : 'relogio', isCorrect);

    if (isCorrect) {
      solved = true;
      speech.playPraise();
      const trick = use24h ? explain24hTrick(targetTime.hour, 'to-digital') : null;
      feedbackClass = 'feedback-box is-success';
      feedbackHtml = `
        <strong>Acertou em cheio!</strong> O relógio marca
        <span class="feedback-word">${formatDigital(targetTime.hour, targetTime.minute, { is24h: use24h })}</span> —
        ${formatTimeInWords(targetTime.hour, targetTime.minute, { is24h: use24h })}.
        ${trick ? `<p>💡 ${trick.text}</p>` : ''}
      `;
      render();
      container.querySelector('#clock-next')?.focus();
    } else {
      speech.playGentleHint();
      const sameAnalogFace = use24h && (h % 12 === targetTime.hour % 12) && m === targetTime.minute;
      feedbackClass = 'feedback-box is-hint';
      if (sameAnalogFace) {
        const period = getPeriodInfo(targetTime.hour);
        const trick = explain24hTrick(targetTime.hour, 'to-digital');
        feedbackHtml = `
          <strong>Quase! Você leu certinho o ponteiro, mas olhe o período do dia (${period.emoji} ${period.label})!</strong>
          <p>${trick.text}</p>
        `;
      } else {
        feedbackHtml = `
          <strong>Quase!</strong> Olhe primeiro o ponteiro <strong>curto (laranja)</strong> para a hora,
          e depois o ponteiro <strong>longo (azul)</strong> contando de 5 em 5 para os minutos!
        `;
      }
      render();
    }
  }

  function checkSetAnswer(isConvertMode = false) {
    if (solved) return;
    // Em ponteiros, 15:30 e 03:30 têm os mesmos ponteiros no mostrador!
    const isCorrect = (currentHour % 12 === targetTime.hour % 12) && currentMinute === targetTime.minute;
    const active24h = isConvertMode || use24h;
    recordResult(active24h ? 'relogio-24h' : 'relogio', isCorrect);

    if (isCorrect) {
      solved = true;
      speech.playPraise();
      const trick = active24h ? explain24hTrick(targetTime.hour, 'to-analog') : null;
      feedbackClass = 'feedback-box is-success';
      feedbackHtml = `
        <strong>Perfeito!</strong> Você colocou os ponteiros certinhos para
        <span class="feedback-word">${formatDigital(targetTime.hour, targetTime.minute, { is24h: active24h })}</span>!
        ${trick ? `<p>💡 ${trick.text}</p>` : ''}
      `;
      render();
      container.querySelector('#clock-next')?.focus();
    } else {
      speech.playGentleHint();
      const hourDiff = (currentHour % 12) !== (targetTime.hour % 12);
      const minDiff = currentMinute !== targetTime.minute;
      const trick = active24h ? explain24hTrick(targetTime.hour, 'to-analog') : null;
      let tip = '';
      if (hourDiff && minDiff) {
        tip = `Ainda falta ajustar os dois ponteiros. Agora os ponteiros mostram <strong>${formatDigital(currentHour, currentMinute, { is24h: false })}</strong>.`;
      } else if (hourDiff) {
        tip = `Os minutos estão certinhos! Só falta girar o ponteiro <strong>laranja (horas)</strong>.`;
      } else {
        tip = `A hora está certinha! Só falta ajustar o ponteiro <strong>azul (minutos)</strong>.`;
      }
      feedbackClass = 'feedback-box is-hint';
      feedbackHtml = `<strong>Quase lá!</strong> ${tip}${trick && hourDiff ? `<p>💡 ${trick.text}</p>` : ''}`;
      render();
    }
  }

  function checkConvertToDigital() {
    if (solved) return;
    const isCorrect = guessHour24 === targetTime.hour && guessMinute === targetTime.minute;
    recordResult('relogio-24h', isCorrect);

    if (isCorrect) {
      solved = true;
      speech.playPraise();
      const trick = explain24hTrick(targetTime.hour, 'to-digital');
      feedbackClass = 'feedback-box is-success';
      feedbackHtml = `
        <strong>Mandou muito bem!</strong> No relógio digital 24h fica
        <span class="feedback-word">${formatDigital(targetTime.hour, targetTime.minute, { is24h: true })}</span>!
        <p>💡 ${trick.text}</p>
      `;
      render();
      container.querySelector('#clock-next')?.focus();
    } else {
      speech.playGentleHint();
      const trick = explain24hTrick(targetTime.hour, 'to-digital');
      const hourWrong = guessHour24 !== targetTime.hour;
      const minWrong = guessMinute !== targetTime.minute;
      let msg = '';
      if (hourWrong && !minWrong && (guessHour24 % 12 === targetTime.hour % 12)) {
        msg = `Você quase acertou! O ponteiro está certo, só faltou acertar o período do dia (<strong>+12</strong> depois do meio-dia ou <strong>00</strong> à meia-noite).`;
      } else if (hourWrong) {
        msg = `Olhe com calma para o ponteiro <strong>curto (laranja)</strong> e o período do dia.`;
      } else {
        msg = `A hora 24h (<strong>${String(guessHour24).padStart(2, '0')}</strong>) está certinha! Só falta ajustar os minutos.`;
      }
      feedbackClass = 'feedback-box is-hint';
      feedbackHtml = `<strong>Quase lá!</strong> ${msg}<p>💡 ${trick.text}</p>`;
      render();
    }
  }

  function render() {
    const active24h = mode === 'convert24' ? true : use24h;

    const levelChips = mode !== 'explore'
      ? `
        <div class="chip-row" role="group" aria-label="Nível do relógio">
          <button type="button" class="chip ${level === 'easy' ? 'is-active' : ''}" data-level="easy">Nível 1 (Horas e Meias)</button>
          <button type="button" class="chip ${level === 'medium' ? 'is-active' : ''}" data-level="medium">Nível 2 (15 em 15 min)</button>
          <button type="button" class="chip ${level === 'hard' ? 'is-active' : ''}" data-level="hard">Nível 3 (5 em 5 min)</button>
          <button type="button" class="chip ${level === 'master' ? 'is-active' : ''}" data-level="master">Nível 4 (Qualquer minuto)</button>
        </div>
      `
      : '';

    const toolbar = `
      <div class="clock-toolbar">
        <div class="clock-legend">
          <span class="legend-item"><span class="dot dot-hour"></span> Curto = Horas</span>
          <span class="legend-item"><span class="dot dot-min"></span> Longo = Minutos</span>
        </div>
        <div class="clock-toggles">
          ${mode !== 'convert24' ? `
            <label class="toggle-inline">
              <input type="checkbox" id="toggle-24h" ${use24h ? 'checked' : ''}>
              <span>Formato 24h (00h–23h)</span>
            </label>
          ` : ''}
          <label class="toggle-inline">
            <input type="checkbox" id="toggle-minute-hints" ${showMinuteHints ? 'checked' : ''}>
            <span>Minutos (05, 10...)</span>
          </label>
          ${active24h ? `
            <label class="toggle-inline">
              <input type="checkbox" id="toggle-24h-hints" ${show24hHints ? 'checked' : ''}>
              <span>Ajuda 13h–23h no relógio</span>
            </label>
          ` : ''}
        </div>
      </div>
    `;

    let modeBody = '';

    if (mode === 'explore') {
      const period = getPeriodInfo(currentHour);
      const trick = explain24hTrick(currentHour);
      const isPm = currentHour >= 12;

      modeBody = `
        <div class="clock-stage">
          <div id="clock-svg-wrap" class="clock-svg-wrap">
            ${renderAnalogClockSvg(currentHour, currentMinute, { size: 290, showMinuteHints, show24hHints: use24h && show24hHints, interactive: true })}
          </div>
          <div class="clock-side-panel">
            ${use24h ? `
              <div class="period-switch" role="group" aria-label="Período do dia">
                <button type="button" class="chip ${!isPm ? 'is-active' : ''}" id="btn-set-am">☀️ Antes do meio-dia (00h–11h)</button>
                <button type="button" class="chip ${isPm ? 'is-active' : ''}" id="btn-set-pm">🌙 Depois do meio-dia (12h–23h)</button>
              </div>
              <span class="period-badge" id="clock-period-live">${period.emoji} ${period.label}</span>
            ` : ''}

            <div class="digital-readout" id="clock-digital-live">${formatDigital(currentHour, currentMinute, { is24h: use24h })}</div>
            <p class="words-readout" id="clock-words-live">${formatTimeInWords(currentHour, currentMinute, { is24h: use24h })}</p>

            ${use24h ? `
              <div class="trick-card" id="clock-trick-live">
                <span class="trick-formula">${trick.formula}</span>
                <p>${trick.text}</p>
              </div>
            ` : ''}

            <button type="button" class="btn btn-primary" id="clock-speak">🔊 Ouvir as horas</button>

            <div class="drag-selector" role="group" aria-label="Qual ponteiro girar com o dedo">
              <span>Girar com o dedo:</span>
              <button type="button" class="chip ${dragTarget === 'minute' ? 'is-active' : ''}" data-drag="minute">Minutos (Azul)</button>
              <button type="button" class="chip ${dragTarget === 'hour' ? 'is-active' : ''}" data-drag="hour">Horas (Laranja)</button>
            </div>

            <div class="clock-step-grid">
              <button type="button" class="btn btn-secondary" data-step-h="-1">-1 hora</button>
              <button type="button" class="btn btn-secondary" data-step-h="1">+1 hora</button>
              <button type="button" class="btn btn-secondary" data-step-m="-5">-5 min</button>
              <button type="button" class="btn btn-secondary" data-step-m="5">+5 min</button>
              <button type="button" class="btn btn-ghost" data-step-m="-1">-1 min</button>
              <button type="button" class="btn btn-ghost" data-step-m="1">+1 min</button>
            </div>
          </div>
        </div>
      `;
    } else if (mode === 'read') {
      const period = getPeriodInfo(targetTime.hour);
      modeBody = `
        ${use24h ? `
          <div class="clock-target-banner">
            <span class="period-badge is-large">${period.emoji} ${period.label}</span>
            <span>Qual é esse horário no <strong>relógio digital 24h</strong>?</span>
          </div>
        ` : ''}
        <div class="clock-stage">
          <div id="clock-svg-wrap" class="clock-svg-wrap">
            ${renderAnalogClockSvg(currentHour, currentMinute, { size: 280, showMinuteHints, show24hHints: use24h && show24hHints, interactive: false })}
          </div>
          <div class="clock-side-panel">
            ${!use24h ? '<p class="exercise-prompt">Que horas este relógio está marcando?</p>' : ''}
            <div class="time-options-grid">
              ${readOptions
                .map((opt) => {
                  const isTarget = use24h
                    ? (opt.hour === targetTime.hour && opt.minute === targetTime.minute)
                    : (opt.hour % 12 === targetTime.hour % 12 && opt.minute === targetTime.minute);
                  const cls = solved && isTarget ? 'time-option is-correct' : 'time-option';
                  return `
                    <button type="button" class="${cls}" data-opt-h="${opt.hour}" data-opt-m="${opt.minute}" ${solved ? 'disabled' : ''}>
                      <span class="time-opt-digital">${formatDigital(opt.hour, opt.minute, { is24h: use24h })}</span>
                      <span class="time-opt-words">${formatTimeInWords(opt.hour, opt.minute, { is24h: use24h })}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
            ${solved ? `<button type="button" class="btn btn-accent btn-lg" id="clock-next">Próximo relógio →</button>` : ''}
          </div>
        </div>
      `;
    } else if (mode === 'set') {
      const period = getPeriodInfo(targetTime.hour);
      const trick = explain24hTrick(targetTime.hour, 'to-analog');
      modeBody = `
        <div class="clock-target-banner">
          ${use24h ? `<span class="period-badge">${period.emoji} ${period.label}</span>` : ''}
          <span>Ajuste os ponteiros para:</span>
          <strong>${formatDigital(targetTime.hour, targetTime.minute, { is24h: use24h })}</strong>
          <span class="target-words">(${formatTimeInWords(targetTime.hour, targetTime.minute, { is24h: use24h })})</span>
          <button type="button" class="btn btn-secondary btn-sm" id="clock-speak-target">🔊 Ouvir</button>
          ${use24h && !solved ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-trick">💡 ${showTrickHint ? 'Esconder dica' : 'Dica do −12'}</button>` : ''}
        </div>

        ${use24h && showTrickHint ? `
          <div class="trick-card is-highlight">
            <span class="trick-formula">${trick.formula}</span>
            <p>${trick.text}</p>
          </div>
        ` : ''}

        <div class="clock-stage">
          <div id="clock-svg-wrap" class="clock-svg-wrap">
            ${renderAnalogClockSvg(currentHour, currentMinute, { size: 285, showMinuteHints, show24hHints: use24h && show24hHints, interactive: !solved })}
          </div>
          <div class="clock-side-panel">
            <div class="drag-selector" role="group" aria-label="Escolher ponteiro para girar">
              <span>Arrastar no relógio:</span>
              <button type="button" class="chip ${dragTarget === 'minute' ? 'is-active' : ''}" data-drag="minute">Minutos (Azul)</button>
              <button type="button" class="chip ${dragTarget === 'hour' ? 'is-active' : ''}" data-drag="hour">Horas (Laranja)</button>
            </div>

            <div class="clock-step-grid">
              <button type="button" class="btn btn-secondary" data-step-h="-1" ${solved ? 'disabled' : ''}>-1 hora</button>
              <button type="button" class="btn btn-secondary" data-step-h="1" ${solved ? 'disabled' : ''}>+1 hora</button>
              <button type="button" class="btn btn-secondary" data-step-m="-5" ${solved ? 'disabled' : ''}>-5 min</button>
              <button type="button" class="btn btn-secondary" data-step-m="5" ${solved ? 'disabled' : ''}>+5 min</button>
              <button type="button" class="btn btn-ghost" data-step-m="-1" ${solved ? 'disabled' : ''}>-1 min</button>
              <button type="button" class="btn btn-ghost" data-step-m="1" ${solved ? 'disabled' : ''}>+1 min</button>
            </div>

            <div class="action-row">
              ${
                !solved
                  ? `<button type="button" class="btn btn-primary btn-lg" id="clock-check-set">✓ Conferir horário</button>`
                  : `<button type="button" class="btn btn-accent btn-lg" id="clock-next">Próximo desafio →</button>`
              }
            </div>
          </div>
        </div>
      `;
    } else {
      // MODO CONVERSOR 24H (+12 / -12)
      const period = getPeriodInfo(targetTime.hour);
      const dirChips = `
        <div class="chip-row" role="group" aria-label="Tipo de conversão 24 horas">
          <button type="button" class="chip ${convertDirPref === 'mixed' ? 'is-active' : ''}" data-conv-dir="mixed">🔄 Misturado</button>
          <button type="button" class="chip ${convertDirPref === 'to-digital' ? 'is-active' : ''}" data-conv-dir="to-digital">🕒 Ponteiros → Digital 24h (+12)</button>
          <button type="button" class="chip ${convertDirPref === 'to-analog' ? 'is-active' : ''}" data-conv-dir="to-analog">📱 Digital 24h → Ponteiros (−12)</button>
        </div>
      `;

      if (currentConvertDir === 'to-digital') {
        const trick = explain24hTrick(targetTime.hour, 'to-digital');
        const h12Face = targetTime.hour % 12 === 0 ? 12 : targetTime.hour % 12;
        modeBody = `
          ${dirChips}
          <div class="clock-target-banner">
            <span class="period-badge is-large">${period.emoji} ${period.label}</span>
            <span>Passe este relógio de ponteiros para o <strong>digital de 24 horas</strong>!</span>
            ${!solved ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-trick">💡 ${showTrickHint ? 'Esconder dica' : 'Ajuda do +12'}</button>` : ''}
          </div>

          ${showTrickHint ? `
            <div class="trick-card is-highlight">
              <span class="trick-formula">${targetTime.hour >= 13 ? `${h12Face} + 12 = ?` : trick.formula}</span>
              <p>${targetTime.hour >= 13
                ? `O ponteiro curto está no <strong>${h12Face}</strong> e já passou do meio-dia! Some <strong>+12</strong> para achar a hora 24h.`
                : trick.text}</p>
            </div>
          ` : ''}

          <div class="clock-stage">
            <div id="clock-svg-wrap" class="clock-svg-wrap">
              ${renderAnalogClockSvg(currentHour, currentMinute, { size: 275, showMinuteHints, show24hHints, interactive: false })}
            </div>
            <div class="clock-side-panel">
              <p class="digital-editor-label">Seu relógio digital (24h):</p>
              <div class="digital-editor">
                <div class="digital-col">
                  <button type="button" class="btn btn-secondary btn-sm" data-guess-h="1" ${solved ? 'disabled' : ''}>▲ +1h</button>
                  <span class="digital-box">${String(guessHour24).padStart(2, '0')}</span>
                  <button type="button" class="btn btn-secondary btn-sm" data-guess-h="-1" ${solved ? 'disabled' : ''}>▼ -1h</button>
                </div>
                <span class="digital-colon">:</span>
                <div class="digital-col">
                  <button type="button" class="btn btn-secondary btn-sm" data-guess-m="5" ${solved ? 'disabled' : ''}>▲ +5m</button>
                  <span class="digital-box">${String(guessMinute).padStart(2, '0')}</span>
                  <button type="button" class="btn btn-secondary btn-sm" data-guess-m="-5" ${solved ? 'disabled' : ''}>▼ -5m</button>
                </div>
              </div>

              <div class="quick-12-row">
                <button type="button" class="btn btn-ghost btn-sm" data-guess-h="12" ${solved ? 'disabled' : ''}>⚡ Somar +12h</button>
                <button type="button" class="btn btn-ghost btn-sm" data-guess-h="-12" ${solved ? 'disabled' : ''}>⚡ Tirar −12h</button>
                ${level === 'master' ? `
                  <button type="button" class="btn btn-ghost btn-sm" data-guess-m="-1" ${solved ? 'disabled' : ''}>-1m</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-guess-m="1" ${solved ? 'disabled' : ''}>+1m</button>
                ` : ''}
              </div>

              <div class="action-row">
                ${
                  !solved
                    ? `<button type="button" class="btn btn-primary btn-lg" id="clock-check-convert">✓ Conferir 24h</button>`
                    : `<button type="button" class="btn btn-accent btn-lg" id="clock-next">Próxima conversão →</button>`
                }
              </div>
            </div>
          </div>
        `;
      } else {
        const trick = explain24hTrick(targetTime.hour, 'to-analog');
        modeBody = `
          ${dirChips}
          <div class="clock-target-banner">
            <span class="period-badge is-large">${period.emoji} ${period.label}</span>
            <span>No digital 24h são:</span>
            <strong>${formatDigital(targetTime.hour, targetTime.minute, { is24h: true })}</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="clock-speak-target">🔊 Ouvir</button>
            ${!solved ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-trick">💡 ${showTrickHint ? 'Esconder dica' : 'Usar tática do −12'}</button>` : ''}
          </div>

          ${showTrickHint ? `
            <div class="trick-card is-highlight">
              <span class="trick-formula">${trick.formula}</span>
              <p>${trick.text}</p>
            </div>
          ` : ''}

          <div class="clock-stage">
            <div id="clock-svg-wrap" class="clock-svg-wrap">
              ${renderAnalogClockSvg(currentHour, currentMinute, { size: 280, showMinuteHints, show24hHints, interactive: !solved })}
            </div>
            <div class="clock-side-panel">
              <p class="exercise-prompt">Gire os ponteiros para mostrar <strong>${formatDigital(targetTime.hour, targetTime.minute, { is24h: true })}</strong>!</p>

              <div class="drag-selector" role="group" aria-label="Escolher ponteiro para girar">
                <span>Girar no dedo:</span>
                <button type="button" class="chip ${dragTarget === 'minute' ? 'is-active' : ''}" data-drag="minute">Minutos (Azul)</button>
                <button type="button" class="chip ${dragTarget === 'hour' ? 'is-active' : ''}" data-drag="hour">Horas (Laranja)</button>
              </div>

              <div class="clock-step-grid">
                <button type="button" class="btn btn-secondary" data-step-h="-1" ${solved ? 'disabled' : ''}>-1 hora</button>
                <button type="button" class="btn btn-secondary" data-step-h="1" ${solved ? 'disabled' : ''}>+1 hora</button>
                <button type="button" class="btn btn-secondary" data-step-m="-5" ${solved ? 'disabled' : ''}>-5 min</button>
                <button type="button" class="btn btn-secondary" data-step-m="5" ${solved ? 'disabled' : ''}>+5 min</button>
                <button type="button" class="btn btn-ghost" data-step-m="-1" ${solved ? 'disabled' : ''}>-1 min</button>
                <button type="button" class="btn btn-ghost" data-step-m="1" ${solved ? 'disabled' : ''}>+1 min</button>
              </div>

              <div class="action-row">
                ${
                  !solved
                    ? `<button type="button" class="btn btn-primary btn-lg" id="clock-check-convert-analog">✓ Conferir ponteiros</button>`
                    : `<button type="button" class="btn btn-accent btn-lg" id="clock-next">Próxima conversão →</button>`
                }
              </div>
            </div>
          </div>
        `;
      }
    }

    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header">
          <div class="module-header-row">
            <h2>Relógio Analógico &amp; 24 Horas</h2>
            <div class="module-header-btns">
              <button type="button" class="btn btn-ghost btn-sm" id="btn-clock-inst">🔊 Ponteiros</button>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-clock-24h-inst">🔊 Ouvir truque do −12</button>
            </div>
          </div>
          <p>Aprenda a ler os ponteiros e converter facilmente para o <strong>relógio digital 24h</strong> usando o truque do <strong>+12 / −12</strong>!</p>
        </header>

        <div class="submode-bar" role="tablist" aria-label="Modos do Relógio">
          <button type="button" role="tab" class="submode-btn ${mode === 'explore' ? 'is-active' : ''}" aria-selected="${mode === 'explore'}" data-clock-mode="explore">
            🧭 Explorar Livre
          </button>
          <button type="button" role="tab" class="submode-btn ${mode === 'convert24' ? 'is-active' : ''}" aria-selected="${mode === 'convert24'}" data-clock-mode="convert24">
            ☀️🌙 Conversor 24h (−12)
          </button>
          <button type="button" role="tab" class="submode-btn ${mode === 'read' ? 'is-active' : ''}" aria-selected="${mode === 'read'}" data-clock-mode="read">
            👀 Que horas são?
          </button>
          <button type="button" role="tab" class="submode-btn ${mode === 'set' ? 'is-active' : ''}" aria-selected="${mode === 'set'}" data-clock-mode="set">
            ✋ Ajustar Ponteiros
          </button>
        </div>

        ${levelChips}

        <div class="exercise-card">
          ${toolbar}
          ${modeBody}
          <div id="clock-feedback" class="${feedbackClass || 'feedback-box'}" role="status" aria-live="polite">
            ${feedbackHtml}
          </div>
        </div>
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-clock-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speech.stop();
        mode = btn.dataset.clockMode;
        if (mode === 'explore') {
          feedbackHtml = '';
          feedbackClass = '';
          render();
        } else {
          startNewChallenge();
        }
      });
    });

    container.querySelectorAll('[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        level = btn.dataset.level;
        startNewChallenge();
      });
    });

    container.querySelectorAll('[data-conv-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        convertDirPref = btn.dataset.convDir;
        startNewChallenge();
      });
    });

    container.querySelector('#toggle-24h')?.addEventListener('change', (e) => {
      use24h = e.target.checked;
      if (mode === 'explore') render();
      else startNewChallenge();
    });

    container.querySelector('#toggle-minute-hints')?.addEventListener('change', (e) => {
      showMinuteHints = e.target.checked;
      render();
    });

    container.querySelector('#toggle-24h-hints')?.addEventListener('change', (e) => {
      show24hHints = e.target.checked;
      render();
    });

    container.querySelector('#btn-set-am')?.addEventListener('click', () => {
      if (currentHour >= 12) currentHour -= 12;
      speech.playTick();
      render();
    });

    container.querySelector('#btn-set-pm')?.addEventListener('click', () => {
      if (currentHour < 12) currentHour += 12;
      speech.playTick();
      render();
    });

    container.querySelector('#btn-toggle-trick')?.addEventListener('click', () => {
      showTrickHint = !showTrickHint;
      render();
    });

    container.querySelectorAll('[data-drag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dragTarget = btn.dataset.drag;
        render();
      });
    });

    container.querySelectorAll('[data-step-h]').forEach((btn) => {
      btn.addEventListener('click', () => adjustTime(Number(btn.dataset.stepH), 0));
    });

    container.querySelectorAll('[data-step-m]').forEach((btn) => {
      btn.addEventListener('click', () => adjustTime(0, Number(btn.dataset.stepM)));
    });

    container.querySelectorAll('[data-guess-h]').forEach((btn) => {
      btn.addEventListener('click', () => adjustGuessDigital(Number(btn.dataset.guessH), 0));
    });

    container.querySelectorAll('[data-guess-m]').forEach((btn) => {
      btn.addEventListener('click', () => adjustGuessDigital(0, Number(btn.dataset.guessM)));
    });

    container.querySelector('#btn-clock-inst')?.addEventListener('click', () => {
      speech.speakUi('inst-clock', 'O ponteiro curto laranja mostra as horas. O ponteiro longo azul mostra os minutos.');
    });

    container.querySelector('#btn-clock-24h-inst')?.addEventListener('click', () => {
      speech.speakUi('inst-clock-24h', 'Truque rápido do relógio de 24 horas: depois do meio-dia, faça menos 12 para achar o ponteiro, ou some mais 12 para passar para o relógio digital!');
    });

    container.querySelector('#clock-speak')?.addEventListener('click', () => {
      speech.speakClock(currentHour, currentMinute, {
        is24h: use24h,
        fallbackText: formatTimeInWords(currentHour, currentMinute, { is24h: use24h })
      });
    });

    container.querySelector('#clock-speak-target')?.addEventListener('click', () => {
      const is24 = mode === 'convert24' || use24h;
      speech.speakClock(targetTime.hour, targetTime.minute, {
        is24h: is24,
        fallbackText: formatTimeInWords(targetTime.hour, targetTime.minute, { is24h: is24 })
      });
    });

    container.querySelectorAll('.time-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleReadAnswer(Number(btn.dataset.optH), Number(btn.dataset.optM));
      });
    });

    container.querySelector('#clock-check-set')?.addEventListener('click', () => checkSetAnswer(false));
    container.querySelector('#clock-check-convert-analog')?.addEventListener('click', () => checkSetAnswer(true));
    container.querySelector('#clock-check-convert')?.addEventListener('click', checkConvertToDigital);
    container.querySelector('#clock-next')?.addEventListener('click', startNewChallenge);

    const canDrag =
      mode === 'explore' ||
      (mode === 'set' && !solved) ||
      (mode === 'convert24' && currentConvertDir === 'to-analog' && !solved);

    const wrap = container.querySelector('#clock-svg-wrap');
    if (wrap && canDrag) {
      let dragging = false;

      wrap.addEventListener('pointerdown', (e) => {
        dragging = true;
        wrap.setPointerCapture(e.pointerId);
        const svgEl = wrap.querySelector('svg');
        if (svgEl) updateClockFromPointer(svgEl, e.clientX, e.clientY);
      });

      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const svgEl = wrap.querySelector('svg');
        if (svgEl) updateClockFromPointer(svgEl, e.clientX, e.clientY);
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        speech.playTick();
      };
      wrap.addEventListener('pointerup', endDrag);
      wrap.addEventListener('pointercancel', endDrag);
    }
  }

  render();

  return {
    destroy() {
      speech.stop();
    }
  };
}
