import { button } from '../voice/ui.js';
import { t } from './wording.js';

// "Tap to hear": the phone's own voice, so nothing is downloaded. It never plays by itself, and it
// stops when any button is tapped, when the screen changes, or when she exits.
const TAGS = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' };
const have = 'speechSynthesis' in window;
const norm = tag => String(tag).toLowerCase().replace('_', '-'); // some phones write mr_IN

// undefined: the phone has not listed its voices yet. null: it has, and none fits this language.
// Otherwise the best voice: the India one if there is one, else any voice for the same language.
function voiceFor(lang) {
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return undefined;
  const same = voices.filter(voice => norm(voice.lang).split('-')[0] === lang);
  return same.find(voice => norm(voice.lang) === norm(TAGS[lang])) || same[0] || null;
}

let waiting = null;    // the short wait before a later tap speaks
let spokenOnce = false; // the first tap must speak at once, because iPhones need that

// Stops the sound, and also a sound that is still waiting to start.
export function stop() {
  clearTimeout(waiting);
  waiting = null;
  if (have) speechSynthesis.cancel();
}

// What the phone reads: "?" becomes a comma, so there is still a pause, and emoji are dropped.
// The words on screen are not changed.
const spoken = words => words.replace(/[?？؟]/g, ',').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim();

function say(lang, words) {
  stop(); // a quick second tap cancels the first, so only the last tap speaks
  const speak = () => {
    waiting = null;
    const voice = voiceFor(lang);
    if (voice === null) return; // never read in the wrong language
    const line = new SpeechSynthesisUtterance(spoken(words));
    line.lang = voice ? voice.lang : TAGS[lang];
    if (voice) line.voice = voice;
    speechSynthesis.speak(line);
  };
  if (spokenOnce) waiting = setTimeout(speak, 200); // later taps: let cancel() finish first
  else speak();
  spokenOnce = true;
}

if (have) {
  // Any button or call link except a "Tap to hear" button stops the sound, before that button does its work.
  document.addEventListener('click', event => {
    const tapped = event.target.closest && event.target.closest('button, a');
    if (tapped && !tapped.dataset.hear) stop();
  }, true);
  // A new screen stops it too.
  const app = document.getElementById('app');
  if (app) new MutationObserver(stop).observe(app, { childList: true });
}

// words: the text to read, or a function that returns it. The button hides if the phone has no
// voice for her language, and shows again if voices load late.
export function hearButton(lang, words) {
  const node = button('🔊 ' + t('tap_to_hear', lang), 'plain', () => say(lang, typeof words === 'function' ? words() : words));
  node.dataset.hear = '1';
  const update = () => { node.style.display = have && voiceFor(lang) !== null ? '' : 'none'; };
  update();
  if (have) {
    const watch = () => {
      if (!node.isConnected && node.dataset.seen) return speechSynthesis.removeEventListener('voiceschanged', watch);
      if (node.isConnected) node.dataset.seen = '1';
      update();
    };
    speechSynthesis.addEventListener('voiceschanged', watch);
  }
  return node;
}
