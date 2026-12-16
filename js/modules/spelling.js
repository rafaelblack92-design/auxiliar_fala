import { WORDS, CATEGORY_META } from '../data/words.js';
import { speech } from '../speech.js';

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

function normalize(str) {
  return str.trim().toLowerCase();
}

function stripAccents(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Alinha a tentativa do aluno com a palavra alvo via LCS (maior subsequência comum)
 * para mostrar visualmente qual letra faltou (ex.: "simpes" -> s i m p [l] e s)
 * ou qual letra foi trocada/sobrando.
 */
function buildLetterDiff(attemptRaw, targetRaw) {
  const a = [...normalize(attemptRaw)];
  const b = [...normalize(targetRaw)];
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (stripAccents(a[i]) === stripAccents(b[j])) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const missing = [];
  const tokens = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (stripAccents(a[i]) === stripAccents(b[j])) {
      tokens.push({ ch: b[j], state: a[i] === b[j] ? 'ok' : 'accent' });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ ch: a[i], state: 'extra' });
      i++;
    } else {
      tokens.push({ ch: b[j], state: 'missing' });
      missing.push(b[j]);
      j++;
    }
  }
  while (i < m) {
    tokens.push({ ch: a[i], state: 'extra' });
    i++;
  }
  while (j < n) {
    tokens.push({ ch: b[j], state: 'missing' });
    missing.push(b[j]);
    j++;
  }

  return { tokens, missing };
}

/**
 * Monta as fichas de letras para o modo "Montar Palavra"
 * adicionando 2 letras distratoras educativas (ex.: l/r/h/x/c).
 */
function buildTileDeck(wordObj) {
  const letters = [...wordObj.word];
  const distractorsPool = ['l', 'r', 'h', 'x', 'c', 's', 'n'];
  const extras = shuffle(distractorsPool).slice(0, 2);
  return shuffle(
    [...letters, ...extras].map((ch, idx) => ({
      id: `${idx}-${ch}`,
      ch,
      used: false
    }))
  );
}

export function createSpellingModule(container, { recordResult }) {
  let mode = 'tiles'; // 'tiles' | 'type'
  let category = 'all'; // 'all' | 'encontro-l' | 'encontro-r' | 'digrafo-lh' | 'digrafo-ch' | 'x-som-ch'
  let queue = [];
  let current = null;
  let deck = [];
  let pickedIds = [];
  let solved = false;
  let showHint = false;
  let lastFeedbackHtml = '';
  let lastFeedbackClass = '';
  let typedValue = '';

  function getPool() {
    const base = WORDS.filter((w) => w.category !== 'silabas');
    if (category === 'all') return shuffle(base);
    return shuffle(base.filter((w) => w.category === category));
  }

  function nextWord() {
    speech.stop();
    if (!queue.length) queue = getPool();
    current = queue.pop();
    deck = buildTileDeck(current);
    pickedIds = [];
    solved = false;
    showHint = false;
    typedValue = '';
    lastFeedbackHtml = '';
    lastFeedbackClass = '';
    render();
  }

  function getSkillKey(cat) {
    if (cat === 'encontro-l' || cat === 'encontro-r') return 'encontro-lr';
    if (cat === 'digrafo-lh') return 'digrafo-lh';
    if (cat === 'digrafo-ch' || cat === 'x-som-ch') return 'ch-x';
    return 'ortografia';
  }

  function evaluateAttempt(attempt) {
    if (solved || !current) return;
    const cleanAttempt = normalize(attempt);
    const cleanTarget = normalize(current.word);
    if (!cleanAttempt) return;

    const exactMatch = cleanAttempt === cleanTarget;
    const accentOnlyDiff = !exactMatch && stripAccents(cleanAttempt) === stripAccents(cleanTarget);

    if (exactMatch || accentOnlyDiff) {
      solved = true;
      recordResult('ditado', true);
      recordResult(getSkillKey(current.category), true);
      speech.playPraise();
      lastFeedbackClass = 'feedback-box is-success';
      lastFeedbackHtml = accentOnlyDiff
        ? `<strong>Quase perfeito! Você acertou todas as letras!</strong> Só faltou o acento: <span class="feedback-word">${escapeHtml(current.word)}</span> (${escapeHtml(current.syllables.join(' · '))}).<p>${escapeHtml(current.rule)}</p>`
        : `<strong>Excelente escrita!</strong> <span class="feedback-word">${escapeHtml(current.word)}</span> (${escapeHtml(current.syllables.join(' · '))}).<p>${escapeHtml(current.rule)}</p>`;
      render();
      container.querySelector('#spell-next')?.focus();
      return;
    }

    recordResult('ditado', false);
    recordResult(getSkillKey(current.category), false);
    speech.playGentleHint();

    const { tokens, missing } = buildLetterDiff(cleanAttempt, cleanTarget);
    const diffHtml = tokens
      .map((t) => {
        if (t.state === 'missing') {
          return `<span class="diff-char is-missing" title="Letra que faltou">${escapeHtml(t.ch)}</span>`;
        }
        if (t.state === 'extra') {
          return `<span class="diff-char is-extra" title="Letra sobrando">${escapeHtml(t.ch)}</span>`;
        }
        return `<span class="diff-char is-ok">${escapeHtml(t.ch)}</span>`;
      })
      .join('');

    const missingMsg = missing.length
      ? `Faltou prestar atenção na(s) letra(s): <strong>${escapeHtml([...new Set(missing)].map((c) => c.toUpperCase()).join(', '))}</strong>.`
      : 'Compare as letrinhas abaixo e tente mais uma vez!';

    lastFeedbackClass = 'feedback-box is-hint';
    lastFeedbackHtml = `
      <strong>Quase lá!</strong> ${missingMsg}
      <div class="diff-strip" aria-label="Comparação das letras">${diffHtml}</div>
      <p class="diff-legend">Verde = certo · Amarelo = letra que faltou · Riscado = letra a mais ou trocada</p>
      <p>${escapeHtml(current.rule)}</p>
    `;
    render();
    setTimeout(() => speech.speak(current.word, { slow: true }), 220);
  }

  function render() {
    const assembled = pickedIds
      .map((id) => deck.find((t) => t.id === id)?.ch || '')
      .join('');

    const catChips = ['all', ...Object.keys(CATEGORY_META).filter((k) => k !== 'silabas')]
      .map((key) => {
        const label = key === 'all' ? 'Todas' : CATEGORY_META[key].shortLabel;
        return `<button type="button" class="chip ${category === key ? 'is-active' : ''}" data-cat="${key}">${escapeHtml(label)}</button>`;
      })
      .join('');

    const hintBlock = showHint
      ? `<div class="hint-banner">💡 Dica: <strong>${escapeHtml(current.hint)}</strong> · ${current.syllables.length} sílabas · começa com <strong>${escapeHtml(current.word[0].toUpperCase())}</strong></div>`
      : '';

    const tilesArea = `
      <div class="answer-tray" aria-label="Palavra montada">
        ${
          pickedIds.length
            ? pickedIds
                .map((id) => {
                  const tile = deck.find((t) => t.id === id);
                  return `<button type="button" class="picked-tile" data-unpick="${id}" ${solved ? 'disabled' : ''}>${escapeHtml(tile.ch)}</button>`;
                })
                .join('')
            : '<span class="tray-placeholder">Toque nas letras abaixo para montar a palavra</span>'
        }
      </div>

      <div class="tile-bank" role="group" aria-label="Letras disponíveis">
        ${deck
          .map(
            (tile) => `
          <button type="button" class="bank-tile" data-pick="${tile.id}" ${tile.used || solved ? 'disabled' : ''}>
            ${escapeHtml(tile.ch)}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="action-row">
        ${
          !solved
            ? `
          <button type="button" class="btn btn-primary btn-lg" id="spell-check-tiles" ${!assembled ? 'disabled' : ''}>✓ Conferir</button>
          <button type="button" class="btn btn-ghost" id="spell-backspace" ${!pickedIds.length ? 'disabled' : ''}>⌫ Apagar última</button>
          <button type="button" class="btn btn-ghost" id="spell-clear" ${!pickedIds.length ? 'disabled' : ''}>Limpar</button>
        `
            : `<button type="button" class="btn btn-accent btn-lg" id="spell-next">Próxima palavra →</button>`
        }
      </div>
    `;

    const typeArea = `
      <form id="spell-form" class="spell-form" novalidate>
        <label for="spell-input" class="spell-label">Escreva a palavra que você ouviu:</label>
        <input
          id="spell-input"
          class="spell-input"
          type="text"
          value="${escapeHtml(typedValue)}"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          placeholder="Digite aqui..."
          ${solved ? 'readonly' : ''}
        />
        <div class="action-row">
          ${
            !solved
              ? `<button type="submit" class="btn btn-primary btn-lg">✓ Conferir escrita</button>`
              : `<button type="button" class="btn btn-accent btn-lg" id="spell-next">Próxima palavra →</button>`
          }
        </div>
      </form>
    `;

    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header">
          <div class="module-header-row">
            <h2>Ditado & Escrita</h2>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-spell-inst">🔊 Ouvir instrução</button>
          </div>
          <p>Ouça a palavra e monte ou escreva com calma. Se faltar alguma letra, eu te mostro exatamente qual foi!</p>
        </header>

        <div class="submode-bar" role="tablist" aria-label="Forma de escrever">
          <button type="button" role="tab" class="submode-btn ${mode === 'tiles' ? 'is-active' : ''}" aria-selected="${mode === 'tiles'}" data-mode="tiles">
            🧩 Montar com fichas
          </button>
          <button type="button" role="tab" class="submode-btn ${mode === 'type' ? 'is-active' : ''}" aria-selected="${mode === 'type'}" data-mode="type">
            ⌨️ Digitar no teclado
          </button>
        </div>

        <div class="chip-row" role="group" aria-label="Escolher categoria do ditado">
          ${catChips}
        </div>

        <div class="exercise-card">
          <div class="word-visual-badge" aria-hidden="true">${current.emoji}</div>

          <div class="audio-controls">
            <button type="button" class="btn btn-primary btn-lg" id="spell-listen">🔊 Ouvir palavra</button>
            <button type="button" class="btn btn-secondary" id="spell-listen-slow">🐢 Ouvir devagar</button>
            <button type="button" class="btn btn-ghost" id="spell-hint-btn">💡 ${showHint ? 'Esconder dica' : 'Pedir dica'}</button>
          </div>

          ${hintBlock}

          ${mode === 'tiles' ? tilesArea : typeArea}

          <div id="spell-feedback" class="${lastFeedbackClass || 'feedback-box'}" role="status" aria-live="polite">
            ${lastFeedbackHtml}
          </div>
        </div>
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        render();
      });
    });

    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        category = btn.dataset.cat;
        queue = getPool();
        nextWord();
      });
    });

    container.querySelector('#btn-spell-inst')?.addEventListener('click', () => {
      speech.speakUi('inst-spelling', 'Ouça a palavra com calma e monte ou escreva cada letra.');
    });

    container.querySelector('#spell-listen')?.addEventListener('click', () => speech.speak(current.word));
    container.querySelector('#spell-listen-slow')?.addEventListener('click', () => speech.speak(current.word, { slow: true }));
    container.querySelector('#spell-hint-btn')?.addEventListener('click', () => {
      showHint = !showHint;
      render();
    });

    container.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const id = btn.dataset.pick;
        const tile = deck.find((t) => t.id === id);
        if (tile && !tile.used) {
          tile.used = true;
          pickedIds.push(id);
          speech.playTick();
          render();
        }
      });
    });

    container.querySelectorAll('[data-unpick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const id = btn.dataset.unpick;
        const tile = deck.find((t) => t.id === id);
        if (tile) tile.used = false;
        pickedIds = pickedIds.filter((x) => x !== id);
        render();
      });
    });

    container.querySelector('#spell-backspace')?.addEventListener('click', () => {
      const last = pickedIds.pop();
      const tile = deck.find((t) => t.id === last);
      if (tile) tile.used = false;
      render();
    });

    container.querySelector('#spell-clear')?.addEventListener('click', () => {
      deck.forEach((t) => (t.used = false));
      pickedIds = [];
      render();
    });

    container.querySelector('#spell-check-tiles')?.addEventListener('click', () => {
      const assembled = pickedIds.map((id) => deck.find((t) => t.id === id)?.ch || '').join('');
      evaluateAttempt(assembled);
    });

    const inputEl = container.querySelector('#spell-input');
    inputEl?.addEventListener('input', (e) => {
      typedValue = e.target.value;
    });

    container.querySelector('#spell-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      evaluateAttempt(typedValue);
    });

    container.querySelector('#spell-next')?.addEventListener('click', () => {
      nextWord();
      setTimeout(() => speech.speak(current.word), 180);
    });
  }

  queue = getPool();
  nextWord();

  return {
    destroy() {
      speech.stop();
    }
  };
}
