// Records one short clip and sends it to /api/voice. The clip lives only in memory.
export const MAX_SECONDS = 20;
const TYPES = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'];

// Resolves to { stop, clip }. clip resolves to the recording once stopped.
// isOpen is asked four times a second: if she leaves the screen, the microphone goes off.
export async function record(isOpen) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 } });
  const release = () => stream.getTracks().forEach(track => track.stop());
  try {
    const mimeType = TYPES.find(type => MediaRecorder.isTypeSupported(type));
    // 16 kbps keeps 20 seconds near 40 KB, which 2G can carry.
    const recorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 16000 });
    const chunks = [];
    const started = Date.now();
    const stop = () => { if (recorder.state !== 'inactive') recorder.stop(); };
    const watch = setInterval(() => {
      if (!isOpen() || Date.now() - started > MAX_SECONDS * 1000) stop();
    }, 250);
    const clip = new Promise(resolve => {
      recorder.ondataavailable = event => chunks.push(event.data);
      recorder.onstop = () => {
        clearInterval(watch);
        release();
        resolve(new Blob(chunks, { type: recorder.mimeType || mimeType }));
      };
    });
    recorder.start();
    return { stop, clip };
  } catch (error) {
    release();
    throw error;
  }
}

// Returns the "voice" part of the case file, or throws.
export async function send(clip, lang) {
  const giveUp = new AbortController();
  const timer = setTimeout(() => giveUp.abort(), 90000);
  try {
    const response = await fetch('/api/voice?lang=' + lang, {
      method: 'POST', headers: { 'Content-Type': clip.type }, body: clip, signal: giveUp.signal
    });
    if (!response.ok) throw new Error('voice ' + response.status);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

// Asks for one detail she said, in our voice. Returns the sound, or throws. Sent in the body, never in the link.
export async function say(detail) {
  const giveUp = new AbortController();
  const timer = setTimeout(() => giveUp.abort(), 15000);
  try {
    const response = await fetch('/api/voice/say', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(detail), signal: giveUp.signal
    });
    if (!response.ok) throw new Error('say ' + response.status);
    return await response.blob();
  } finally {
    clearTimeout(timer);
  }
}
