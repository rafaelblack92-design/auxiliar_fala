import { MINIMAL_PAIRS, FILL_CHALLENGES, TONGUE_TWISTERS } from '../data/words.js';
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

/** Destaca no texto do trava-língua os grupos de letras treinados. */
function highlightTwister(text, focus) {
  const safe = escapeHtml(text);
  const groups = [...focus].sort((a, b) => b.length - a.length).map((g) => g.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!groups.length) return safe;
  const re = new RegExp(`(${groups.join('|')})`, 'gi');
  return safe.replace(re, '<mark class="focus-mark">$1</mark>');
}

const PAIR_FILTERS = [
  { id: 'all', label: 'Todos os pares' },
  { id: 'lr', label: 'Com L e R (prato / pato)' },
  { id: 'lh', label: 'LH e NH (bolha / bola)' },
  { id: 'rr', label: 'R fraco / RR (caro / carro)' },
  { id: 'surdas', label: 'P/B, F/V, T/D (faca / vaca)' }
];

const MORE_FILL_FILTERS = [
  { id: 'rr', label: 'R ou RR' },
  { id: 'som-s', label: 'S, SS, C ou Ç' },
  { id: 'l-u', label: 'L ou U no fim' },
  { id: 'g-j', label: 'G ou J' },
  { id: 's-z', label: 'S ou Z' },
  { id: 'm-n', label: 'M ou N' },
  { id: 'nh', label: 'NH ou LH' },
  { id: 'surdas', label: 'P/B, T/D, F/V, C/G' }
];

const FILL_PROMPTS = {
  'fill-lr': 'Escute bem o som para não deixar nenhuma letra sumir. Qual grupo completa a palavra?',
  'fill-chx': 'As letras CH e X podem ter o mesmo som! Qual delas completa esta palavra?',
  rr: 'O R desta palavra é forte ou fraquinho? Escolha R ou RR.',
  'som-s': 'O som é de S, mas qual letra usamos aqui?',
  'l-u': 'No final da sílaba o L tem som parecido com U! Qual letra completa esta palavra?',
  'g-j': 'G (antes de E/I) e J têm o mesmo som! Qual delas usamos aqui?',
  's-z': 'O som é de Z, mas será com S entre vogais ou com Z?',
  'm-n': 'Antes de P e B usamos M. Qual letra completa a palavra?',
  nh: 'Escute: é o som de NH, de LH ou só N/L?',
  surdas: 'Ponha a mão no pescoço e fale devagar: vibra ou não vibra?'
};

export function createSoundsModule(container, { recordResult }) {
  let subMode = 'pairs'; // 'pairs' | 'fill-lr' | 'fill-chx' | 'fill-more' | 'tongue'
  let pairFilter = 'all';
  let moreFilter = 'rr';
  let queue = [];
  let current = null;
  let answered = false;
  let activeWordIdx = -1;

  function buildQueue() {
    if (subMode === 'pairs') {
      const pool = pairFilter === 'all' ? MINIMAL_PAIRS : MINIMAL_PAIRS.filter((p) => p.group === pairFilter);
      queue = shuffle(pool);
    } else if (subMode === 'fill-lr') {
      queue = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'lr' || c.mode === 'lh'));
    } else if (subMode === 'fill-chx') {
      queue = shuffle(FILL_CHALLENGES.filter((c) => c.mode === 'ch-x'));
    } else if (subMode === 'fill-more') {
      queue = shuffle(FILL_CHALLENGES.filter((c) => c.mode === moreFilter));
    } else {
      queue = shuffle(TONGUE_TWISTERS);
    }
  }

  function nextQuestion() {
    if (!queue.length) buildQueue();
    const raw = queue.pop();
    answered = false;
    activeWordIdx = -1;

    if (subMode === 'pairs') {
      const targetIsA = Math.random() < 0.5;
      const target = targetIsA ? raw.a : raw.b;
      const options = Math.random() < 0.5 ? [raw.a, raw.b] : [raw.b, raw.a];
      current = { type: 'pair', raw, target, options };
    } else if (subMode === 'tongue') {
      current = { type: 'tongue', item: raw };
    } else {
      current = { type: 'fill', item: raw, options: shuffle(raw.options) };
    }
    render();
  }

  function speakCurrent(slow = false) {
    if (!current) return;
    if (current.type === 'pair') speech.speak(current.target.word, { slow });
    else if (current.type === 'fill') speech.speak(current.item.word, { slow });
    else speech.speak(current.item.text, { slow });
  }

  /** Fala o trava-língua palavra por palavra, destacando cada uma. */
  function speakTwisterWordByWord() {
    if (current?.type !== 'tongue') return;
    const words = current.item.text.split(/\s+/);
    let idx = 0;
    const token = Symbol('twister');
    current.token = token;

    const step = () => {
      if (current?.token !== token) return;
      if (idx >= words.length) {
        activeWordIdx = -1;
        updateTwisterHighlight();
        return;
      }
      activeWordIdx = idx;
      updateTwisterHighlight();
      const clean = words[idx].replace(/[.,!?;:]/g, '');
      idx += 1;
      speech.speak(clean, { slow: true, onEnd: () => setTimeout(step, 180) });
    };
    step();
  }

  function updateTwisterHighlight() {
    container.querySelectorAll('.twister-word').forEach((el, i) => {
      el.classList.toggle('is-speaking', i === activeWordIdx);
    });
  }

  function skillForPairGroup(group) {
    if (group === 'lr') return 'encontro-lr';
    if (group === 'lh') return 'digrafo-lh';
    return 'sons-diversos';
  }

  function skillForFillMode(mode) {
    if (mode === 'ch-x') return 'ch-x';
    if (mode === 'lh') return 'digrafo-lh';
    if (mode === 'lr') return 'encontro-lr';
    return 'ortografia';
  }

  function showNextButton() {
    const nextBtn = container.querySelector('#sounds-next');
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.focus();
    }
  }

  function handlePairAnswer(chosenWord) {
    if (answered || !current) return;
    const isCorrect = chosenWord === current.target.word;
    recordResult(skillForPairGroup(current.raw.group), isCorrect);

    const feedbackEl = container.querySelector('#sounds-feedback');
    const buttons = container.querySelectorAll('.pair-option');

    if (isCorrect) {
      answered = true;
      speech.playPraise();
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
      showNextButton();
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
    recordResult(skillForFillMode(item.mode), isCorrect);

    const feedbackEl = container.querySelector('#sounds-feedback');
    const slotEl = container.querySelector('#fill-slot');
    const buttons = container.querySelectorAll('.choice-pill');

    if (isCorrect) {
      answered = true;
      speech.playPraise();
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
      showNextButton();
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

  function renderChips(list, active, attr) {
    return list
      .map((f) => `<button type="button" class="chip ${active === f.id ? 'is-active' : ''}" ${attr}="${f.id}">${escapeHtml(f.label)}</button>`)
      .join('');
  }

  function render() {
    const tabs = [
      { id: 'pairs', label: '🎧 Qual palavra ouviu?' },
      { id: 'fill-lr', label: '🔎 Complete (L, R e LH)' },
      { id: 'fill-chx', label: '⚡ CH ou X?' },
      { id: 'fill-more', label: '🧩 Mais desafios' },
      { id: 'tongue', label: '👅 Trava-línguas' }
    ];

    const modeTabs = `
      <div class="submode-bar" role="tablist" aria-label="Modos do Radar de Sons">
        ${tabs
          .map(
            (t) => `<button type="button" role="tab" class="submode-btn ${subMode === t.id ? 'is-active' : ''}" aria-selected="${subMode === t.id}" data-submode="${t.id}">${t.label}</button>`
          )
          .join('')}
      </div>
    `;

    let bodyHtml = '';

    if (current?.type === 'pair') {
      bodyHtml = `
        <div class="chip-row" role="group" aria-label="Filtrar tipo de som">
          ${renderChips(PAIR_FILTERS, pairFilter, 'data-filter')}
        </div>
        <div class="exercise-card">
          <p class="exercise-prompt">Toque no botão de áudio, escute com atenção e escolha a palavra falada:</p>
          <div class="audio-controls">
            <button type="button" class="btn btn-primary btn-lg" id="btn-speak-normal">🔊 Ouvir palavra</button>
            <button type="button" class="btn btn-secondary" id="btn-speak-slow">🐢 Ouvir bem devagar</button>
          </div>
          <div class="pair-grid">
            ${current.options
              .map(
                (opt) => `
              <button type="button" class="pair-option" data-word="${escapeHtml(opt.word)}">
                <span class="pair-emoji" aria-hidden="true">${opt.emoji}</span>
                <span class="pair-word">${escapeHtml(opt.word)}</span>
              </button>`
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
      const promptKey = subMode === 'fill-more' ? moreFilter : subMode;
      const moreChips =
        subMode === 'fill-more'
          ? `<div class="chip-row" role="group" aria-label="Escolher desafio">${renderChips(MORE_FILL_FILTERS, moreFilter, 'data-more')}</div>`
          : '';

      bodyHtml = `
        ${moreChips}
        <div class="exercise-card">
          <p class="exercise-prompt">${escapeHtml(FILL_PROMPTS[promptKey] || FILL_PROMPTS['fill-lr'])}</p>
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
              .map((opt) => `<button type="button" class="choice-pill" data-choice="${escapeHtml(opt)}">${escapeHtml(opt.toUpperCase())}</button>`)
              .join('')}
          </div>
          <div id="sounds-feedback" class="feedback-box" role="status" aria-live="polite"></div>
          <div class="exercise-footer">
            <button type="button" class="btn btn-accent" id="sounds-next" hidden>Próxima palavra →</button>
          </div>
        </div>
      `;
    } else if (current?.type === 'tongue') {
      const { item } = current;
      const wordsHtml = item.text
        .split(/\s+/)
        .map((w) => `<span class="twister-word">${highlightTwister(w, item.focus)}</span>`)
        .join(' ');

      bodyHtml = `
        <div class="exercise-card">
          <span class="twister-badge">${item.emoji} Treino de ${escapeHtml(item.skill)}</span>
          <p class="twister-text">${wordsHtml}</p>
          <p class="exercise-prompt">Ouça primeiro, depois repita bem devagar. Quando conseguir, tente cada vez mais rápido!</p>
          <div class="audio-controls">
            <button type="button" class="btn btn-secondary" id="btn-speak-slow">🐢 Ouvir devagar</button>
            <button type="button" class="btn btn-ghost" id="btn-word-by-word">👆 Palavra por palavra</button>
            <button type="button" class="btn btn-primary" id="btn-speak-normal">🔊 Ouvir normal</button>
          </div>
          <div class="action-row">
            <button type="button" class="btn btn-accent btn-lg" id="btn-twister-done">⭐ Consegui falar!</button>
            <button type="button" class="btn btn-ghost" id="sounds-next">Outro trava-língua →</button>
          </div>
          <div id="sounds-feedback" class="feedback-box" role="status" aria-live="polite"></div>
        </div>
      `;
    }

    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header">
          <div class="module-header-row">
            <h2>Radar de Sons</h2>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-sounds-inst">🔊 Ouvir instrução</button>
          </div>
          <p>Treine o ouvido e a fala: <strong>L</strong>, <strong>R</strong>, <strong>RR</strong>, <strong>LH</strong>, <strong>NH</strong>, <strong>CH</strong>, <strong>X</strong>, <strong>L/U</strong>, <strong>G/J</strong>, <strong>S/SS/Ç/Z</strong> e muito mais.</p>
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

    container.querySelectorAll('[data-more]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speech.stop();
        moreFilter = btn.dataset.more;
        buildQueue();
        nextQuestion();
      });
    });

    container.querySelector('#btn-sounds-inst')?.addEventListener('click', () => {
      speech.speakUi('inst-sounds', 'Toque para ouvir a palavra com atenção e escolha a opção certa.');
    });

    container.querySelector('#btn-speak-normal')?.addEventListener('click', () => speakCurrent(false));
    container.querySelector('#btn-speak-slow')?.addEventListener('click', () => speakCurrent(true));
    container.querySelector('#btn-word-by-word')?.addEventListener('click', speakTwisterWordByWord);

    container.querySelectorAll('.pair-option').forEach((btn) => {
      btn.addEventListener('click', () => handlePairAnswer(btn.dataset.word));
    });

    container.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => handleFillAnswer(btn.dataset.choice));
    });

    container.querySelector('#btn-twister-done')?.addEventListener('click', (e) => {
      if (answered) return;
      answered = true;
      recordResult('trava-linguas', true);
      speech.playPraise();
      e.currentTarget.disabled = true;
      const fb = container.querySelector('#sounds-feedback');
      fb.className = 'feedback-box is-success';
      fb.innerHTML = '<strong>Parabéns!</strong> Agora tente falar mais uma vez, um pouquinho mais rápido. 🚀';
    });

    container.querySelector('#sounds-next')?.addEventListener('click', () => {
      speech.stop();
      nextQuestion();
      if (subMode !== 'tongue') setTimeout(() => speakCurrent(false), 180);
    });
  }

  buildQueue();
  nextQuestion();

  return {
    destroy() {
      if (current) current.token = null;
      speech.stop();
    }
  };
}
