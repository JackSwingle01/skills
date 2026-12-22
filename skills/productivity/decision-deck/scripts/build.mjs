#!/usr/bin/env node
// Usage: node build.mjs <deck.json> <out.html>
// Checks the deck's content, then fills template.html with it.
import { readFileSync, writeFileSync } from 'node:fs';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node build.mjs <deck.json> <out.html>');
  process.exit(2);
}
const deck = JSON.parse(readFileSync(input, 'utf8'));
const problems = [];
const need = (ok, message) => ok || problems.push(message);
const words = (s) => String(s ?? '').split(/\s+/).filter(Boolean).length;
const PICTURES = ['order', 'bars', 'steps', 'compare', 'html'];

need(deck.id && deck.title, 'the deck needs an id and a title');
need(Array.isArray(deck.questions) && deck.questions.length, 'the deck needs at least one question');
const ids = [...(deck.questions ?? []), ...(deck.routine ?? [])].map((x) => x.id);
need(ids.every(Boolean) && new Set(ids).size === ids.length, 'every question and routine item needs an id of its own');
(deck.questions ?? []).forEach((q, i) => {
  const at = `question ${i + 1}`;
  const options = q.options ?? [];
  need(String(q.title ?? '').trim().endsWith('?'), `${at}: the title is a question, ending in "?"`);
  need(words(q.title) <= 25, `${at}: the title is ${words(q.title)} words, over 25`);
  need(q.now, `${at}: "now" says how things are today`);
  need(words(q.now) <= 70, `${at}: "now" is ${words(q.now)} words, over 70; move the rest to background`);
  need(options.length >= 2 && options.length <= 4, `${at}: ${options.length} options; give 2 to 4`);
  need(options.filter((o) => o.recommended).length === 1, `${at}: recommend exactly one option`);
  need(q.background?.length, `${at}: background says who raised it, when, and links or quotes the source`);
  options.forEach((o) => {
    need(o.title && o.why, `${at}: each option needs a title and a why`);
    need(PICTURES.some((k) => o.picture?.[k]), `${at}, "${o.title}": needs a picture (${PICTURES.join(', ')})`);
  });
});
(deck.routine ?? []).forEach((r) => need(r.title && r.why, `routine "${r.id}": needs a title and a why`));
(deck.dropped ?? []).forEach((d, i) => need(d.title && d.why, `dropped item ${i + 1}: needs a title and a why`));
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const escape = (s) => s.replace(/[&<>]/g, (c) => `&#${c.charCodeAt()};`);
const json = JSON.stringify(deck).replace(/</g, '\\u003c');
const page = readFileSync(new URL('./template.html', import.meta.url), 'utf8')
  .replace('__TITLE__', () => escape(deck.title))
  .replace('__DECK__', () => json);
writeFileSync(output, page);
console.log(`${output}: ${deck.questions.length} questions, ${deck.routine?.length ?? 0} routine, ${deck.dropped?.length ?? 0} dropped`);
