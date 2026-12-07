import { WORDS, FILL_CHALLENGES } from '../data/words.js';
import { renderAnalogClockSvg, formatDigital, formatTimeInWords } from './clock.js';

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

function randomClockBatch(count, level) {
  const used = new Set();
  const list = [];
  let guard = 0;
  while (list.length < count && guard < 100) {
    guard++;
    const hour = Math.floor(Math.random() * 12) + 1;
    let minute = 0;
    if (level === 'easy') minute = Math.random() < 0.5 ? 0 : 30;
    else if (level === 'medium') minute = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
    else minute = Math.floor(Math.random() * 12) * 5;

    const key = formatDigital(hour, minute);
    if (!used.has(key)) {
      used.add(key);
      list.push({ hour, minute });
    }
  }
  return list;
}

export function createPrintableModule(container) {
  const config = {
    includeLR: true,
    includeChXLh: true,
    includeSyllables: true,
    includeReadClocks: true,
    includeDrawClocks: true,
    showSyllableBoxes: true,
    showClockHints: true,
    clockLevel: 'medium',
    includeAnswerKey: true
  };

  let sheetData = null;

  function generateSheetData() {
    const lrItems = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'lr')).slice(0, 8);
    const chxItems = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'ch-x')).slice(0, 6);
    const lhItems = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'lh')).slice(0, 4);

    // Garante variedade na separação silábica (incluindo palavras especiais como ônibus/simples)
    const specialPool = WORDS.filter((w) => ['silabas', 'encontro-l', 'encontro-r', 'digrafo-lh', 'digrafo-ch', 'x-som-ch'].includes(w.category));
    const syllablesItems = shuffle(specialPool).slice(0, 8);

    const readClocks = randomClockBatch(4, config.clockLevel);
    const drawClocks = randomClockBatch(4, config.clockLevel);

    sheetData = {
      lrItems,
      mixedDigraphs: shuffle([...chxItems, ...lhItems]),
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
          <h3>${num}. Complete com LH, L, CH ou X:</h3>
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
          <strong>${num}. LH / CH / X:</strong>
          ${sheetData.mixedDigraphs.map((it, i) => `${i + 1}) ${escapeHtml(it.word)}`).join(' · ')}
        </div>
      `);
    }

    if (config.includeSyllables) {
      const num = sectionNum++;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Separe as sílabas das palavras (bata palmas falando devagar!):</h3>
          <p class="sheet-tip">Lembrete: LH, CH, NH e encontros como PL, PR, TR nunca se separam. RR e SS se separam.</p>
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
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Que horas os relógios estão marcando?</h3>
          <p class="sheet-tip">Ponteiro curto (laranja) = Horas · Ponteiro longo (azul) = Minutos.</p>
          <div class="sheet-clocks-grid">
            ${sheetData.readClocks
              .map(
                (t) => `
              <div class="sheet-clock-card">
                ${renderAnalogClockSvg(t.hour, t.minute, { size: 138, showMinuteHints: config.showClockHints })}
                <div class="sheet-clock-line">____ : ____</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Ler os relógios:</strong>
          ${sheetData.readClocks.map((t, i) => `${i + 1}) ${formatDigital(t.hour, t.minute)} (${formatTimeInWords(t.hour, t.minute)})`).join(' · ')}
        </div>
      `);
    }

    if (config.includeDrawClocks) {
      const num = sectionNum++;
      sections.push(`
        <section class="sheet-block">
          <h3>${num}. Desenhe os ponteiros nos relógios abaixo:</h3>
          <p class="sheet-tip">Faça o ponteiro das <strong>horas bem curtinho</strong> e o dos <strong>minutos bem comprido</strong>!</p>
          <div class="sheet-clocks-grid">
            ${sheetData.drawClocks
              .map(
                (t) => `
              <div class="sheet-clock-card">
                ${renderAnalogClockSvg(t.hour, t.minute, { size: 138, showMinuteHints: config.showClockHints, blank: true })}
                <div class="sheet-clock-target">${formatDigital(t.hour, t.minute)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `);
      answers.push(`
        <div class="answer-group">
          <strong>${num}. Desenhar ponteiros:</strong>
          ${sheetData.drawClocks.map((t, i) => `${i + 1}) ${formatDigital(t.hour, t.minute)} — ${formatTimeInWords(t.hour, t.minute)}`).join(' · ')}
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
                <span>LH, CH ou X?</span>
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
              <input type="checkbox" data-cfg="showClockHints" ${config.showClockHints ? 'checked' : ''}>
              <span>Números de minutos (05, 10...) no relógio</span>
            </label>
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
        config[e.target.dataset.cfg] = e.target.checked;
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
