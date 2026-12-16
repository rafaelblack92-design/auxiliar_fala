import { speech } from './speech.js';
import { createSoundsModule } from './modules/sounds.js';
import { createSyllablesModule } from './modules/syllables.js';
import { createSpellingModule } from './modules/spelling.js';
import { createClockModule } from './modules/clock.js';
import { createPrintableModule } from './modules/printable.js';

const STORAGE_KEY = 'som-e-hora-progress-v1';

const SKILL_LABELS = {
  'encontro-lr': 'Encontros com L e R (placa, prato, simples...)',
  'digrafo-lh': 'Dígrafos LH e NH (piolho, folha, galinha...)',
  'ch-x': 'CH e X com som de CH (peixe, mochila, chuva...)',
  'sons-diversos': 'Pares de Sons (RR, P/B, F/V, T/D...)',
  ortografia: 'Ortografia (RR, S/SS/Ç, L/U, G/J, S/Z, M/N, H)',
  'trava-linguas': 'Trava-línguas (Articulação da Fala)',
  silabas: 'Separação de Sílabas (ô-ni-bus, pi-o-lho, sa-ú-de...)',
  ditado: 'Ditado & Escrita',
  relogio: 'Relógio Analógico (12h)',
  'relogio-24h': 'Relógio 24 Horas (+12 / −12)'
};

const TAB_TITLES = {
  sounds: 'Radar de Sons | Som & Hora',
  syllables: 'Corta-Sílabas | Som & Hora',
  spelling: 'Ditado & Escrita | Som & Hora',
  clock: 'Relógio Analógico | Som & Hora',
  print: 'Folhas para Imprimir | Som & Hora'
};

function defaultProgress() {
  return {
    stars: 0,
    streak: 0,
    bestStreak: 0,
    voiceRate: 0.96,
    voiceUri: '',
    syllableMode: 'rhythm',
    useNeuralAudio: true,
    praiseEnabled: true,
    skills: {
      'encontro-lr': { ok: 0, total: 0 },
      'digrafo-lh': { ok: 0, total: 0 },
      'ch-x': { ok: 0, total: 0 },
      'sons-diversos': { ok: 0, total: 0 },
      ortografia: { ok: 0, total: 0 },
      'trava-linguas': { ok: 0, total: 0 },
      silabas: { ok: 0, total: 0 },
      ditado: { ok: 0, total: 0 },
      relogio: { ok: 0, total: 0 },
      'relogio-24h': { ok: 0, total: 0 }
    }
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    const base = defaultProgress();
    return {
      ...base,
      ...parsed,
      skills: { ...base.skills, ...(parsed.skills || {}) }
    };
  } catch {
    return defaultProgress();
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Armazenamento indisponível ou bloqueado
  }
}

class App {
  constructor() {
    this.progress = loadProgress();
    this.activeTab = 'sounds';
    this.activeModule = null;
    this.deferredInstallPrompt = null;

    speech.setBaseRate(this.progress.voiceRate);
    speech.setPreferredVoice(this.progress.voiceUri);
    speech.setSyllableMode(this.progress.syllableMode);
    speech.setUseNeuralAudio(this.progress.useNeuralAudio);
    speech.setPraiseEnabled(this.progress.praiseEnabled);

    this.mainEl = document.getElementById('module-container');
    this.starsEl = document.getElementById('stat-stars');
    this.streakEl = document.getElementById('stat-streak');
    this.parentsDialog = document.getElementById('parents-dialog');
    this.installBtn = document.getElementById('btn-install-pwa');

    this.bindGlobalUi();
    this.setupDialogFallback();
    this.setupPwaInstall();
    this.registerServiceWorker();
    this.updateTopStats();
    this.switchTab('sounds');
  }

  recordResult(skillKey, isCorrect) {
    if (!this.progress.skills[skillKey]) {
      this.progress.skills[skillKey] = { ok: 0, total: 0 };
    }
    this.progress.skills[skillKey].total += 1;
    if (isCorrect) {
      this.progress.skills[skillKey].ok += 1;
      this.progress.stars += 1;
      this.progress.streak += 1;
      if (this.progress.streak > this.progress.bestStreak) {
        this.progress.bestStreak = this.progress.streak;
      }
    } else {
      this.progress.streak = 0;
    }
    saveProgress(this.progress);
    this.updateTopStats();
  }

  updateTopStats() {
    if (this.starsEl) this.starsEl.textContent = String(this.progress.stars);
    if (this.streakEl) this.streakEl.textContent = String(this.progress.streak);
  }

  switchTab(tabId) {
    if (this.activeModule?.destroy) {
      this.activeModule.destroy();
    }
    this.activeTab = tabId;
    document.title = TAB_TITLES[tabId] || 'Som & Hora';

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });

    const ctx = {
      recordResult: (skill, ok) => this.recordResult(skill, ok)
    };

    if (tabId === 'sounds') {
      this.activeModule = createSoundsModule(this.mainEl, ctx);
    } else if (tabId === 'syllables') {
      this.activeModule = createSyllablesModule(this.mainEl, ctx);
    } else if (tabId === 'spelling') {
      this.activeModule = createSpellingModule(this.mainEl, ctx);
    } else if (tabId === 'clock') {
      this.activeModule = createClockModule(this.mainEl, ctx);
    } else if (tabId === 'print') {
      this.activeModule = createPrintableModule(this.mainEl);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  renderParentsStats() {
    const body = document.getElementById('parents-stats-body');
    const voiceStatus = document.getElementById('voice-status-text');
    const voiceSelect = document.getElementById('voice-select');
    const rateInput = document.getElementById('voice-rate-select');
    const sylModeSelect = document.getElementById('syllable-mode-select');

    const neuralToggle = document.getElementById('toggle-neural-audio');
    const praiseToggle = document.getElementById('toggle-praise-audio');
    const offlineStatus = document.getElementById('offline-audio-status');

    if (neuralToggle) neuralToggle.checked = this.progress.useNeuralAudio !== false;
    if (praiseToggle) praiseToggle.checked = this.progress.praiseEnabled !== false;

    if (rateInput) {
      const rateStr = String(this.progress.voiceRate);
      const hasOpt = [...rateInput.options].some((o) => o.value === rateStr);
      rateInput.value = hasOpt ? rateStr : '0.96';
    }
    if (sylModeSelect) {
      sylModeSelect.value = this.progress.syllableMode === 'syllable-voice' ? 'syllable-voice' : 'rhythm';
    }

    if (offlineStatus) {
      speech.countCachedAudio().then(({ cached, total }) => {
        if (!total) {
          offlineStatus.textContent = 'Áudios neurais ainda carregando...';
        } else if (cached >= total) {
          offlineStatus.textContent = `✅ Todos os ${total} áudios neurais estão salvos para funcionar 100% sem internet!`;
        } else {
          offlineStatus.textContent = `${cached} de ${total} áudios já salvos no aparelho (cada palavra ouvida também fica salva automaticamente).`;
        }
      });
    }

    const ptVoices = speech.getPortugueseVoices();
    if (voiceSelect) {
      if (!ptVoices.length) {
        voiceSelect.innerHTML = '<option value="">Nenhuma voz PT-BR detectada</option>';
        voiceSelect.disabled = true;
      } else {
        voiceSelect.disabled = false;
        const currentUri = speech.selectedVoice?.voiceURI || '';
        voiceSelect.innerHTML = ptVoices
          .map((v) => {
            const tag = /natural|neural|online/i.test(v.name)
              ? ' ★ Natural'
              : /google/i.test(v.name)
                ? ' ★ Google'
                : '';
            const selected = v.voiceURI === currentUri ? 'selected' : '';
            return `<option value="${v.voiceURI.replace(/"/g, '&quot;')}" ${selected}>${v.name}${tag}</option>`;
          })
          .join('');
      }
    }

    if (voiceStatus) {
      if (speech.useNeuralAudio && speech.manifestReady) {
        voiceStatus.textContent = `🎙️ Voz Neural Ativa: Francisca PT-BR (${speech.manifestCount} áudios gravados — igual em todos os aparelhos).`;
      } else if (!speech.supported) {
        voiceStatus.textContent = 'Este navegador não possui síntese de voz. Os exercícios visuais e de impressão continuam funcionando normalmente.';
      } else if (speech.isLegacyRoboticVoice()) {
        voiceStatus.textContent = `Voz reserva ativa: ${speech.selectedVoice.name} (voz básica do sistema). Mantenha a "Voz neural gravada" ligada para qualidade máxima!`;
      } else if (speech.hasPortugueseVoice()) {
        voiceStatus.textContent = `Voz reserva do navegador: ${speech.selectedVoice.name}.`;
      } else {
        voiceStatus.textContent = 'Nenhuma voz reserva PT-BR detectada no navegador (os áudios neurais gravados continuam funcionando normalmente).';
      }
    }

    if (!body) return;
    body.innerHTML = Object.entries(SKILL_LABELS)
      .map(([key, label]) => {
        const stat = this.progress.skills[key] || { ok: 0, total: 0 };
        const pct = stat.total ? Math.round((stat.ok / stat.total) * 100) : 0;
        const statusText = stat.total ? `${stat.ok} de ${stat.total} (${pct}%)` : 'Ainda não praticado';
        return `
          <div class="stat-row">
            <div class="stat-row-top">
              <span class="stat-label">${label}</span>
              <span class="stat-value">${statusText}</span>
            </div>
            <div class="stat-bar-track" aria-hidden="true">
              <div class="stat-bar-fill" style="--pct: ${pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  bindGlobalUi() {
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
    });

    const muteBtn = document.getElementById('btn-toggle-mute');
    muteBtn?.addEventListener('click', () => {
      const nextMuted = !speech.muted;
      speech.setMuted(nextMuted);
      muteBtn.setAttribute('aria-pressed', String(nextMuted));
      muteBtn.textContent = nextMuted ? '🔇' : '🔊';
      muteBtn.setAttribute('aria-label', nextMuted ? 'Ativar som' : 'Silenciar som');
    });

    document.getElementById('btn-open-parents')?.addEventListener('click', () => {
      this.renderParentsStats();
      this.parentsDialog?.showModal();
    });

    this.parentsDialog?.addEventListener('close', () => {
      this.parentsDialog.returnValue = '';
    });

    document.getElementById('toggle-neural-audio')?.addEventListener('change', (e) => {
      this.progress.useNeuralAudio = e.target.checked;
      speech.setUseNeuralAudio(this.progress.useNeuralAudio);
      saveProgress(this.progress);
      this.renderParentsStats();
    });

    document.getElementById('toggle-praise-audio')?.addEventListener('change', (e) => {
      this.progress.praiseEnabled = e.target.checked;
      speech.setPraiseEnabled(this.progress.praiseEnabled);
      saveProgress(this.progress);
    });

    document.getElementById('btn-prefetch-audio')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const statusEl = document.getElementById('offline-audio-status');
      btn.disabled = true;
      btn.textContent = '⏳ Baixando áudios...';
      try {
        const res = await speech.prefetchAllAudio(({ done, total }) => {
          if (statusEl) statusEl.textContent = `Baixando áudios offline: ${done} de ${total}...`;
        });
        if (statusEl) {
          statusEl.textContent = res.errors
            ? `Concluído com ${res.errors} avisos (${res.done - res.errors} de ${res.total} salvos offline).`
            : `✅ Todos os ${res.total} áudios neurais foram salvos para usar 100% sem internet!`;
        }
        btn.textContent = '✅ Áudios salvos offline';
      } catch (err) {
        if (statusEl) statusEl.textContent = err.message || 'Não foi possível salvar os áudios agora.';
        btn.disabled = false;
        btn.textContent = '📥 Tentar baixar novamente';
      }
    });

    document.getElementById('voice-select')?.addEventListener('change', (e) => {
      this.progress.voiceUri = e.target.value;
      speech.setPreferredVoice(this.progress.voiceUri);
      saveProgress(this.progress);
      this.renderParentsStats();
      speech.speak('cachorro');
    });

    document.getElementById('voice-rate-select')?.addEventListener('change', (e) => {
      const val = Number(e.target.value);
      this.progress.voiceRate = val;
      speech.setBaseRate(val);
      saveProgress(this.progress);
      speech.speak('ônibus');
    });

    document.getElementById('syllable-mode-select')?.addEventListener('change', (e) => {
      this.progress.syllableMode = e.target.value;
      speech.setSyllableMode(this.progress.syllableMode);
      saveProgress(this.progress);
    });

    document.getElementById('btn-test-voice')?.addEventListener('click', () => {
      speech.speak('cachorro');
    });

    document.getElementById('btn-test-syllables')?.addEventListener('click', () => {
      speech.speakSyllables(['ô', 'ni', 'bus'], null, null, 'ônibus');
    });

    document.getElementById('btn-test-piolho')?.addEventListener('click', () => {
      speech.speakSyllables(['pi', 'o', 'lho'], null, null, 'piolho');
    });

    document.getElementById('btn-test-clock')?.addEventListener('click', () => {
      speech.speakClock(15, 30, { is24h: true, fallbackText: 'Quinze e trinta' });
    });

    const resetBtn = document.getElementById('btn-reset-progress');
    const resetConfirm = document.getElementById('reset-confirm-msg');
    let resetArmed = false;

    resetBtn?.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        if (resetConfirm) resetConfirm.classList.add('is-visible');
        resetBtn.textContent = 'Confirmar: zerar estatísticas';
        return;
      }
      resetArmed = false;
      this.progress = defaultProgress();
      saveProgress(this.progress);
      this.updateTopStats();
      this.renderParentsStats();
      if (resetConfirm) resetConfirm.classList.remove('is-visible');
      resetBtn.textContent = 'Zerar progresso';
    });
  }

  /**
   * Fallback progressivo para light-dismiss de <dialog closedby="any">
   * em navegadores que ainda não suportam a propriedade closedBy (ex.: Safari).
   */
  setupDialogFallback() {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      }
    }
  }

  setupPwaInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      if (this.installBtn) this.installBtn.hidden = false;
    });

    this.installBtn?.addEventListener('click', async () => {
      if (!this.deferredInstallPrompt) return;
      this.deferredInstallPrompt.prompt();
      await this.deferredInstallPrompt.userChoice;
      this.deferredInstallPrompt = null;
      this.installBtn.hidden = true;
    });
  }

  registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignora erro caso aberto sem HTTPS/localhost
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});
