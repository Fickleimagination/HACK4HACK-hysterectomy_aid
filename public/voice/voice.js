import { LABELS } from '../content/listen.js';
import { button, el, show, text } from './ui.js';
import { checkDanger } from './urgent.js';
import { understand } from './fake-answer.js';

const FIELDS = ['age', 'reason', 'symptoms', 'treatments_tried'];
const field = (value, status) => ({ value, status, confirmed: false });

// She speaks, hears each value back and says yes or no. Writes only caseFile.voice.
// FAKE for now: no microphone and no server, see fake-answer.js.
export function start(caseFile, done) {
  const lang = caseFile.lang;
  const sampleNote = () => el('p', text('sample', lang), { className: 'sample' });

  show(lang, '', [
    sampleNote(),
    el('div', '🎤', { className: 'icon' }),
    el('h1', text('voice_ask', lang)),
    button('🎤 ' + text('speak', lang), '', listen),
    button(text('skip', lang), 'plain', skip)
  ]);

  function listen() {
    show(lang, '', [
      sampleNote(),
      el('div', '👂', { className: 'icon' }),
      el('h1', text('listening', lang)),
      button('⏹ ' + text('stop', lang), '', () => {
        caseFile.voice = understand();
        // Danger comes before reading anything back.
        checkDanger(caseFile, () => confirm(0));
      })
    ]);
  }

  function skip() {
    caseFile.voice = { danger_signs: [] };
    FIELDS.forEach(name => { caseFile.voice[name] = field(null, 'missing'); });
    done(caseFile);
  }

  function confirm(i) {
    if (i === FIELDS.length) return done(caseFile);
    const name = FIELDS[i];
    const heard = caseFile.voice[name];
    if (heard.status !== 'read') return confirm(i + 1);
    show(lang, '', [
      sampleNote(),
      el('p', text(name, lang)),
      el('h1', words(name, heard.value)),
      el('p', text('is_right', lang)),
      button('✅ ' + text('yes', lang), '', () => { heard.confirmed = true; confirm(i + 1); }),
      button('❌ ' + text('no', lang), '', () => { caseFile.voice[name] = field(null, 'unclear'); confirm(i + 1); })
    ]);
  }

  function words(name, value) {
    const label = code => {
      const known = LABELS[String(code).replace(/ /g, '_')];
      return known ? known[lang] || known.hi : String(code);
    };
    if (name === 'age') return value + ' ' + text('years', lang);
    if (name === 'reason') return label(value);
    if (!value.length) return text('none', lang);
    return value.map(item => label(item.name || item)).join(', ');
  }
}
