import { AUDIO } from '../content/listen.js';
import { button, text } from './ui.js';

export function audioPath(id, lang) {
  return '/content/audio/' + lang + '/' + id + '.mp3';
}

let playing = null;

// A list with one "Tap to hear" button, or an empty list if there is no recording yet.
// Nothing plays until she taps, and the sound stops when she leaves the screen.
export function hearButton(id, lang) {
  if (!(AUDIO[lang] || []).includes(id)) return [];
  const audio = new Audio();
  // Loaded whole and before the tap: iPhones only play sound started directly by a tap,
  // and can't play part of a file saved for offline use.
  const loaded = fetch(audioPath(id, lang))
    .then(response => { if (!response.ok) throw new Error('no recording'); return response.blob(); })
    .then(clip => { audio.src = URL.createObjectURL(clip); });
  loaded.catch(() => {}); // No signal and not saved yet: the words are still on the screen.

  const node = button('🔊 ' + text('hear', lang), 'plain hear', () => {
    if (playing) playing.pause();
    playing = audio;
    if (audio.src) play();
    else loaded.then(() => { if (node.isConnected) play(); }).catch(() => {});
  });

  function play() {
    audio.currentTime = 0;
    audio.play().catch(() => {});
    const watch = setInterval(() => {
      if (node.isConnected && !audio.paused) return;
      audio.pause();
      clearInterval(watch);
    }, 100);
  }
  return [node];
}
