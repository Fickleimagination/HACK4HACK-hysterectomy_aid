import { AUDIO } from '../content/listen.js';
import { button, text } from './ui.js';

export function audioPath(id, lang) {
  return '/content/audio/' + lang + '/' + id + '.mp3';
}

let playing = null;

// A list with one "Tap to hear" button, or an empty list if there is no recording yet.
// Give more ids to play them after the first; any without a recording is left out.
// Nothing plays until she taps, and the sound stops when she leaves the screen.
export function hearButton(id, lang, ...after) {
  const recorded = AUDIO[lang] || [];
  if (!recorded.includes(id)) return [];
  // One player for all the clips: iPhones only play sound started by a tap, but a player
  // that a tap has started may go on to the next clip by itself.
  const audio = new Audio();
  const urls = [];
  // Loaded whole and before the tap, because iPhones can't play part of a file saved for offline use.
  // If a clip can't load, it is skipped: the words are still on the screen.
  // One at a time, so on 2G the first clip is ready soonest.
  const loaded = [];
  [id, ...after.filter(name => recorded.includes(name))].forEach((name, i) => { loaded.push(load(name, i)); });

  async function load(name, i) {
    await loaded[i - 1];
    const response = await fetch(audioPath(name, lang)).catch(() => null);
    if (response && response.ok) urls[i] = URL.createObjectURL(await response.blob());
  }

  const node = button('🔊 ' + text('hear', lang), 'plain hear', () => {
    if (playing) playing.pause();
    playing = audio;
    if (urls[0]) play(0);
    else loaded[0].then(() => play(0));
  });

  function play(i) {
    if (!urls[i] || !node.isConnected || playing !== audio) return;
    audio.src = urls[i];
    audio.onended = () => { if (loaded[i + 1]) loaded[i + 1].then(() => play(i + 1)); };
    audio.play().catch(() => {});
  }

  const watch = setInterval(() => {
    if (node.isConnected) return;
    audio.pause();
    urls.forEach(url => URL.revokeObjectURL(url));
    clearInterval(watch);
  }, 100);
  return [node];
}
