import { LABELS } from '../content/listen.js';
import { readBackIds } from '../content/screen-audio.js';
import { hearButton } from '../safety/speak.js';
import { button, el, langOf, show, text } from './ui.js';
import { checkDanger } from './urgent.js';
import { record, say, send } from './recorder.js';
import { fakeAnswer, isFake } from './fake-answer.js';

const FIELDS = ['age', 'reason', 'symptoms', 'treatments_tried'];
const field = (value, status) => ({ value, status, confirmed: false });

// She speaks, then says yes or no to each value the app understood.
// Writes caseFile.voice, and adds "discharge" to danger.get_checked if she mentions it.
// A danger sign goes straight to the urgent screen, and done is not called.
export function start(caseFile, done) {
  const lang = langOf(caseFile);
  const fake = isFake();
  let tries = 0;
  let again = false; // she chose "Record again" while her details were read back
  const passes = {}; // each lets the server say one detail, for a few minutes after her clip
  caseFile.voice = { danger_signs: [] };
  FIELDS.forEach(name => { caseFile.voice[name] = field(null, 'missing'); });
  ask('voice_ask');

  function screen(icon, id, buttons) {
    return show(lang, '', [
      note(),
      el('div', icon, { className: 'icon' }),
      el('h1', text(id, lang)),
      ...buttons
    ]);
  }

  function note() {
    return el('p', text(fake ? 'sample' : 'voice_privacy', lang), { className: 'sample' });
  }

  function ask(id) {
    const privacy = fake ? 'sample' : 'voice_privacy';
    screen('🎤', id, [
      hearButton(lang, text(id, lang) + ' ' + text(privacy, lang), [id, privacy]),
      button('🎤 ' + text('speak', lang), '', listen),
      again ? button(text('go_on', lang), 'plain', () => { again = false; confirm(0); }) // keeps her earlier answers
        : button(text(id === 'voice_ask' ? 'skip' : 'go_on', lang), 'plain', () => done(caseFile))
    ]);
  }

  async function listen() {
    if (fake) {
      screen('👂', 'listening', [button('⏹ ' + text('stop', lang), '', () => hear(fakeAnswer()))]);
      return;
    }
    let here = screen('🎤', 'wait', []);
    let recording;
    try {
      recording = await record(() => here.isConnected);
    } catch (error) {
      if (here.isConnected) ask('no_mic');
      return;
    }
    if (!here.isConnected) return recording.stop();
    here = screen('👂', 'listening', [button('⏹ ' + text('stop', lang), '', recording.stop)]);
    const clip = await recording.clip;
    if (!here.isConnected) return;
    here = screen('⏳', 'wait', []);
    try {
      const heard = await send(clip, lang);
      if (here.isConnected) hear(heard);
    } catch (error) {
      if (here.isConnected) ask('try_again');
    }
  }

  // A second try keeps what she already confirmed. After "Record again", whatever she mentions
  // replaces the old answer, and the rest is asked again. Neither ever drops a danger sign.
  function hear(heard) {
    tries += 1;
    const voice = caseFile.voice;
    FIELDS.forEach(name => {
      if (again ? heard[name].status === 'missing' : voice[name].confirmed) {
        if (again) voice[name].confirmed = false;
        return;
      }
      voice[name] = heard[name];
      passes[name] = heard.pass;
    });
    again = false;
    heard.danger_signs.forEach(code => {
      if (!voice.danger_signs.includes(code)) voice.danger_signs.push(code);
    });
    const checks = caseFile.danger && caseFile.danger.get_checked;
    if (checks && (heard.symptoms.value || []).includes('white_discharge') && !checks.includes('discharge')) {
      checks.push('discharge');
    }
    // Danger comes before any value is read back.
    checkDanger(caseFile, () => confirm(0));
  }

  function confirm(i) {
    if (i === FIELDS.length) return finish();
    const name = FIELDS[i];
    const heard = caseFile.voice[name];
    if (heard.status !== 'read' || heard.confirmed) return confirm(i + 1);
    show(lang, '', [
      note(),
      el('p', text(name, lang)),
      el('h1', words(name, heard.value)),
      el('p', text('is_right', lang)),
      hearButton(lang, spoken(name, heard.value), readBackIds(name, heard.value),
        passes[name] && (() => say({ lang, name, value: heard.value, words: spoken(name, heard.value), pass: passes[name] }))),
      button('✅ ' + text('yes', lang), '', () => { heard.confirmed = true; confirm(i + 1); }),
      button('❌ ' + text('no', lang), '', () => { caseFile.voice[name] = field(null, 'unclear'); confirm(i + 1); }),
      button('🎤 ' + text('record_again', lang), 'link', () => { again = true; ask('voice_ask'); })
    ]);
  }

  function finish() {
    const voice = caseFile.voice;
    const doubt = FIELDS.some(name => voice[name].status === 'unclear' || voice[name].status === 'odd');
    const nothing = FIELDS.every(name => voice[name].status !== 'read');
    if (tries < 2 && (doubt || nothing)) return ask('not_clear');
    done(caseFile);
  }

  // api/voice.py puts the same sentence together and only speaks it if the two match.
  function spoken(name, value) {
    return text(name, lang) + '. ' + words(name, value) + '. ' + text('is_right', lang);
  }

  function words(name, value) {
    const label = code => {
      const known = LABELS[String(code).toLowerCase().replace(/ /g, '_')];
      return known ? known[lang] : String(code);
    };
    if (name === 'age') return value + ' ' + text('years', lang);
    if (name === 'reason') return label(value);
    if (!value.length) return text('none', lang);
    if (name === 'treatments_tried') {
      return value.map(item => label(item.name) + ' (' + text(item.result, lang) + ')').join(', ');
    }
    return value.map(label).join(', ');
  }
}
