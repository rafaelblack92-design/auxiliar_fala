import { speech } from '../speech.js';

const HOUR_NAMES = [
  'doze', 'uma', 'duas', 'três', 'quatro', 'cinco',
  'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'
];

const MINUTE_NAMES = {
  0: '', 1: 'um', 2: 'dois', 3: 'três', 4: 'quatro', 5: 'cinco',
  6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez',
  11: 'onze', 12: 'doze', 13: 'treze', 14: 'quatorze', 15: 'quinze',
  16: 'dezesseis', 17: 'dezessete', 18: 'dezoito', 19: 'dezenove', 20: 'vinte',
  25: 'vinte e cinco', 30: 'trinta', 35: 'trinta e cinco', 40: 'quarenta',
  45: 'quarenta e cinco', 50: 'cinquenta', 55: 'cinquenta e cinco'
};

export function numberToMinuteWords(m) {
  if (MINUTE_NAMES[m] !== undefined) return MINUTE_NAMES[m];
  const tens = Math.floor(m / 10) * 10;
  const units = m % 10;
  const tensNames = { 20: 'vinte', 30: 'trinta', 40: 'quarenta', 50: 'cinquenta' };
  return `${tensNames[tens]} e ${MINUTE_NAMES[units]}`;
}

export function formatDigital(hour, minute) {
  const h = hour === 0 ? 12 : hour;
  return `${String(h).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function formatTimeInWords(hour, minute) {
  const h = hour === 0 ? 12 : hour;
  const hWord = HOUR_NAMES[h];
  const nextH = h === 12 ? 1 : h + 1;
  const nextWord = HOUR_NAMES[nextH];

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

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Gera SVG nítido de relógio analógico.
 * Também exportado para ser reutilizado nas folhas A4 de impressão!
 */
export function renderAnalogClockSvg(hour, minute, {
  size = 290,
  showMinuteHints = true,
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
    const rx = cx + 95 * Math.cos(angle);
    const ry = cy + 95 * Math.sin(angle);
    numbers.push(
      `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="20" font-weight="700" fill="#1E293B">${h}</text>`
    );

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

    const hx = cx + 62 * Math.cos(hAngle);
    const hy = cy + 62 * Math.sin(hAngle);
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
      ${ticks.join('')}
      ${numbers.join('')}
      ${hands}
      <circle cx="${cx}" cy="${cy}" r="8" fill="#0F172A"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#FFFFFF"/>
    </svg>
  `;
}

function randomTimeForLevel(level) {
  const hour = Math.floor(Math.random() * 12) + 1;
  let minute = 0;
  if (level === 'easy') {
    minute = Math.random() < 0.5 ? 0 : 30;
  } else if (level === 'medium') {
    const opts = [0, 15, 30, 45];
    minute = opts[Math.floor(Math.random() * opts.length)];
  } else if (level === 'hard') {
    minute = Math.floor(Math.random() * 12) * 5;
  } else {
    minute = Math.floor(Math.random() * 60);
  }
  return { hour, minute };
}

function generateDistractorTimes(target, level) {
  const seen = new Set([formatDigital(target.hour, target.minute)]);
  const options = [target];
  let guard = 0;
  while (options.length < 4 && guard < 80) {
    guard++;
    const cand = randomTimeForLevel(level);
    // Mistura algumas armadilhas clássicas (trocar hora/minuto ou +-1 hora)
    if (guard === 1 && target.minute % 5 === 0 && target.minute > 0) {
      const swappedH = target.minute / 5;
      const swappedM = (target.hour % 12) * 5;
      const key = formatDigital(swappedH, swappedM);
      if (!seen.has(key)) {
        seen.add(key);
        options.push({ hour: swappedH, minute: swappedM });
        continue;
      }
    }
    const key = formatDigital(cand.hour, cand.minute);
    if (!seen.has(key)) {
      seen.add(key);
      options.push(cand);
    }
  }
  // Embaralha
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

export function createClockModule(container, { recordResult }) {
  let mode = 'explore'; // 'explore' | 'read' | 'set'
  let level = 'medium'; // 'easy' | 'medium' | 'hard' | 'master'
  let showMinuteHints = true;
  let dragTarget = 'minute'; // 'minute' | 'hour'

  // Estado do relógio atual
  let currentHour = 3;
  let currentMinute = 15;

  // Estado dos desafios
  let targetTime = { hour: 4, minute: 30 };
  let readOptions = [];
  let solved = false;
  let feedbackHtml = '';
  let feedbackClass = '';

  function startNewChallenge() {
    solved = false;
    feedbackHtml = '';
    feedbackClass = '';
    targetTime = randomTimeForLevel(level);
    if (mode === 'read') {
      currentHour = targetTime.hour;
      currentMinute = targetTime.minute;
      readOptions = generateDistractorTimes(targetTime, level);
    } else if (mode === 'set') {
      currentHour = 12;
      currentMinute = 0;
    }
    render();
  }

  function adjustTime(deltaHours, deltaMinutes) {
    let total = ((currentHour % 12) * 60) + currentMinute + deltaHours * 60 + deltaMinutes;
    total = ((total % 720) + 720) % 720;
    const h = Math.floor(total / 60);
    currentHour = h === 0 ? 12 : h;
    currentMinute = total % 60;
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

    if (dragTarget === 'hour') {
      const h = Math.round(deg / 30) % 12;
      currentHour = h === 0 ? 12 : h;
    } else {
      let step = 1;
      if (mode === 'set' && level === 'easy') step = 30;
      else if (mode === 'set' && level === 'medium') step = 15;
      else if (mode === 'set' && level === 'hard') step = 5;

      const rawMin = Math.round(deg / 6) % 60;
      const snapped = (Math.round(rawMin / step) * step) % 60;
      const prev = currentMinute;
      // Detecta cruzamento das 12 para avançar/voltar a hora naturalmente!
      if (prev >= 45 && snapped <= 15) {
        currentHour = currentHour === 12 ? 1 : currentHour + 1;
      } else if (prev <= 15 && snapped >= 45) {
        currentHour = currentHour === 1 ? 12 : currentHour - 1;
      }
      currentMinute = snapped;
    }

    // Atualiza apenas o SVG e o texto sem recriar os listeners durante o drag
    const wrap = container.querySelector('#clock-svg-wrap');
    if (wrap) {
      wrap.innerHTML = renderAnalogClockSvg(currentHour, currentMinute, {
        size: 290,
        showMinuteHints,
        interactive: true
      });
    }
    const digitalEl = container.querySelector('#clock-digital-live');
    if (digitalEl) digitalEl.textContent = formatDigital(currentHour, currentMinute);
    const wordsEl = container.querySelector('#clock-words-live');
    if (wordsEl) wordsEl.textContent = formatTimeInWords(currentHour, currentMinute);
  }

  function handleReadAnswer(h, m) {
    if (solved) return;
    const isCorrect = h === targetTime.hour && m === targetTime.minute;
    recordResult('relogio', isCorrect);

    if (isCorrect) {
      solved = true;
      speech.playSuccess();
      feedbackClass = 'feedback-box is-success';
      feedbackHtml = `
        <strong>Acertou em cheio!</strong> O relógio marca
        <span class="feedback-word">${formatDigital(targetTime.hour, targetTime.minute)}</span> —
        ${formatTimeInWords(targetTime.hour, targetTime.minute)}.
      `;
      render();
      container.querySelector('#clock-next')?.focus();
    } else {
      speech.playGentleHint();
      feedbackClass = 'feedback-box is-hint';
      feedbackHtml = `
        <strong>Quase!</strong> Dica: olhe primeiro o ponteiro <strong>curto (laranja)</strong> para a hora,
        e depois o ponteiro <strong>longo (azul)</strong> contando de 5 em 5 para os minutos!
      `;
      render();
    }
  }

  function checkSetAnswer() {
    if (solved) return;
    const isCorrect = currentHour === targetTime.hour && currentMinute === targetTime.minute;
    recordResult('relogio', isCorrect);

    if (isCorrect) {
      solved = true;
      speech.playSuccess();
      feedbackClass = 'feedback-box is-success';
      feedbackHtml = `
        <strong>Perfeito!</strong> Você ajustou direitinho para
        <span class="feedback-word">${formatDigital(targetTime.hour, targetTime.minute)}</span>!
      `;
      render();
      container.querySelector('#clock-next')?.focus();
    } else {
      speech.playGentleHint();
      const hourDiff = currentHour !== targetTime.hour;
      const minDiff = currentMinute !== targetTime.minute;
      let tip = '';
      if (hourDiff && minDiff) {
        tip = `Ainda falta ajustar os dois ponteiros. Você colocou <strong>${formatDigital(currentHour, currentMinute)}</strong>.`;
      } else if (hourDiff) {
        tip = `Os minutos estão certinhos! Só falta girar o ponteiro <strong>laranja (horas)</strong>. Agora está em <strong>${formatDigital(currentHour, currentMinute)}</strong>.`;
      } else {
        tip = `A hora está certinha! Só falta ajustar o ponteiro <strong>azul (minutos)</strong>. Agora está em <strong>${formatDigital(currentHour, currentMinute)}</strong>.`;
      }
      feedbackClass = 'feedback-box is-hint';
      feedbackHtml = `<strong>Quase lá!</strong> ${tip}`;
      render();
    }
  }

  function render() {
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

    const legendAndHint = `
      <div class="clock-toolbar">
        <div class="clock-legend">
          <span class="legend-item"><span class="dot dot-hour"></span> Curto = Horas</span>
          <span class="legend-item"><span class="dot dot-min"></span> Longo = Minutos</span>
        </div>
        <label class="toggle-inline">
          <input type="checkbox" id="toggle-minute-hints" ${showMinuteHints ? 'checked' : ''}>
          <span>Mostrar dica dos minutos (05, 10, 15...)</span>
        </label>
      </div>
    `;

    const isInteractive = mode === 'explore' || (mode === 'set' && !solved);

    let modeBody = '';

    if (mode === 'explore') {
      modeBody = `
        <div class="clock-stage">
          <div id="clock-svg-wrap" class="clock-svg-wrap">
            ${renderAnalogClockSvg(currentHour, currentMinute, { size: 290, showMinuteHints, interactive: true })}
          </div>
          <div class="clock-side-panel">
            <div class="digital-readout" id="clock-digital-live">${formatDigital(currentHour, currentMinute)}</div>
            <p class="words-readout" id="clock-words-live">${formatTimeInWords(currentHour, currentMinute)}</p>
            <button type="button" class="btn btn-primary" id="clock-speak">🔊 Ouvir as horas</button>

            <div class="drag-selector" role="group" aria-label="Qual ponteiro girar com o dedo">
              <span>Girar com o dedo:</span>
              <button type="button" class="chip ${dragTarget === 'minute' ? 'is-active' : ''}" data-drag="minute">Ponteiro Azul (Minutos)</button>
              <button type="button" class="chip ${dragTarget === 'hour' ? 'is-active' : ''}" data-drag="hour">Ponteiro Laranja (Horas)</button>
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
      modeBody = `
        <div class="clock-stage">
          <div id="clock-svg-wrap" class="clock-svg-wrap">
            ${renderAnalogClockSvg(currentHour, currentMinute, { size: 280, showMinuteHints, interactive: false })}
          </div>
          <div class="clock-side-panel">
            <p class="exercise-prompt">Que horas este relógio está marcando?</p>
            <div class="time-options-grid">
              ${readOptions
                .map((opt) => {
                  const isTarget = opt.hour === targetTime.hour && opt.minute === targetTime.minute;
                  const cls = solved && isTarget ? 'time-option is-correct' : 'time-option';
                  return `
                    <button type="button" class="${cls}" data-opt-h="${opt.hour}" data-opt-m="${opt.minute}" ${solved ? 'disabled' : ''}>
                      <span class="time-opt-digital">${formatDigital(opt.hour, opt.minute)}</span>
                      <span class="time-opt-words">${formatTimeInWords(opt.hour, opt.minute)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
            ${solved ? `<button type="button" class="btn btn-accent btn-lg" id="clock-next">Próximo relógio →</button>` : ''}
          </div>
        </div>
      `;
    } else {
      modeBody = `
        <div class="clock-target-banner">
          <span>Ajuste os ponteiros para:</span>
          <strong>${formatDigital(targetTime.hour, targetTime.minute)}</strong>
          <span class="target-words">(${formatTimeInWords(targetTime.hour, targetTime.minute)})</span>
          <button type="button" class="btn btn-secondary btn-sm" id="clock-speak-target">🔊 Ouvir</button>
        </div>

        <div class="clock-stage">
          <div id="clock-svg-wrap" class="clock-svg-wrap">
            ${renderAnalogClockSvg(currentHour, currentMinute, { size: 285, showMinuteHints, interactive: isInteractive })}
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
    }

    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header">
          <h2>Relógio Analógico</h2>
          <p>Explore como os ponteiros se movem, treine ler as horas e ajuste o relógio com o dedo!</p>
        </header>

        <div class="submode-bar" role="tablist" aria-label="Modos do Relógio">
          <button type="button" role="tab" class="submode-btn ${mode === 'explore' ? 'is-active' : ''}" aria-selected="${mode === 'explore'}" data-clock-mode="explore">
            🧭 Explorar Livre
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
          ${legendAndHint}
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

    container.querySelector('#toggle-minute-hints')?.addEventListener('change', (e) => {
      showMinuteHints = e.target.checked;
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

    container.querySelector('#clock-speak')?.addEventListener('click', () => {
      speech.speak(formatTimeInWords(currentHour, currentMinute));
    });

    container.querySelector('#clock-speak-target')?.addEventListener('click', () => {
      speech.speak(formatTimeInWords(targetTime.hour, targetTime.minute));
    });

    container.querySelectorAll('.time-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleReadAnswer(Number(btn.dataset.optH), Number(btn.dataset.optM));
      });
    });

    container.querySelector('#clock-check-set')?.addEventListener('click', checkSetAnswer);
    container.querySelector('#clock-next')?.addEventListener('click', startNewChallenge);

    // Interação de arrastar diretamente no mostrador (Pointer Events: mouse + toque)
    const wrap = container.querySelector('#clock-svg-wrap');
    if (wrap && (mode === 'explore' || (mode === 'set' && !solved))) {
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
