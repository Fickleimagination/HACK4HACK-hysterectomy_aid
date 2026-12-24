import { LABELS } from '../content/listen.js';
import { button, el, langOf, show } from '../voice/ui.js';
import { t } from '../safety/wording.js';
import { emptyPaper, fakePaper } from './fake-result.js';

const FIELDS = ['age', 'reason', 'symptoms', 'treatments_tried', 'size_cm', 'size_weeks', 'hb'];
const KEY_FIELDS = ['age', 'reason', 'symptoms', 'hb'];

const sampleNote = (lang, id) => el('p', t('sample_label', lang) + ': ' + t(id, lang), { className: 'sample' });

// Keeps what she already confirmed, and never drops a danger sign.
function merge(old, fresh) {
  if (!old) return fresh;
  FIELDS.forEach(name => { if (old[name].confirmed) fresh[name] = old[name]; });
  fresh.danger_signs = [...new Set(old.danger_signs.concat(fresh.danger_signs))];
  return fresh;
}

// Opens the camera. The chosen photo is never read, sent or stored: any photo gives the FAKE result.
// Calls done(caseFile, { skipped }). skipped is true when she has no paper.
export function start(caseFile, done, again) {
  const lang = langOf(caseFile);
  const camera = el('input', '', { type: 'file', accept: 'image/*', hidden: true });
  camera.setAttribute('capture', 'environment');
  camera.onchange = () => {
    camera.value = '';
    caseFile.paper = merge(caseFile.paper, fakePaper());
    done(caseFile, { skipped: false });
  };
  show(lang, '', [
    sampleNote(lang, 'photo_note'),
    el('div', '📷', { className: 'icon' }),
    el('h1', t('photo_title', lang)),
    camera,
    button('📷 ' + t(again ? 'new_photo' : 'take_photo', lang), '', () => camera.click()),
    button(t(again ? 'go_on' : 'no_paper', lang), 'plain', () => {
      caseFile.paper = caseFile.paper || emptyPaper();
      done(caseFile, { skipped: true });
    })
  ]);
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
      sampleNote(lang, 'result_note'),
      el('p', t(name, lang)),
      el('h1', words(name, item.value)),
      el('p', t('is_right', lang)),
      button('✅ ' + t('yes', lang), '', () => { item.confirmed = true; next(i + 1); }),
      button('❌ ' + t('no', lang), 'plain', () => {
        caseFile.paper[name] = { value: null, status: 'unclear', confirmed: false };
        next(i + 1);
      })
    ]);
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

export function needsHelp(caseFile) {
  return KEY_FIELDS.some(name => ['unclear', 'odd'].includes(caseFile.paper[name].status));
}

// Offered once. retake opens the camera again; skip carries on without a new photo.
export function offerNewPhoto(caseFile, retake, skip) {
  const lang = langOf(caseFile);
  show(lang, '', [
    el('div', '📷', { className: 'icon' }),
    el('h1', t('new_photo_q', lang)),
    button('📷 ' + t('new_photo', lang), '', retake),
    button(t('go_on', lang), 'plain', skip)
  ]);
}

export function suggestHealthWorker(caseFile, done) {
  const lang = langOf(caseFile);
  show(lang, '', [
    el('div', '🧑‍⚕️', { className: 'icon' }),
    el('p', t('health_worker', lang)),
    button(t('go_on', lang), '', () => done(caseFile))
  ]);
}
