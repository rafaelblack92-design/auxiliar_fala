import { WORDS } from '../data/words.js';
import { speech, findStressIndex } from '../speech.js';

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú']);
const INSEPARABLE_DIGRAPHS = new Set(['lh', 'ch', 'nh', 'qu', 'gu']);
const INSEPARABLE_CLUSTERS = new Set([
  'pl', 'pr', 'bl', 'br', 'cl', 'cr', 'dl', 'dr',
  'fl', 'fr', 'gl', 'gr', 'tl', 'tr', 'vr'
]);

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

function isVowel(ch) {
  return VOWELS.has(ch.toLowerCase());
}

/**
 * Calcula os índices de corte corretos (após o caractere de índice i).
 * Ex: ['ô', 'ni', 'bus'] -> cortes nos índices [0, 2] (ô|ni|bus).
 */
function getExpectedCuts(syllables) {
  const cuts = new Set();
  let pos = 0;
  for (let i = 0; i < syllables.length - 1; i++) {
    pos += syllables[i].length;
    cuts.add(pos - 1);
  }
  return cuts;
}

/**
 * Diagnóstico fonológico inteligente para erros reais de separação silábica
 * (incluindo o caso "on-ib-us" em vez de "ô-ni-bus"!).
 */
function diagnoseSyllableMistake(word, expectedSyllables, userCuts) {
  const expectedCuts = getExpectedCuts(expectedSyllables);
  const chars = [...word.toLowerCase()];

  // 1. Checa se quebrou dígrafo inseparável (lh, ch, nh)
  for (const cut of userCuts) {
    if (!expectedCuts.has(cut) && cut + 1 < chars.length) {
      const pair = chars[cut] + chars[cut + 1];
      if (INSEPARABLE_DIGRAPHS.has(pair)) {
        return `Opa! As letras <strong>${pair.toUpperCase()}</strong> formam um único som e <strong>nunca se separam</strong> na hora de dividir as sílabas.`;
      }
      if (INSEPARABLE_CLUSTERS.has(pair)) {
        return `Dica importante: o encontro <strong>${pair.toUpperCase()}</strong> sai junto na mesma sílaba — não precisa cortar no meio dele!`;
      }
    }
  }

  // 2. Checa se esqueceu de separar RR ou SS
  for (const cut of expectedCuts) {
    if (!userCuts.has(cut) && cut + 1 < chars.length) {
      const pair = chars[cut] + chars[cut + 1];
      if (pair === 'rr' || pair === 'ss') {
        return `Lembrete das letras gêmeas: <strong>${pair.toUpperCase()}</strong> sempre se separam em sílabas vizinhas!`;
      }
    }
  }

  // 2b. Hiato: duas vogais que deveriam ficar em sílabas separadas (sa-ú-de, po-e-ta)
  for (const cut of expectedCuts) {
    if (!userCuts.has(cut) && cut + 1 < chars.length && isVowel(chars[cut]) && isVowel(chars[cut + 1])) {
      return `Aqui tem um <strong>hiato</strong>: as vogais <strong>${chars[cut].toUpperCase()}</strong> e <strong>${chars[cut + 1].toUpperCase()}</strong> soam separadas, cada uma na sua palma. Por isso elas ficam em sílabas diferentes!`;
    }
  }

  // 2c. Ditongo ou QU/GU cortados no meio (di-nhei-ro, quei-jo)
  for (const cut of userCuts) {
    if (!expectedCuts.has(cut) && cut + 1 < chars.length && isVowel(chars[cut]) && isVowel(chars[cut + 1])) {
      if (chars[cut] === 'u' && cut > 0 && (chars[cut - 1] === 'q' || chars[cut - 1] === 'g')) {
        return `O <strong>${(chars[cut - 1] + 'u').toUpperCase()}</strong> anda sempre junto com a vogal seguinte. Não corte depois do U!`;
      }
      return `As vogais <strong>${(chars[cut] + chars[cut + 1]).toUpperCase()}</strong> saem juntas, numa palma só (é um <strong>ditongo</strong>). Elas ficam na mesma sílaba!`;
    }
  }

  // 3. Checa o padrão clássico "on-ib-us" (consoante entre duas vogais ficando presa à vogal anterior!)
  for (const cut of userCuts) {
    if (!expectedCuts.has(cut) && cut > 0 && cut + 1 < chars.length) {
      const prev = chars[cut - 1];
      const curr = chars[cut];
      const next = chars[cut + 1];
      if (isVowel(prev) && !isVowel(curr) && isVowel(next)) {
        return `Olha que dica legal: a consoante <strong>${curr.toUpperCase()}</strong> está entre duas vogais, então ela prefere dar a mão para a vogal <strong>da frente</strong> (${(curr + next).toUpperCase()})! Experimente bater palmas devagar.`;
      }
    }
  }

  // 4. Quantidade de sílabas diferente
  const userCount = userCuts.size + 1;
  const expectedCount = expectedSyllables.length;
  if (userCount < expectedCount) {
    return `Faltou fazer algum corte! Essa palavra tem <strong>${expectedCount} sílabas</strong> (${expectedCount} palmas), e você marcou ${userCount}.`;
  }
  if (userCount > expectedCount) {
    return `Você fez cortes a mais! Essa palavra tem <strong>${expectedCount} sílabas</strong> (${expectedCount} palmas), e você marcou ${userCount}.`;
  }

  return `Quase lá! O número de sílabas (${expectedCount}) está certinho, só a posição do corte mudou um pouquinho. Toque em "Ouvir devagar" e tente ajustar!`;
}

export function createSyllablesModule(container, { recordResult }) {
  let filter = 'featured'; // 'featured' | 'encontro-l' | 'encontro-r' | 'digrafos' | 'outros' | 'hiatos' | 'longas' | 'all'
  let queue = [];
  let current = null;
  let userCuts = new Set();
  let solved = false;
  let activeClapIdx = -1;

  function getPool() {
    if (filter === 'featured') {
      // Começa garantindo "ônibus" e palavras-chave logo nas primeiras rodadas!
      const priority = WORDS.filter((w) =>
        ['ônibus', 'simples', 'placa', 'prato', 'coelho', 'piolho', 'galinha', 'chocolate', 'abacaxi', 'cachorro', 'carro', 'bicicleta', 'passarinho', 'escola', 'saúde', 'borboleta', 'estrela', 'palhaço', 'hipopótamo'].includes(w.word)
      );
      const rest = priority.filter((w) => w.word !== 'ônibus');
      return [...shuffle(rest), priority.find((w) => w.word === 'ônibus')].filter(Boolean);
    }
    if (filter === 'encontro-l') return shuffle(WORDS.filter((w) => w.category === 'encontro-l'));
    if (filter === 'encontro-r') return shuffle(WORDS.filter((w) => w.category === 'encontro-r'));
    if (filter === 'digrafos') {
      return shuffle(WORDS.filter((w) => ['digrafo-lh', 'digrafo-nh', 'digrafo-ch', 'x-som-ch', 'gu-qu'].includes(w.category)));
    }
    if (filter === 'outros') {
      return shuffle(WORDS.filter((w) => ['r-forte', 'coda-r', 'som-s', 'm-n'].includes(w.category)));
    }
    if (filter === 'ortografia-plus') {
      return shuffle(WORDS.filter((w) => ['coda-l', 'g-j', 's-z', 'h-mudo'].includes(w.category)));
    }
    if (filter === 'hiatos') return shuffle(WORDS.filter((w) => w.focus === 'hiato' || w.word === 'rainha'));
    if (filter === 'longas') return shuffle(WORDS.filter((w) => w.syllables.length >= 4));
    return shuffle(WORDS);
  }

  function nextWord() {
    speech.stop();
    if (!queue.length) queue = getPool();
    current = queue.pop();
    userCuts = new Set();
    solved = false;
    activeClapIdx = -1;
    render();
  }

  function getUserSyllables() {
    const chars = [...current.word];
    const parts = [];
    let buf = '';
    chars.forEach((ch, idx) => {
      buf += ch;
      if (userCuts.has(idx)) {
        parts.push(buf);
        buf = '';
      }
    });
    if (buf) parts.push(buf);
    return parts;
  }

  function checkAnswer() {
    if (solved || !current) return;
    const expected = getExpectedCuts(current.syllables);
    const sameSize = expected.size === userCuts.size;
    const allMatch = sameSize && [...expected].every((c) => userCuts.has(c));

    recordResult('silabas', allMatch);
    const feedbackEl = container.querySelector('#syl-feedback');

    if (allMatch) {
      solved = true;
      speech.playSuccess();
      render();
      const updatedFeedback = container.querySelector('#syl-feedback');
      updatedFeedback.className = 'feedback-box is-success';
      updatedFeedback.innerHTML = `
        <strong>Perfeito!</strong>
        <span class="feedback-word">${escapeHtml(current.syllables.join(' · ').toUpperCase())}</span>
        (${current.syllables.length} sílabas).
        <p>${escapeHtml(current.rule)}</p>
      `;
      playClapDemo();
      const nextBtn = container.querySelector('#syl-next');
      if (nextBtn) nextBtn.focus();
    } else {
      speech.playGentleHint();
      const userPreview = getUserSyllables().join(' - ');
      const diagnosis = diagnoseSyllableMistake(current.word, current.syllables, userCuts);
      feedbackEl.className = 'feedback-box is-hint';
      feedbackEl.innerHTML = `
        <strong>Você separou como: "${escapeHtml(userPreview)}"</strong>
        <p>${diagnosis}</p>
      `;
    }
  }

  function revealAnswer() {
    if (!current) return;
    userCuts = getExpectedCuts(current.syllables);
    solved = true;
    render();
    const feedbackEl = container.querySelector('#syl-feedback');
    feedbackEl.className = 'feedback-box is-info';
    feedbackEl.innerHTML = `
      <strong>Veja como fica:</strong>
      <span class="feedback-word">${escapeHtml(current.syllables.join(' · ').toUpperCase())}</span>
      <p>${escapeHtml(current.rule)}</p>
    `;
    playClapDemo();
  }

  function playClapDemo() {
    if (!current) return;
    speech.speakSyllables(
      current.syllables,
      (idx) => {
        activeClapIdx = idx;
        container.querySelectorAll('.clap-pill').forEach((el, i) => {
          el.classList.toggle('is-clapping', i === idx);
        });
      },
      () => {
        activeClapIdx = -1;
        container.querySelectorAll('.clap-pill').forEach((el) => el.classList.remove('is-clapping'));
      },
      current.word,
      current.speak
    );
  }

  function render() {
    const chars = [...current.word];
    const userPreview = getUserSyllables();

    const letterStrip = chars
      .map((ch, idx) => {
        const isLast = idx === chars.length - 1;
        const cutActive = userCuts.has(idx);
        const cutBtn = isLast
          ? ''
          : `
            <button
              type="button"
              class="cut-slot ${cutActive ? 'is-cut' : ''}"
              data-cut="${idx}"
              aria-pressed="${cutActive}"
              aria-label="${cutActive ? 'Remover divisão' : 'Dividir sílaba'} entre ${ch} e ${chars[idx + 1]}"
              ${solved ? 'disabled' : ''}
            >
              <span class="cut-line" aria-hidden="true"></span>
              <span class="cut-icon" aria-hidden="true">${cutActive ? '✂️' : '·'}</span>
            </button>
          `;
        return `<span class="letter-tile">${escapeHtml(ch)}</span>${cutBtn}`;
      })
      .join('');

    const stressIdx = findStressIndex(current.syllables);
    const clapPills = solved
      ? current.syllables
          .map(
            (syl, i) => `
          <span class="clap-pill ${i === stressIdx ? 'is-stressed' : ''} ${activeClapIdx === i ? 'is-clapping' : ''}" title="${i === stressIdx ? 'Sílaba mais forte (tônica)' : ''}">
            👏 ${escapeHtml(syl.toUpperCase())}
          </span>
        `
          )
          .join('')
      : current.syllables
          .map(
            (_, i) => `
          <span class="clap-pill is-mystery ${activeClapIdx === i ? 'is-clapping' : ''}">
            👏 ${i + 1}
          </span>
        `
          )
          .join('');

    container.innerHTML = `
      <section class="module-shell">
        <header class="module-header">
          <div class="module-header-row">
            <h2>Corta-Sílabas</h2>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-syl-inst">🔊 Ouvir instrução</button>
          </div>
          <p>Toque nos espacinhos <strong>entre as letras</strong> para separar a palavra no ritmo das palmas.</p>
        </header>

        <div class="chip-row" role="group" aria-label="Escolher grupo de palavras">
          <button type="button" class="chip ${filter === 'featured' ? 'is-active' : ''}" data-filter="featured">⭐ Especiais (Ônibus, Piolho...)</button>
          <button type="button" class="chip ${filter === 'encontro-l' ? 'is-active' : ''}" data-filter="encontro-l">Encontros com L</button>
          <button type="button" class="chip ${filter === 'encontro-r' ? 'is-active' : ''}" data-filter="encontro-r">Encontros com R</button>
          <button type="button" class="chip ${filter === 'digrafos' ? 'is-active' : ''}" data-filter="digrafos">LH, NH, CH, X, QU</button>
          <button type="button" class="chip ${filter === 'outros' ? 'is-active' : ''}" data-filter="outros">RR, R no fim, SS, M/N</button>
          <button type="button" class="chip ${filter === 'ortografia-plus' ? 'is-active' : ''}" data-filter="ortografia-plus">L/U, G/J, S/Z e H</button>
          <button type="button" class="chip ${filter === 'hiatos' ? 'is-active' : ''}" data-filter="hiatos">Vogais separadas (sa-ú-de)</button>
          <button type="button" class="chip ${filter === 'longas' ? 'is-active' : ''}" data-filter="longas">Palavras longas</button>
          <button type="button" class="chip ${filter === 'all' ? 'is-active' : ''}" data-filter="all">Todas (${WORDS.length})</button>
        </div>

        <div class="exercise-card">
          <div class="syl-top-info">
            <span class="word-visual-badge" aria-hidden="true">${current.emoji}</span>
            <p class="word-hint-text">${escapeHtml(current.hint)}</p>
          </div>

          <div class="audio-controls">
            <button type="button" class="btn btn-primary" id="syl-speak">🔊 Ouvir palavra</button>
            <button type="button" class="btn btn-secondary" id="syl-speak-slow">🐢 Bem devagar</button>
            <button type="button" class="btn btn-ghost" id="syl-clap">👏 Ouvir ritmo (${current.syllables.length} palmas)</button>
          </div>

          <div class="clap-row" aria-label="Ritmo das sílabas">${clapPills}</div>

          <div class="letter-strip" role="group" aria-label="Letras da palavra ${escapeHtml(current.word)}">
            ${letterStrip}
          </div>

          <div class="syl-preview-bar" aria-live="polite">
            <span class="syl-preview-label">Sua divisão:</span>
            <span class="syl-preview-value">${escapeHtml(userPreview.join(' - '))}</span>
          </div>

          <div class="action-row">
            ${
              !solved
                ? `
              <button type="button" class="btn btn-primary btn-lg" id="syl-check">✓ Conferir divisão</button>
              <button type="button" class="btn btn-ghost" id="syl-clear">Limpar cortes</button>
              <button type="button" class="btn btn-ghost" id="syl-reveal">Ver resposta</button>
            `
                : `
              <button type="button" class="btn btn-accent btn-lg" id="syl-next">Próxima palavra →</button>
            `
            }
          </div>

          <div id="syl-feedback" class="feedback-box" role="status" aria-live="polite"></div>
        </div>
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filter = btn.dataset.filter;
        queue = getPool();
        nextWord();
      });
    });

    container.querySelector('#btn-syl-inst')?.addEventListener('click', () => {
      speech.speakUi('inst-syllables', 'Toque nos espacinhos entre as letras para separar as sílabas no ritmo das palmas.');
    });

    container.querySelector('#syl-speak')?.addEventListener('click', () => speech.speak(current.word));
    container.querySelector('#syl-speak-slow')?.addEventListener('click', () => speech.speak(current.word, { slow: true }));
    container.querySelector('#syl-clap')?.addEventListener('click', () => playClapDemo());

    container.querySelectorAll('.cut-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const idx = Number(btn.dataset.cut);
        if (userCuts.has(idx)) {
          userCuts.delete(idx);
        } else {
          userCuts.add(idx);
        }
        speech.playCut();
        render();
      });
    });

    container.querySelector('#syl-clear')?.addEventListener('click', () => {
      userCuts.clear();
      render();
    });

    container.querySelector('#syl-check')?.addEventListener('click', checkAnswer);
    container.querySelector('#syl-reveal')?.addEventListener('click', revealAnswer);
    container.querySelector('#syl-next')?.addEventListener('click', nextWord);
  }

  queue = getPool();
  nextWord();

  return {
    destroy() {
      speech.stop();
    }
  };
}
