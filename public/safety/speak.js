import { button } from '../voice/ui.js';
import { screenClips } from '../content/screen-audio.js';
import { t } from './wording.js';

// "Tap to hear": our recordings when every part of the screen has one, else the phone's own voice
// for the whole screen. It never plays by itself, and it stops when any button is tapped, when the
// screen changes, or when she exits.
const TAGS = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' };
const have = 'speechSynthesis' in window;
const norm = tag => String(tag).toLowerCase().replace('_', '-'); // some phones write mr_IN

// undefined: the phone has not listed its voices yet. null: it has, and none fits this language.
// Otherwise the best voice: the India one if there is one, else any voice for the same language.
function voiceFor(lang) {
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return undefined;
  const same = voices.filter(voice => norm(voice.lang).split('-')[0] === lang
    && (navigator.onLine || voice.localService !== false)); // some voices need the internet
  return same.find(voice => norm(voice.lang) === norm(TAGS[lang])) || same[0] || null;
}

let waiting = null;    // the short wait before a later tap speaks
let spokenOnce = false; // the first tap must speak at once, because iPhones need that

let playing = null;    // the recording that is playing, or about to

// Stops the sound, and also a sound that is still waiting to start.
export function stop() {
  if (playing) playing.pause();
  playing = null;
  clearTimeout(waiting);
  waiting = null;
  if (have) speechSynthesis.cancel();
}

// What the phone reads: "?" becomes a comma, so there is still a pause, and emoji are dropped.
// The words on screen are not changed.
const spoken = words => words.replace(/[?？؟]/g, ',').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim();

// words is one text in her language, or a list of [language, text] on the screen where she picks one.
// A third item names a language whose voice may read that line when the phone has none for its own.
const linesOf = (lang, words) => Array.isArray(words) ? words : [[lang, words]];

function say(lang, words) {
  stop(); // a quick second tap cancels the first, so only the last tap speaks
  const speak = () => {
    waiting = null;
    linesOf(lang, words).forEach(([each, text, standIn]) => {
      let voice = voiceFor(each);
      if (voice === null && standIn) voice = voiceFor(standIn);
      if (voice === null) return; // never read in the wrong language
      const line = new SpeechSynthesisUtterance(spoken(text));
      line.lang = voice ? voice.lang : TAGS[each];
      if (voice) line.voice = voice;
      speechSynthesis.speak(line);
    });
  };
  if (spokenOnce) waiting = setTimeout(speak, 200); // later taps: let cancel() finish first
  else speak();
  spokenOnce = true;
}

if (typeof document !== 'undefined') {
  // Any button or call link except a "Tap to hear" button stops the sound, before that button does its work.
  document.addEventListener('click', event => {
    const tapped = event.target.closest && event.target.closest('button, a');
    if (tapped && !tapped.dataset.hear) stop();
  }, true);
  // A new screen stops it too.
  const app = document.getElementById('app');
  if (app) new MutationObserver(() => {
    stop();
    madeUrls.forEach(url => URL.revokeObjectURL(url));
    madeUrls = [];
  }).observe(app, { childList: true });
}

// Gets the recordings ready before the tap, one at a time so 2G is not crowded.
// play() plays all of them in order. It starts as soon as the first is ready, because a long screen
// can take half a minute to load on 2G. If one can't be loaded, otherwise() reads the whole screen.
function recordings(paths, node, otherwise) {
  const audio = new Audio(); // one player: a tap that starts it lets it go on to the next recording
  const urls = [];
  let broken = false;
  let next = null; // the recording she is waiting for, or null
  const arrived = () => { if (next !== null) from(next); };
  const ready = (async () => {
    for (const path of paths) {
      if (node.dataset.seen && !node.isConnected) return;
      const response = await fetch(path).catch(() => null);
      if (!response || !response.ok) throw new Error('missing');
      urls.push(URL.createObjectURL(await response.blob()));
      arrived();
    }
  })().catch(() => { broken = true; arrived(); });

  const watch = setInterval(() => { // frees the recordings once she has left the screen
    if (node.isConnected) node.dataset.seen = '1';
    else if (node.dataset.seen) {
      clearInterval(watch);
      ready.then(() => urls.forEach(url => URL.revokeObjectURL(url)));
    }
  }, 200);

  function from(i) {
    next = null;
    node.style.opacity = '';
    if (playing !== audio || !node.isConnected || i === paths.length) return; // done, or she tapped something else
    if (broken) { playing = null; return otherwise(); }
    if (!urls[i]) { // still on its way
      next = i;
      node.style.opacity = '.55';
      return;
    }
    audio.src = urls[i];
    audio.onended = () => from(i + 1);
    audio.play().catch(() => {});
  }
  return () => {
    stop();
    playing = audio;
    if (!urls[0] && !broken) { // iPhones let a player start later only if a tap has started it once
      audio.onended = null;
      audio.src = SILENCE;
      audio.play().catch(() => {});
    }
    from(0); // at once, because iPhones need the sound to start inside the tap
  };
}

let madeUrls = []; // freed when the screen changes, so nothing she said stays in memory
const SILENCE = 'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';

// For words that can't be recorded ahead. make() returns the sound; it is asked for on the first
// tap only, so nothing is downloaded before she wants it. If it fails, otherwise() is called.
function made(make, node, otherwise) {
  const audio = new Audio();
  let asked = null;
  let url = null;
  const begin = () => {
    if (playing !== audio || !node.isConnected) return;
    audio.src = url;
    audio.play().catch(() => {});
  };
  return () => {
    stop();
    playing = audio;
    if (url) return begin();
    audio.src = SILENCE; // iPhones let a player start later only if a tap has started it once
    audio.play().catch(() => {});
    if (asked) return;
    node.style.opacity = '.55'; // it is on its way
    asked = make().then(sound => {
      if (!node.isConnected) return;
      url = URL.createObjectURL(sound);
      madeUrls.push(url);
      begin();
    }).catch(() => {
      const still = playing === audio && node.isConnected;
      if (still) playing = null;
      otherwise(still);
    }).finally(() => { node.style.opacity = ''; });
  };
}

// words: the text to read, or a list of [language, text]. ids: the recordings that say the same
// words, or null. make: gets the sound for the same words when there are no recordings. The button hides if there is no recording and the phone has no voice for her
// language, and shows again if voices load late.
export function hearButton(lang, words, ids, make) {
  const paths = screenClips(ids, lang);
  let broken = false; // our own sound could not be loaded
  const speak = () => { if (have) say(lang, words); };
  const node = button('🔊 ' + t('tap_to_hear', lang), 'plain', () => play());
  const failed = still => { broken = true; update(); play = speak; if (still !== false) speak(); };
  let play = paths ? recordings(paths, node, failed) : make ? made(make, node, failed) : speak;
  node.dataset.hear = '1';
  const update = () => { node.style.display = ((paths || make) && !broken) || (have && linesOf(lang, words).some(([each]) => voiceFor(each) !== null)) ? '' : 'none'; };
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
