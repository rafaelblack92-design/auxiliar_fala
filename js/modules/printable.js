import { WORDS, FILL_CHALLENGES } from '../data/words.js';
import { renderAnalogClockSvg, formatDigital, formatTimeInWords, getPeriodInfo } from './clock.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function randomClockBatch(count, level, is24h = false) {
  const used = new Set();
  const list = [];
  let guard = 0;
  while (list.length < count && guard < 120) {
    guard++;
    let hour;
    if (is24h) {
      // Mistura 3 horários depois do meio-dia (13h-23h) e 1 de manhã/meia-noite para praticar +12/-12
      hour = list.length < 3 ? (Math.floor(Math.random() * 11) + 13) : Math.floor(Math.random() * 12);
    } else {
      hour = Math.floor(Math.random() * 12) + 1;
    }
    let minute = 0;
    if (level === 'easy') minute = Math.random() < 0.5 ? 0 : 30;
    else if (level === 'medium') minute = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
    else minute = Math.floor(Math.random() * 12) * 5;

    const key = formatDigital(hour, minute, { is24h });
    if (!used.has(key)) {
      used.add(key);
      list.push({ hour, minute });
    }
  }
  return shuffle(list);
}

export function createPrintableModule(container) {
  const config = {
    includeLR: true,
    includeChXLh: true,
    includeMoreOrtho: true,
    includeSyllables: true,
    includeReadClocks: true,
    includeDrawClocks: true,
    showSyllableBoxes: true,
    showClockHints: true,
    clockUse24h: true,
    show24hRing: false,
    clockLevel: 'medium',
    includeAnswerKey: true
  };

  let sheetData = null;

  function generateSheetData() {
    const lrItems = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'lr')).slice(0, 8);
    const chxItems = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'ch-x')).slice(0, 4);
    const lhNhItems = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'lh' || c.mode === 'nh')).slice(0, 4);
    const moreOrthoItems = shuffle(
      FILL_CHALLENGES.filter((c) => ['rr', 'som-s', 'm-n', 'surdas', 'l-u', 'g-j', 's-z'].includes(c.mode))
    ).slice(0, 8);

    const syllablesItems = shuffle(WORDS.filter((w) => w.syllables.length >= 2)).slice(0, 8);

    const readClocks = randomClockBatch(4, config.clockLevel, config.clockUse24h);
    const drawClocks = randomClockBatch(4, config.clockLevel, config.clockUse24h);

    sheetData = {
      lrItems,
      mixedDigraphs: shuffle([...chxItems, ...lhNhItems]),
      moreOrthoItems,
      syllablesItems,
      readClocks,
      drawClocks
    };
  }

  function renderWorksheetHtml() {
    if (!sheetData) generateSheetData();
    let sectionNum = 1;
    const sections = [];
    const answers = [];

    if (config.includeLR) {
      const num = sectionNum++;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Complete com o encontro de letras certo (com L ou R):</h3>
          <p class="sheet-tip">Leia em voz alta devagar para sentir o L ou o R na palavra!</p>
          <div class="sheet-grid-2">
            ${sheetData.lrItems
              .map(
                (item, idx) => `
              <div class="sheet-item">
                <span class="sheet-num">${idx + 1})</span>
                <span class="sheet-word">${escapeHtml(item.before)}<span class="sheet-blank">____</span>${escapeHtml(item.after)}</span>
                <span class="sheet-choices">(${item.options.map((o) => o.toUpperCase()).join(' / ')})</span>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Encontros L/R:</strong>
          ${sheetData.lrItems.map((it, i) => `${i + 1}) ${escapeHtml(it.word)}`).join(' · ')}
        </div>
      `);
    }

    if (config.includeChXLh) {
      const num = sectionNum++;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Complete com LH, NH, CH ou X:</h3>
          <p class="sheet-tip">Lembrete: depois de ditongo (ei, ai), quase sempre usamos <strong>X</strong> (ex.: peixe, caixa).</p>
          <div class="sheet-grid-2">
            ${sheetData.mixedDigraphs
              .map(
                (item, idx) => `
              <div class="sheet-item">
                <span class="sheet-num">${idx + 1})</span>
                <span class="sheet-word">${escapeHtml(item.before)}<span class="sheet-blank">____</span>${escapeHtml(item.after)}</span>
                <span class="sheet-choices">(${item.options.map((o) => o.toUpperCase()).join(' / ')})</span>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. LH / NH / CH / X:</strong>
          ${sheetData.mixedDigraphs.map((it, i) => `${i + 1}) ${escapeHtml(it.word)}`).join(' · ')}
        </div>
      `);
    }

    if (config.includeMoreOrtho) {
      const num = sectionNum++;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Desafio de Ortografia (R/RR, S/SS/Ç, L/U, G/J, S/Z, M/N):</h3>
          <p class="sheet-tip">Lembrete: antes de <strong>P</strong> e <strong>B</strong> usamos <strong>M</strong>; entre vogais, som forte de R usa <strong>RR</strong>.</p>
          <div class="sheet-grid-2">
            ${sheetData.moreOrthoItems
              .map(
                (item, idx) => `
              <div class="sheet-item">
                <span class="sheet-num">${idx + 1})</span>
                <span class="sheet-word">${escapeHtml(item.before)}<span class="sheet-blank">____</span>${escapeHtml(item.after)}</span>
                <span class="sheet-choices">(${item.options.map((o) => o.toUpperCase()).join(' / ')})</span>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Ortografia Extra:</strong>
          ${sheetData.moreOrthoItems.map((it, i) => `${i + 1}) ${escapeHtml(it.word)}`).join(' · ')}
        </div>
      `);
    }

    if (config.includeSyllables) {
      const num = sectionNum++;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Separe as sílabas das palavras (bata palmas falando devagar!):</h3>
          <p class="sheet-tip">Lembrete: LH, CH, NH, QU, GU e encontros (PL, PR, TR) nunca se separam. RR e SS se separam.</p>
          <div class="sheet-grid-2">
            ${sheetData.syllablesItems
              .map((w, idx) => {
                const guide = config.showSyllableBoxes
                  ? `<span class="syl-boxes">${w.syllables.map(() => '<span class="syl-box"></span>').join('<span class="syl-dash">-</span>')}</span>`
                  : '<span class="syl-line">______________________</span>';
                return `
                  <div class="sheet-syl-item">
                    <span class="sheet-num">${idx + 1})</span>
                    <strong class="sheet-syl-word">${escapeHtml(w.word)}</strong>
                    ${guide}
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Separação de sílabas:</strong>
          ${sheetData.syllablesItems.map((w, i) => `${i + 1}) ${escapeHtml(w.syllables.join('-'))}`).join(' · ')}
        </div>
      `);
    }

    if (config.includeReadClocks) {
      const num = sectionNum++;
      const is24 = config.clockUse24h;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Que horas os relógios estão marcando? ${is24 ? '(Escreva no formato 24 horas!)' : ''}</h3>
          <p class="sheet-tip">${
            is24
              ? 'Truque rápido: depois do meio-dia (Tarde/Noite), some <strong>+12</strong> ao ponteiro curto! Ex.: ponteiro no 3 à tarde → 3 + 12 = 15h.'
              : 'Ponteiro curto (laranja) = Horas · Ponteiro longo (azul) = Minutos.'
          }</p>
          <div class="sheet-clocks-grid">
            ${sheetData.readClocks
              .map((t) => {
                const period = getPeriodInfo(t.hour);
                return `
                  <div class="sheet-clock-card">
                    ${is24 ? `<span class="sheet-clock-period">${period.emoji} ${period.label}</span>` : ''}
                    ${renderAnalogClockSvg(t.hour, t.minute, {
                      size: 134,
                      showMinuteHints: config.showClockHints,
                      show24hHints: is24 && config.show24hRing
                    })}
                    <div class="sheet-clock-line">____ : ____</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Ler os relógios${is24 ? ' (24h)' : ''}:</strong>
          ${sheetData.readClocks.map((t, i) => `${i + 1}) ${formatDigital(t.hour, t.minute, { is24h: is24 })} (${formatTimeInWords(t.hour, t.minute, { is24h: is24 })})`).join(' · ')}
        </div>
      `);
    }

    if (config.includeDrawClocks) {
      const num = sectionNum++;
      const is24 = config.clockUse24h;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Desenhe os ponteiros nos relógios abaixo${is24 ? ' (Horários 24h)' : ''}:</h3>
          <p class="sheet-tip">${
            is24
              ? 'Truque rápido: passou de 12h? Faça <strong>−12</strong> de cabeça! Ex.: 17h → 17 − 12 = <strong>5</strong> (ponteiro curto no 5).'
              : 'Faça o ponteiro das <strong>horas bem curtinho</strong> e o dos <strong>minutos bem comprido</strong>!'
          }</p>
          <div class="sheet-clocks-grid">
            ${sheetData.drawClocks
              .map((t) => {
                const period = getPeriodInfo(t.hour);
                return `
                  <div class="sheet-clock-card">
                    ${is24 ? `<span class="sheet-clock-period">${period.emoji} ${period.label}</span>` : ''}
                    ${renderAnalogClockSvg(t.hour, t.minute, {
                      size: 134,
                      showMinuteHints: config.showClockHints,
                      show24hHints: is24 && config.show24hRing,
                      blank: true
                    })}
                    <div class="sheet-clock-target">${formatDigital(t.hour, t.minute, { is24h: is24 })}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Desenhar ponteiros${is24 ? ' (24h)' : ''}:</strong>
          ${sheetData.drawClocks.map((t, i) => `${i + 1}) ${formatDigital(t.hour, t.minute, { is24h: is24 })} — ${formatTimeInWords(t.hour, t.minute, { is24h: is24 })}`).join(' · ')}
        </div>
      `);
    }

    const answerPage = config.includeAnswerKey && answers.length
      ? `
        <div class="sheet-answer-page">
          <header class="sheet-header">
            <div>
              <h2>Folha de Gabarito — Som & Hora</h2>
              <p>Guia rápido de conferência para os pais</p>
            </div>
          </header>
          <div class="answer-list">
            ${answers.join('')}
          </div>
        </div>
      `
      : '';

    if (!sections.length) {
      return '<p class="empty-sheet-msg">Marque pelo menos uma atividade acima para montar a folha de impressão.</p>';
    }

    return `
      <article class="a4-sheet" id="printable-sheet">
        <header class="sheet-header">
          <div>
            <h2>Oficina Som & Hora — Atividade do Dia</h2>
            <p class="sheet-meta-line">Nome: _____________________________________ &nbsp;&nbsp; Data: ____ / ____ / ______</p>
          </div>
        </header>
        ${sections.join('')}
        ${answerPage}
      </article>
    `;
  }

  function render() {
    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header no-print">
          <h2>Folhas A4 para Imprimir</h2>
          <p>Monte uma folha de atividades nova em segundos para fazer no papel com lápis. Pode imprimir direto ou salvar em PDF!</p>
        </header>

        <div class="print-controls-card no-print">
          <fieldset class="print-fieldset">
            <legend>Escolha o que entra na folha:</legend>
            <div class="print-checks-grid">
              <label class="check-card">
                <input type="checkbox" data-cfg="includeLR" ${config.includeLR ? 'checked' : ''}>
                <span>Encontros com L e R</span>
              </label>
              <label class="check-card">
                <input type="checkbox" data-cfg="includeChXLh" ${config.includeChXLh ? 'checked' : ''}>
                <span>LH, NH, CH ou X?</span>
              </label>
              <label class="check-card">
                <input type="checkbox" data-cfg="includeMoreOrtho" ${config.includeMoreOrtho ? 'checked' : ''}>
                <span>R/RR, S/SS/Ç, L/U, G/J, S/Z</span>
              </label>
              <label class="check-card">
                <input type="checkbox" data-cfg="includeSyllables" ${config.includeSyllables ? 'checked' : ''}>
                <span>Separação de sílabas</span>
              </label>
              <label class="check-card">
                <input type="checkbox" data-cfg="includeReadClocks" ${config.includeReadClocks ? 'checked' : ''}>
                <span>Ler relógios analógicos</span>
              </label>
              <label class="check-card">
                <input type="checkbox" data-cfg="includeDrawClocks" ${config.includeDrawClocks ? 'checked' : ''}>
                <span>Desenhar os ponteiros</span>
              </label>
            </div>
          </fieldset>

          <div class="print-options-row">
            <label class="toggle-inline">
              <input type="checkbox" data-cfg="showSyllableBoxes" ${config.showSyllableBoxes ? 'checked' : ''}>
              <span>Caixinhas-guia nas sílabas</span>
            </label>
            <label class="toggle-inline">
              <input type="checkbox" data-cfg="clockUse24h" ${config.clockUse24h ? 'checked' : ''}>
              <span>Relógios em 24 horas (+12 / −12)</span>
            </label>
            <label class="toggle-inline">
              <input type="checkbox" data-cfg="showClockHints" ${config.showClockHints ? 'checked' : ''}>
              <span>Minutos (05, 10...) no relógio</span>
            </label>
            ${config.clockUse24h ? `
              <label class="toggle-inline">
                <input type="checkbox" data-cfg="show24hRing" ${config.show24hRing ? 'checked' : ''}>
                <span>Ajuda 13h–23h dentro do relógio</span>
              </label>
            ` : ''}
            <label class="toggle-inline">
              <input type="checkbox" data-cfg="includeAnswerKey" ${config.includeAnswerKey ? 'checked' : ''}>
              <span>Incluir página de gabarito</span>
            </label>
            <div class="select-inline">
              <label for="print-clock-level">Nível dos relógios:</label>
              <select id="print-clock-level">
                <option value="easy" ${config.clockLevel === 'easy' ? 'selected' : ''}>Fácil (horas e meias)</option>
                <option value="medium" ${config.clockLevel === 'medium' ? 'selected' : ''}>Médio (15 em 15 min)</option>
                <option value="hard" ${config.clockLevel === 'hard' ? 'selected' : ''}>Desafio (5 em 5 min)</option>
              </select>
            </div>
          </div>

          <div class="action-row">
            <button type="button" class="btn btn-secondary" id="btn-shuffle-sheet">🎲 Sortear novos exercícios</button>
            <button type="button" class="btn btn-primary btn-lg" id="btn-print-sheet">🖨️ Imprimir / Salvar PDF (A4)</button>
          </div>
        </div>

        <div class="sheet-preview-stage">
          ${renderWorksheetHtml()}
        </div>
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-cfg]').forEach((input) => {
      input.addEventListener('change', (e) => {
        const key = e.target.dataset.cfg;
        config[key] = e.target.checked;
        if (key === 'clockUse24h') generateSheetData();
        render();
      });
    });

    container.querySelector('#print-clock-level')?.addEventListener('change', (e) => {
      config.clockLevel = e.target.value;
      generateSheetData();
      render();
    });

    container.querySelector('#btn-shuffle-sheet')?.addEventListener('click', () => {
      generateSheetData();
      render();
    });

    container.querySelector('#btn-print-sheet')?.addEventListener('click', () => {
      window.print();
    });
  }

  generateSheetData();
  render();

  return {
    destroy() {}
  };
}
