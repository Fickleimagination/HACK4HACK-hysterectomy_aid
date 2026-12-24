// Checks her next steps and the score guard: node --test content/test_plan.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { goodScore, makePlan } from '../public/advice/plan.js';
import { FACTS, STEPS, WORDS } from '../public/advice/sentences.js';

const advice = (rule, more) => ({ stop: null, get_checked: [], rule_ids: [rule], ...more });
const score = checks => {
  const list = Object.entries(checks).map(([id, clear]) => ({ id, clear }));
  return { checks: list, clear: list.filter(check => check.clear).length, total: list.length };
};
const full = { reason: true, fit: true, treatments_tried: true, age: true };
const ids = plan => plan.steps.map(step => step.id);

test('sample case: get checked first, then second opinion', () => {
  const sample = JSON.parse(readFileSync('samples/case.json', 'utf8')).advice;
  const plan = makePlan(sample, score({ ...full, fit: false, treatments_tried: false }));
  assert.equal(plan.outcome, 'p_check');
  assert.deepEqual(ids(plan), ['p_check', 'p_second', 'p_write', 'p_tell', 'p_questions']);
});

test('danger has no steps, whatever the score says', () => {
  assert.equal(makePlan({ stop: 'go_now', get_checked: [] }, score(full)), null);
});

test('a full score only leads to questions, never to surgery', () => {
  assert.deepEqual(ids(makePlan(advice('ICMR_REASON_LISTED'), score(full))), ['p_questions']);
});

test('a full score never removes "get checked" or the second opinion', () => {
  const more = { get_checked: ['white_discharge'], rule_ids: ['SECOND_OPINION_UNDER_40', 'ICMR_REASON_NOT_TO'] };
  assert.deepEqual(ids(makePlan(advice('', more), score(full))), ['p_check', 'p_second', 'p_questions']);
});

test('no score still gives safe steps', () => {
  assert.deepEqual(ids(makePlan(advice('ICMR_REASON_NOT_TO'), null)), ['p_second', 'p_questions']);
});

test('unclear points become things to ask or tell', () => {
  const plan = makePlan(advice('ICMR_NOT_SURE'), score({ reason: false, fit: false, treatments_tried: false, age: true }));
  assert.deepEqual(plan.steps.slice(0, 2), [{ id: 'p_write', facts: ['reason'] }, { id: 'p_tell', facts: ['treatments_tried'] }]);
});

test('an odd score is never shown', () => {
  const good = score(full);
  assert.ok(goodScore(good, FACTS));
  for (const bad of [null, undefined, {}, { ...good, clear: 9 }, { ...good, total: 9 }, { ...good, checks: [] },
    score({ made_up: true }), { clear: 1, total: 1, checks: [{ id: 'age', clear: 'yes' }] }]) assert.ok(!goodScore(bad, FACTS));
});

test('every step, point and score line has words in all three languages', () => {
  const words = [...Object.values(STEPS), ...Object.values(FACTS), WORDS.score, WORDS.score_note, WORDS.no_score];
  for (const one of words) assert.ok(one.en && one.hi && one.mr);
  for (const lang of ['en', 'hi', 'mr']) assert.ok(WORDS.score[lang].includes('{n}') && WORDS.score[lang].includes('{total}'));
});
