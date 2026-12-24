// Checks the "Send these questions" message and links: node --test content/test_send.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, WORDS } from '../public/advice/sentences.js';

globalThis.window = globalThis; // send.js loads screen files that look for a browser
const { messageText, SEND, smsLink, whatsappLink } = await import('../public/advice/send.js');

const ids = ['q_other_treatment', 'q_what_test', 'q_second_opinion'];

for (const lang of ['en', 'hi', 'mr']) {
  test(lang + ': the links carry only the questions, whole, and no phone number', () => {
    const words = messageText(ids, lang);
    assert.equal(words, WORDS.doctor_title[lang] + ':\n' + ids.map((id, i) => `${i + 1}. ${QUESTIONS[id][lang]}`).join('\n'));
    for (const link of [smsLink(words, false), smsLink(words, true), whatsappLink(words)]) {
      const url = new URL(link);
      assert.equal(url.searchParams.get(link.startsWith('sms') ? 'body' : 'text'), words);
      assert.match(link, /^(sms:\?&?body=|whatsapp:\/\/send\?text=)[^&#\s]+$/);
    }
    for (const line of Object.values(SEND)) assert.ok(line[lang]);
  });
}
