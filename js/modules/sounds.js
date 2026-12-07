import { MINIMAL_PAIRS, FILL_CHALLENGES } from '../data/words.js';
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

function highlightPart(word, part) {
  const idx = word.toLowerCase().indexOf(part.toLowerCase());
  if (idx === -1) return escapeHtml(word);
  return (
    escapeHtml(word.slice(0, idx)) +
    `<mark class="focus-mark">${escapeHtml(word.slice(idx, idx + part.length))}</mark>` +
    escapeHtml(word.slice(idx + part.length))
  );
}

export function createSoundsModule(container, { recordResult }) {
  let subMode = 'pairs'; // 'pairs' | 'fill-lr' | 'fill-chx'
  let pairFilter = 'all'; // 'all' | 'lr' | 'lh'
  let queue = [];
  let current = null;
  let answered = false;

  function buildQueue() {
    if (subMode === 'pairs') {
      const pool = pairFilter === 'all'
        ? MINIMAL_PAIRS
        : MINIMAL_PAIRS.filter((p) => p.group === pairFilter);
      queue = shuffle(pool);
    } else if (subMode === 'fill-lr') {
      queue = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'lr' || c.mode === 'lh'));
    } else {
      queue = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'ch-x'));
    }
  }

  function nextQuestion() {
    if (!queue.length) buildQueue();
    const raw = queue.pop();
    answered = false;

    if (subMode === 'pairs') {
      const targetIsA = Math.random() < 0.5;
      const target = targetIsA ? raw.a : raw.b;
      const options = Math.random() < 0.5 ? [raw.a, raw.b] : [raw.b, raw.a];
      current = { type: 'pair', raw, target, options };
    } else {
      current = { type: 'fill', item: raw, options: shuffle(raw.options) };
    }

    render();
    // Fala automaticamente de forma suave apenas se o usuário já interagiu antes
    // (evita autoplay na primeira abertura da página - WCAG 1.4.2)
  }

  function speakCurrent(slow = false) {
    if (!current) return;
    const text = current.type === 'pair' ? current.target.word : current.item.word;
    speech.speak(text, { slow });
  }

  function handlePairAnswer(chosenWord) {
    if (answered || !current) return;
    const isCorrect = chosenWord === current.target.word;
    const skillKey = current.raw.group === 'lh' ? 'digrafo-lh' : 'encontro-lr';
    recordResult(skillKey, isCorrect);

    const feedbackEl = container.querySelector('#sounds-feedback');
    const buttons = container.querySelectorAll('.pair-option');

    if (isCorrect) {
      answered = true;
      speech.playSuccess();
      buttons.forEach((btn) => {
        const w = btn.dataset.word;
        if (w === current.target.word) {
          btn.classList.add('is-correct');
          btn.querySelector('.pair-word').innerHTML = highlightPart(w, current.target.highlight);
        }
        btn.disabled = true;
      });
      feedbackEl.className = 'feedback-box is-success';
      feedbackEl.innerHTML = `
        <strong>Mandou muito bem!</strong> Você ouviu direitinho:
        <span class="feedback-word">${highlightPart(current.target.word, current.target.highlight)}</span>.
        <p>${escapeHtml(current.raw.tip)}</p>
      `;
      const nextBtn = container.querySelector('#sounds-next');
      if (nextBtn) {
        nextBtn.hidden = false;
        nextBtn.focus();
      }
    } else {
      speech.playGentleHint();
      const clickedBtn = container.querySelector(`.pair-option[data-word="${CSS.escape(chosenWord)}"]`);
      if (clickedBtn) clickedBtn.classList.add('is-wrong-try');
      feedbackEl.className = 'feedback-box is-hint';
      feedbackEl.innerHTML = `
        <strong>Quase lá!</strong> Ouça devagarinho e compare os dois sons.
        <p>${escapeHtml(current.raw.tip)}</p>
      `;
      setTimeout(() => speech.speak(current.target.word, { slow: true }), 260);
    }
  }

  function handleFillAnswer(chosen) {
    if (answered || !current) return;
    const { item } = current;
    const isCorrect = chosen === item.answer;
    const skillKey = item.mode === 'ch-x' ? 'ch-x' : item.mode === 'lh' ? 'digrafo-lh' : 'encontro-lr';
    recordResult(skillKey, isCorrect);

    const feedbackEl = container.querySelector('#sounds-feedback');
    const slotEl = container.querySelector('#fill-slot');
    const buttons = container.querySelectorAll('.choice-pill');

    if (isCorrect) {
      answered = true;
      speech.playSuccess();
      if (slotEl) {
        slotEl.textContent = item.answer.toUpperCase();
        slotEl.classList.add('is-filled');
      }
      buttons.forEach((btn) => {
        if (btn.dataset.choice === chosen) btn.classList.add('is-correct');
        btn.disabled = true;
      });
      feedbackEl.className = 'feedback-box is-success';
      feedbackEl.innerHTML = `
        <strong>Isso mesmo!</strong> A palavra é
        <span class="feedback-word">${escapeHtml(item.before)}<mark class="focus-mark">${escapeHtml(item.answer)}</mark>${escapeHtml(item.after)}</span>.
        <p>${escapeHtml(item.rule)}</p>
      `;
      const nextBtn = container.querySelector('#sounds-next');
      if (nextBtn) {
        nextBtn.hidden = false;
        nextBtn.focus();
      }
    } else {
      speech.playGentleHint();
      const btn = container.querySelector(`.choice-pill[data-choice="${CSS.escape(chosen)}"]`);
      if (btn) btn.classList.add('is-wrong-try');
      feedbackEl.className = 'feedback-box is-hint';
      feedbackEl.innerHTML = `
        <strong>Boa tentativa!</strong> Ouça a palavra bem devagar e teste outra opção.
        <p>${escapeHtml(item.rule)}</p>
      `;
      setTimeout(() => speech.speak(item.word, { slow: true }), 260);
    }
  }

  function render() {
    const modeTabs = `
      <div class="submode-bar" role="tablist" aria-label="Modos do Radar de Sons">
        <button type="button" role="tab" class="submode-btn ${subMode === 'pairs' ? 'is-active' : ''}" aria-selected="${subMode === 'pairs'}" data-submode="pairs">
          🎧 Qual palavra ouviu?
        </button>
        <button type="button" role="tab" class="submode-btn ${subMode === 'fill-lr' ? 'is-active' : ''}" aria-selected="${subMode === 'fill-lr'}" data-submode="fill-lr">
          🔎 Complete (L, R e LH)
        </button>
        <button type="button" role="tab" class="submode-btn ${subMode === 'fill-chx' ? 'is-active' : ''}" aria-selected="${subMode === 'fill-chx'}" data-submode="fill-chx">
          ⚡ Desafio CH ou X?
        </button>
      </div>
    `;

    let bodyHtml = '';

    if (subMode === 'pairs' && current?.type === 'pair') {
      const filterBar = `
        <div class="chip-row" role="group" aria-label="Filtrar tipo de som">
          <button type="button" class="chip ${pairFilter === 'all' ? 'is-active' : ''}" data-filter="all">Todos os pares</button>
          <button type="button" class="chip ${pairFilter === 'lr' ? 'is-active' : ''}" data-filter="lr">Encontros com L e R</button>
          <button type="button" class="chip ${pairFilter === 'lh' ? 'is-active' : ''}" data-filter="lh">LH vs L</button>
        </div>
      `;

      bodyHtml = `
        ${filterBar}
        <div class="exercise-card">
          <p class="exercise-prompt">Toque no botão de áudio, escute com atenção e escolha a palavra falada:</p>
          <div class="audio-controls">
            <button type="button" class="btn btn-primary btn-lg" id="btn-speak-normal">
              🔊 Ouvir palavra
            </button>
            <button type="button" class="btn btn-secondary" id="btn-speak-slow">
              🐢 Ouvir bem devagar
            </button>
          </div>
          <div class="pair-grid">
            ${current.options
              .map(
                (opt) => `
              <button type="button" class="pair-option" data-word="${escapeHtml(opt.word)}">
                <span class="pair-emoji" aria-hidden="true">${opt.emoji}</span>
                <span class="pair-word">${escapeHtml(opt.word)}</span>
              </button>
            `
              )
              .join('')}
          </div>
          <div id="sounds-feedback" class="feedback-box" role="status" aria-live="polite"></div>
          <div class="exercise-footer">
            <button type="button" class="btn btn-accent" id="sounds-next" hidden>Próxima palavra →</button>
          </div>
        </div>
      `;
    } else if (current?.type === 'fill') {
      const { item } = current;
      const titlePrompt =
        subMode === 'fill-chx'
          ? 'As letras CH e X podem ter o mesmo som! Qual delas completa esta palavra?'
          : 'Escute bem o som para não deixar nenhuma letra sumir. Qual grupo completa a palavra?';

      bodyHtml = `
        <div class="exercise-card">
          <p class="exercise-prompt">${titlePrompt}</p>
          <div class="word-visual-badge" aria-hidden="true">${item.emoji}</div>
          <div class="fill-word-display" aria-label="Palavra com lacuna">
            <span>${escapeHtml(item.before)}</span><span class="fill-slot" id="fill-slot">?</span><span>${escapeHtml(item.after)}</span>
          </div>
          <div class="audio-controls">
            <button type="button" class="btn btn-primary" id="btn-speak-normal">🔊 Ouvir palavra</button>
            <button type="button" class="btn btn-secondary" id="btn-speak-slow">🐢 Ouvir devagar</button>
          </div>
          <div class="choice-row">
            ${current.options
              .map(
                (opt) => `
              <button type="button" class="choice-pill" data-choice="${escapeHtml(opt)}">
                ${escapeHtml(opt.toUpperCase())}
              </button>
            `
              )
              .join('')}
          </div>
          <div id="sounds-feedback" class="feedback-box" role="status" aria-live="polite"></div>
          <div class="exercise-footer">
            <button type="button" class="btn btn-accent" id="sounds-next" hidden>Próxima palavra →</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header">
          <h2>Radar de Sons</h2>
          <p>Treine o ouvido para diferenciar encontros com <strong>L</strong>, <strong>R</strong>, <strong>LH</strong>, <strong>CH</strong> e <strong>X</strong>.</p>
        </header>
        ${modeTabs}
        ${bodyHtml}
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-submode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speech.stop();
        subMode = btn.dataset.submode;
        buildQueue();
        nextQuestion();
      });
    });

    container.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speech.stop();
        pairFilter = btn.dataset.filter;
        buildQueue();
        nextQuestion();
      });
    });

    container.querySelector('#btn-speak-normal')?.addEventListener('click', () => speakCurrent(false));
    container.querySelector('#btn-speak-slow')?.addEventListener('click', () => speakCurrent(true));

    container.querySelectorAll('.pair-option').forEach((btn) => {
      btn.addEventListener('click', () => handlePairAnswer(btn.dataset.word));
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => handleFillAnswer(btn.dataset.choice));
    });

    container.querySelector('#sounds-next')?.addEventListener('click', () => {
      nextQuestion();
      setTimeout(() => speakCurrent(false), 180);
    });
  }

  buildQueue();
  nextQuestion();

  return {
    destroy() {
      speech.stop();
    }
  };
}
