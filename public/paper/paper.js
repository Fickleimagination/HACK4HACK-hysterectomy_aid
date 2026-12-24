import { LABELS } from '../content/listen.js';
import { readBackIds } from '../content/screen-audio.js';
import { say } from '../voice/recorder.js';
import { button, el, langOf, show } from '../voice/ui.js';
import { hearButton } from '../safety/speak.js';
import { t } from '../safety/wording.js';
import { emptyPaper, fakePaper } from './fake-result.js';
import { combine, fillGaps } from './pages.js';
import { draw, open, shrink } from './shrink.js';

const WAIT_MS = 60000;
// For the team test page: size of the photo sent and seconds the server took.
export const lastRun = {};

// The fake result is for ?mock=1 or ?paper=. Only fake mode shows SAMPLE labels.
export const isFake = () => { const q = new URLSearchParams(location.search); return q.get('mock') === '1' || q.has('paper'); };

// Lets the server speak what it read from each photo, in our voice. Kept apart from the case file, and gone on Exit.
const passes = new WeakMap();

const FIELDS = ['age', 'reason', 'symptoms', 'treatments_tried', 'size_cm', 'size_weeks', 'hb'];
const KEY_FIELDS = ['age', 'reason', 'symptoms', 'hb'];

const sampleNote = (lang, id) => el('p', t('sample_label', lang) + ': ' + t(id, lang), { className: 'sample' });
const FILLED = ['age', 'reason', 'symptoms', 'treatments_tried', 'size_cm', 'size_weeks', 'hb', 'hospital'];

// Keeps what she already confirmed, and never drops a danger sign.
function merge(old, fresh) {
  if (!old) return fresh;
  FIELDS.forEach(name => { if (old[name].confirmed) fresh[name] = old[name]; });
  fresh.danger_signs = [...new Set(old.danger_signs.concat(fresh.danger_signs))];
  return fresh;
}

// Opens the camera. Fake mode: any photo gives the FAKE result and is never read.
// Real mode: the photo is shrunk, sent to /api/paper and forgotten.
// Calls done(caseFile, { skipped }). skipped is true when she has no paper, or the read failed and she went on.
// opts.memory (with memory.pages): one page of up to three, joined with the earlier pages by pages.js.
// opts.retake: only fills values that are unclear, odd or missing. No opts: one photo at a time (try.html).
export function start(caseFile, done, opts = {}) {
  const lang = langOf(caseFile);
  const fake = isFake();
  const memory = opts.memory;
  const retake = !!opts.retake;
  const later = retake || (memory && memory.pages.length > 0);
  const camera = el('input', '', { type: 'file', accept: 'image/*', hidden: true });
  camera.setAttribute('capture', 'environment');
  camera.onchange = () => {
    const file = camera.files[0];
    camera.value = '';
    if (fake) return take(fakePaper(retake || !memory ? 0 : memory.pages.length));
    if (file) preview(file);
  };
  ask();

  function ask() {
    show(lang, '', [
      fake ? sampleNote(lang, 'photo_note') : el('p', t('photo_privacy', lang), { className: 'sample' }),
      el('div', '📷', { className: 'icon' }),
      el('h1', t('photo_title', lang)),
      ...(fake ? [] : [el('p', t('photo_tip', lang))]),
      hearButton(lang, t('photo_title', lang) + (fake ? '' : ' ' + t('photo_tip', lang)), fake ? ['photo_title'] : ['photo_title', 'photo_tip']),
      camera,
      button('📷 ' + t(retake ? 'new_photo' : 'take_photo', lang), '', () => camera.click()),
      button(t(later ? 'go_on' : 'no_paper', lang), 'plain', skip)
    ]);
  }

  function skip() {
    caseFile.paper = caseFile.paper || emptyPaper();
    done(caseFile, { skipped: true });
  }

  // Real mode: she checks the photo and turns it before anything is sent. The photo lives in
  // memory only, and is freed when she sends it, takes a new one or leaves the screen.
  async function preview(file) {
    let turns = 0;
    let image;
    const canvas = el('canvas', '', { style: 'max-width:100%;max-height:max(120px,calc(100vh - 420px));margin:0 auto;display:block' });
    const release = () => {
      clearInterval(watch);
      file = null;
      if (image && image.close) image.close();
      image = null;
      canvas.width = canvas.height = 0;
    };
    const here = show(lang, '', [
      canvas,
      el('p', t('can_read_q', lang)),
      hearButton(lang, t('can_read_q', lang), ['can_read_q']),
      camera,
      button('🔄 ' + t('turn', lang), 'plain', () => { turns = (turns + 1) % 4; paint(); }),
      button('✅ ' + t('use_photo', lang), '', () => { const chosen = file; const quarter = turns; release(); read(chosen, quarter); }),
      button('📷 ' + t('new_photo', lang), 'plain', () => camera.click()) // the old photo stays until a new one is chosen; its screen then goes and frees it
    ]);
    const watch = setInterval(() => { if (!here.isConnected) release(); }, 250);
    try {
      image = await open(file);
      paint();
    } catch (error) {
      release();
      if (here.isConnected) failed();
    }

    function paint() {
      if (image) draw(image, canvas, turns, Math.min(1, 800 / Math.max(image.width || image.naturalWidth, image.height || image.naturalHeight)));
    }
  }

  async function read(file, turns) {
    const here = show(lang, '', [el('div', '⏳', { className: 'icon' }), el('h1', t('paper_wait', lang))]);
    const giveUp = new AbortController();
    const timer = setTimeout(() => giveUp.abort(), WAIT_MS);
    // If she exits or leaves the screen, the call is cancelled and the answer is ignored.
    const watch = setInterval(() => { if (!here.isConnected) giveUp.abort(); }, 250);
    try {
      const photo = await shrink(file, turns);
      file = null; // the original is no longer needed
      if (!here.isConnected) return;
      const started = Date.now();
      const response = await fetch('/api/paper', {
        method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: photo, signal: giveUp.signal
      });
      if (!response.ok) throw new Error('paper ' + response.status);
      const part = await response.json();
      if (!here.isConnected) return;
      lastRun.kb = Math.round(photo.size / 102.4) / 10;
      lastRun.seconds = Math.round((Date.now() - started) / 100) / 10;
      accept(part);
    } catch (error) {
      if (here.isConnected) failed();
    } finally {
      clearTimeout(timer);
      clearInterval(watch);
    }
  }

  // Anything that is not a whole paper part counts as a failure. Nothing is filled in.
  function accept(part) {
    if (!part || !FILLED.every(name => part[name] && typeof part[name] === 'object') || !Array.isArray(part.danger_signs)) {
      return failed();
    }
    const seen = part.seen_discharge === true;
    delete part.seen_discharge;
    if (part.pass) passes.set(caseFile, [...(passes.get(caseFile) || []), part.pass]);
    delete part.pass;
    const checks = caseFile.danger && caseFile.danger.get_checked;
    if (seen && checks && !checks.includes('discharge')) checks.push('discharge');
    take(part);
  }

  // Puts one page's result in the case file. A failed page never reaches here, so earlier pages stay.
  function take(part) {
    if (retake) {
      caseFile.paper = fillGaps(caseFile.paper || emptyPaper(), part, memory.conflicts || []);
    } else if (memory) {
      memory.pages.push(part);
      const joined = combine(memory.pages);
      caseFile.paper = joined.paper;
      memory.conflicts = joined.conflicts;
    } else {
      caseFile.paper = merge(caseFile.paper, part);
    }
    done(caseFile, { skipped: false });
  }

  function failed() {
    show(lang, '', [
      el('div', '⚠️', { className: 'icon' }),
      el('h1', t('try_again', lang)),
      hearButton(lang, t('try_again', lang), ['try_again']),
      camera,
      button('📷 ' + t('new_photo', lang), '', () => camera.click()),
      button(t('go_on', lang), 'plain', skip)
    ]);
  }
}

// One value per screen, for every value with status "read". Yes confirms it. No makes it unclear.
export function readBack(caseFile, done) {
  const lang = langOf(caseFile);
  next(0);

  function next(i) {
    if (i === FIELDS.length) return done(caseFile);
    const name = FIELDS[i];
    const item = caseFile.paper[name];
    if (item.status !== 'read' || item.confirmed) return next(i + 1);
    show(lang, '', [
      ...(isFake() ? [sampleNote(lang, 'result_note')] : []),
      el('p', t(name, lang)),
      el('h1', words(name, item.value)),
      el('p', t('is_right', lang)),
      hearButton(lang, spoken(name, item.value), readBackIds(name, item.value),
        passes.has(caseFile) && (() => say({ lang, name, value: item.value, words: spoken(name, item.value), pages: passes.get(caseFile) }))),
      button('✅ ' + t('yes', lang), '', () => { item.confirmed = true; next(i + 1); }),
      button('❌ ' + t('no', lang), 'plain', () => {
        caseFile.paper[name] = { value: null, status: 'unclear', confirmed: false };
        next(i + 1);
      })
    ]);
  }

  // api/voice.py puts the same sentence together and only speaks it if the two match.
  function spoken(name, value) {
    return t(name, lang) + '. ' + words(name, value) + '. ' + t('is_right', lang);
  }

  function words(name, value) {
    const label = code => {
      const known = LABELS[String(code).toLowerCase().replace(/ /g, '_')];
      return known ? known[lang] : String(code);
    };
    if (name === 'age') return value + ' ' + t('years', lang);
    if (name === 'reason') return label(value);
    if (name === 'symptoms') return value.length ? value.map(label).join(', ') : t('none', lang);
    if (name === 'treatments_tried') {
      return value.length ? value.map(x => label(x.name) + ' (' + t(x.result, lang) + ')').join(', ') : t('none', lang);
    }
    if (name === 'size_cm') return value + ' cm';
    if (name === 'size_weeks') return value + ' ' + t('weeks', lang);
    return value + ' g/dL';
  }
}

// "Do you have another page?" yes goes to the next photo, no goes on to the read-back.
export function askAnotherPage(caseFile, yes, no) {
  const lang = langOf(caseFile);
  show(lang, '', [
    el('div', '📷', { className: 'icon' }),
    el('h1', t('another_page_q', lang)),
    hearButton(lang, t('another_page_q', lang), ['another_page_q']),
    button('✅ ' + t('yes', lang), '', yes),
    button('❌ ' + t('no', lang), 'plain', no)
  ]);
}

export function needsHelp(caseFile) {
  return KEY_FIELDS.some(name => ['unclear', 'odd'].includes(caseFile.paper[name].status));
}

// Offered once. retake opens the camera again; skip carries on without a new photo.
export function offerNewPhoto(caseFile, retake, skip) {
  const lang = langOf(caseFile);
  show(lang, '', [
    el('div', '📷', { className: 'icon' }),
    el('h1', t('new_photo_q', lang)),
    hearButton(lang, t('new_photo_q', lang), ['new_photo_q']),
    button('📷 ' + t('new_photo', lang), '', retake),
    button(t('go_on', lang), 'plain', skip)
  ]);
}

export function suggestHealthWorker(caseFile, done) {
  const lang = langOf(caseFile);
  show(lang, '', [
    el('div', '🧑‍⚕️', { className: 'icon' }),
    el('p', t('health_worker', lang)),
    hearButton(lang, t('health_worker', lang), ['health_worker']),
    button(t('go_on', lang), '', () => done(caseFile))
  ]);
}
