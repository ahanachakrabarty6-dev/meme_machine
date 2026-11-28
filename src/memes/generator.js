// Topic-aware joke patterns. `{t}` is replaced with the topic.
// This is the v1 caption source; an AI provider can replace it via src/lib/api.js
// as long as it returns the same meme shape: { id, templateId, captions, mood }.
import { TEMPLATES, getTemplate } from './templates/index.js';

export const PATTERNS = {
  classic: [
    { top: "Me: I'll just look into {t} for 5 minutes", bottom: '4 hours later' },
    { top: 'Nobody:', bottom: 'Me at 3am: researching {t}' },
    { top: '{t}?', bottom: 'In this economy?' },
    { top: "I don't always think about {t}", bottom: "But when I do, it's all the time" },
    { top: 'Explains {t} once', bottom: "Now I'm the expert at every party" },
    { top: 'They said {t} was a phase', bottom: "It's been 6 years" },
  ],
  nopeyep: [
    { nope: 'Learning {t} the proper way', yep: 'Watching one 40-second video about {t}' },
    { nope: 'Having a balanced opinion on {t}', yep: 'Making {t} my entire personality' },
    { nope: 'Ignoring {t}', yep: 'Bringing up {t} at every dinner' },
    { nope: 'Paying full price for {t}', yep: 'Waiting 3 years for the {t} sale' },
    { nope: 'Sleeping 8 hours', yep: 'Doomscrolling {t} until sunrise' },
  ],
  brain: [
    { l1: 'Liking {t}', l2: 'Knowing about {t}', l3: 'Explaining {t} to strangers', l4: 'Becoming {t}' },
    { l1: 'Reading about {t}', l2: 'Watching videos about {t}', l3: 'Arguing online about {t}', l4: 'Dreaming in {t}' },
    { l1: '{t}', l2: '{t} but louder', l3: '{t} at 3am', l4: '{t} as a lifestyle' },
    { l1: 'Googling {t}', l2: 'Bookmarking {t}', l3: 'Starting a {t} newsletter', l4: 'Founding the church of {t}' },
  ],
  buttons: [
    { left: 'Touch grass', right: 'Learn more about {t}', person: 'Me, every weekend' },
    { left: 'Sleep', right: 'One more {t} video', person: 'Me at 2am' },
    { left: 'Be normal about {t}', right: 'Be extremely not normal about {t}', person: 'Me in the group chat' },
    { left: 'Save money', right: 'Spend it all on {t}', person: 'My wallet, sweating' },
  ],
  expect: [
    { expectation: 'Me after trying {t}: total genius', reality: 'Me after trying {t}: confused, damp' },
    { expectation: '{t} in the ads', reality: '{t} in my life' },
    { expectation: 'How I think I look doing {t}', reality: 'How I actually look' },
    { expectation: '{t} day 1: so motivated', reality: '{t} day 2: who am I' },
  ],
  chart: [
    { title: 'My interest in {t}', caption: 'Someone said it was overrated' },
    { title: 'Confidence about {t}', caption: 'Then I read one article' },
    { title: '{t} hype', caption: 'The day after the launch' },
    { title: 'My {t} skills', caption: 'When someone is watching' },
  ],
};

export const SAMPLE_MEME = {
  id: 'sample',
  templateId: 'classic',
  captions: { top: 'Type a topic up there', bottom: 'The machine is hungry' },
  mood: 'smug',
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function cleanTopic(topic) {
  return String(topic || '').replace(/\s+/g, ' ').trim().slice(0, 40);
}

export function fill(pattern, topic) {
  const out = {};
  for (const [k, v] of Object.entries(pattern)) out[k] = v.replaceAll('{t}', topic);
  return out;
}

let counter = 0;
const uid = () => `m${Date.now().toString(36)}${(counter++).toString(36)}`;

/** Build one meme for a template and topic. */
export function memeFor(templateId, topic) {
  const tpl = getTemplate(templateId);
  return {
    id: uid(),
    templateId: tpl.id,
    captions: fill(pick(PATTERNS[tpl.id]), topic),
    mood: tpl.defaultMood,
  };
}

/** Local generator: 3 memes, each on a different template. */
export function generateLocal(topic, count = 3) {
  const t = cleanTopic(topic) || 'memes';
  return shuffle(TEMPLATES).slice(0, count).map((tpl) => memeFor(tpl.id, t));
}

/** Re-fill captions when the user switches a meme to another template. */
export function switchTemplate(meme, templateId, topic) {
  const tpl = getTemplate(templateId);
  return { ...meme, templateId: tpl.id, captions: fill(pick(PATTERNS[tpl.id]), cleanTopic(topic) || 'memes'), mood: tpl.hasFace ? meme.mood : tpl.defaultMood };
}
