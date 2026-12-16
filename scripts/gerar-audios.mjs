/**
 * Gerador offline de áudios neurais MP3 (Microsoft Edge — pt-BR-FranciscaNeural)
 * para o PWA Som & Hora.
 *
 * Como usar no futuro se adicionar novas palavras em js/data/words.js:
 *   npm install --no-save msedge-tts
 *   node scripts/gerar-audios.mjs
 *
 * Arquivos já gerados são reaproveitados automaticamente (só gera os novos).
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'audio');
const VOICE = process.env.TTS_VOICE || 'pt-BR-FranciscaNeural';
const CONCURRENCY = Number(process.env.TTS_CONCURRENCY) || 4;

const pkgImport = process.env.TTS_PKG_PATH
  ? pathToFileURL(process.env.TTS_PKG_PATH).href
  : 'msedge-tts';

const { MsEdgeTTS, OUTPUT_FORMAT } = await import(pkgImport);
const { WORDS, MINIMAL_PAIRS, FILL_CHALLENGES, TONGUE_TWISTERS } = await import(
  pathToFileURL(path.join(ROOT, 'js/data/words.js')).href
);

function normalizeKey(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ');
}

function makeUniqueSlug(text, usedSlugs) {
  const base = normalizeKey(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';

  if (!usedSlugs.has(base)) {
    usedSlugs.add(base);
    return base;
  }
  const hash = crypto.createHash('sha1').update(text).digest('hex').slice(0, 4);
  const candidate = `${base}-${hash}`;
  usedSlugs.add(candidate);
  return candidate;
}

const HOUR_SPOKEN_24 = [
  'Meia-noite', 'Uma hora', 'Duas horas', 'Três horas', 'Quatro horas', 'Cinco horas',
  'Seis horas', 'Sete horas', 'Oito horas', 'Nove horas', 'Dez horas', 'Onze horas',
  'Meio-dia', 'Treze horas', 'Quatorze horas', 'Quinze horas', 'Dezesseis horas', 'Dezessete horas',
  'Dezoito horas', 'Dezenove horas', 'Vinte horas', 'Vinte e uma horas', 'Vinte e duas horas', 'Vinte e três horas'
];

const MINUTE_UNITS = [
  '', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove',
  'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'
];
const MINUTE_TENS = { 20: 'vinte', 30: 'trinta', 40: 'quarenta', 50: 'cinquenta' };

function minuteSpoken(m) {
  if (m === 0) return 'em ponto.';
  if (m < 20) return `e ${MINUTE_UNITS[m]}.`;
  const t = Math.floor(m / 10) * 10;
  const u = m % 10;
  return u === 0 ? `e ${MINUTE_TENS[t]}.` : `e ${MINUTE_TENS[t]} e ${MINUTE_UNITS[u]}.`;
}

const UI_PHRASES = {
  'ok-1': 'Mandou muito bem!',
  'ok-2': 'Acertou em cheio!',
  'ok-3': 'Excelente!',
  'ok-4': 'Perfeito!',
  'ok-5': 'Isso mesmo!',
  'ok-6': 'Muito bem!',
  'try-1': 'Quase lá! Tente mais uma vez.',
  'try-2': 'Boa tentativa! Escute bem devagar.',
  'inst-sounds': 'Toque para ouvir a palavra com atenção e escolha a opção certa.',
  'inst-syllables': 'Toque nos espacinhos entre as letras para separar as sílabas no ritmo das palmas.',
  'inst-spelling': 'Ouça a palavra com calma e monte ou escreva cada letra.',
  'inst-clock': 'O ponteiro curto laranja mostra as horas. O ponteiro longo azul mostra os minutos.',
  'inst-clock-24h': 'Truque rápido do relógio de 24 horas: depois do meio-dia, faça menos 12 para achar o ponteiro, ou some mais 12 para passar para o relógio digital!'
};

function buildJobList() {
  const jobs = [];
  const manifest = {
    voice: VOICE,
    generatedAt: new Date().toISOString(),
    words: {},
    phrases: {},
    clock: {},
    ui: {}
  };

  // 1. Todas as palavras únicas (WORDS + pares mínimos + lacunas + palavras dos trava-línguas)
  const uniqueWords = new Set();
  for (const w of WORDS) uniqueWords.add(w.word);
  for (const p of MINIMAL_PAIRS) {
    uniqueWords.add(p.a.word);
    uniqueWords.add(p.b.word);
  }
  for (const c of FILL_CHALLENGES) uniqueWords.add(c.word);
  for (const t of TONGUE_TWISTERS) {
    for (const token of t.text.split(/\s+/)) {
      const clean = token.replace(/[.,!?;:()"]/g, '').trim().toLowerCase();
      if (clean.length >= 1) uniqueWords.add(clean);
    }
  }

  const usedWordSlugs = new Set();
  for (const word of [...uniqueWords].sort((a, b) => a.localeCompare(b, 'pt-BR'))) {
    const key = normalizeKey(word);
    const slug = makeUniqueSlug(key, usedWordSlugs);
    const relPath = `audio/w/${slug}.mp3`;
    manifest.words[key] = relPath;
    jobs.push({
      relPath,
      text: `${word}.`,
      rate: '-5%'
    });
  }

  // 2. Trava-línguas completos
  TONGUE_TWISTERS.forEach((t, idx) => {
    const key = normalizeKey(t.text);
    const relPath = `audio/t/t-${String(idx + 1).padStart(2, '0')}.mp3`;
    manifest.phrases[key] = relPath;
    jobs.push({
      relPath,
      text: t.text,
      rate: '-8%'
    });
  });

  // 3. Peças do relógio 12h e 24h
  for (let h = 0; h < 24; h++) {
    const relPath = `audio/c/h-${h}.mp3`;
    manifest.clock[`h-${h}`] = relPath;
    jobs.push({ relPath, text: `${HOUR_SPOKEN_24[h]}.`, rate: '-4%' });
  }
  manifest.clock['h-12-horas'] = 'audio/c/h-12-horas.mp3';
  jobs.push({ relPath: 'audio/c/h-12-horas.mp3', text: 'Doze horas.', rate: '-4%' });

  for (let m = 0; m < 60; m++) {
    const relPath = `audio/c/m-${m}.mp3`;
    manifest.clock[`m-${m}`] = relPath;
    jobs.push({ relPath, text: minuteSpoken(m), rate: '-4%' });
  }
  manifest.clock['m-meia'] = 'audio/c/m-meia.mp3';
  jobs.push({ relPath: 'audio/c/m-meia.mp3', text: 'e meia.', rate: '-4%' });

  const periods = {
    'p-manha': 'da manhã.',
    'p-tarde': 'da tarde.',
    'p-noite': 'da noite.',
    'p-madrugada': 'da madrugada.'
  };
  for (const [key, text] of Object.entries(periods)) {
    const relPath = `audio/c/${key}.mp3`;
    manifest.clock[key] = relPath;
    jobs.push({ relPath, text, rate: '-4%' });
  }

  // 4. Frases de incentivo e instruções da interface
  for (const [key, text] of Object.entries(UI_PHRASES)) {
    const relPath = `audio/u/${key}.mp3`;
    manifest.ui[key] = relPath;
    jobs.push({ relPath, text, rate: '-4%' });
  }

  return { jobs, manifest };
}

async function fileExistsNonEmpty(fullPath) {
  try {
    const st = await fs.stat(fullPath);
    return st.size > 200;
  } catch {
    return false;
  }
}

async function createTtsClient() {
  const tts = new MsEdgeTTS({ connectionTimeoutMs: 15000, synthesisTimeoutMs: 25000 });
  await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  return tts;
}

async function synthesizeWithRetry(clientHolder, job, attempt = 1) {
  const fullPath = path.join(ROOT, job.relPath);
  if (await fileExistsNonEmpty(fullPath)) return 'skipped';

  try {
    if (!clientHolder.tts) clientHolder.tts = await createTtsClient();
    const { audioStream } = clientHolder.tts.toStream(job.text, {
      rate: job.rate || '-4%',
      pitch: '+0Hz'
    });
    const chunks = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }
    const buf = Buffer.concat(chunks);
    if (buf.length < 200) throw new Error(`Áudio vazio (${buf.length} bytes)`);
    await fs.writeFile(fullPath, buf);
    return 'generated';
  } catch (err) {
    try {
      clientHolder.tts?.close();
    } catch {
      // ignora erro ao fechar socket
    }
    clientHolder.tts = null;

    if (attempt < 4) {
      await new Promise((r) => setTimeout(r, 450 * attempt));
      return synthesizeWithRetry(clientHolder, job, attempt + 1);
    }
    throw new Error(`Falha ao gerar ${job.relPath} ("${job.text}"): ${err.message}`);
  }
}

async function main() {
  for (const sub of ['w', 't', 'c', 'u']) {
    await fs.mkdir(path.join(AUDIO_DIR, sub), { recursive: true });
  }

  const { jobs, manifest } = buildJobList();
  console.log(`Voz: ${VOICE} | Total de áudios planejados: ${jobs.length}`);

  let generated = 0;
  let skipped = 0;
  let failed = [];
  let cursor = 0;

  async function worker() {
    const holder = { tts: null };
    try {
      while (cursor < jobs.length) {
        const idx = cursor++;
        const job = jobs[idx];
        try {
          const res = await synthesizeWithRetry(holder, job);
          if (res === 'generated') generated++;
          else skipped++;
        } catch (err) {
          failed.push(err.message);
        }
        const done = generated + skipped + failed.length;
        if (done % 50 === 0 || done === jobs.length) {
          console.log(`Progresso: ${done}/${jobs.length} (gerados: ${generated}, existentes: ${skipped}, erros: ${failed.length})`);
        }
      }
    } finally {
      try {
        holder.tts?.close();
      } catch {
        // ignora
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  // Calcula tamanho total gerado
  let totalBytes = 0;
  for (const job of jobs) {
    try {
      const st = await fs.stat(path.join(ROOT, job.relPath));
      totalBytes += st.size;
    } catch {
      // ignora
    }
  }

  await fs.writeFile(
    path.join(AUDIO_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );

  console.log(`\nConcluído! Gerados: ${generated} | Reaproveitados: ${skipped} | Erros: ${failed.length}`);
  console.log(`Tamanho total da pasta audio/: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);

  if (failed.length) {
    console.error('\nItens com erro:');
    failed.slice(0, 15).forEach((m) => console.error(' -', m));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
