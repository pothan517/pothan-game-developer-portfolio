/* =====================================================================
   INVENTORY — i18n · HOME (slot 01)
   Keys: home.*  ·  The same copy is also the static content of index.html.
   Lists (status marquee, counters) live in assets/data/content.js.
   Any key can be overridden from admin.html → All texts.
   ===================================================================== */
(function (I) {
  if (!I) return;
  I.en = I.en || {};

  Object.assign(I.en, {
    'home.meta.title': 'Player Name — Developer Portfolio',

    'home.hero.label': 'Opening inventory',
    'home.hero.role': 'I build games <em>and software.</em>',
    'home.hero.sub': 'A short introduction goes here: who you are, what you build and what you are working on right now. Keep it to two sentences.',
    'home.hero.chip1': 'Game Dev',
    'home.hero.chip2': 'Software',
    'home.hero.chip3': 'Your City',
    'home.hero.scroll': 'Scroll — scan the inventory',
    'home.hero.hud1': 'Scan active',
    'home.hero.hud2': 'Rack A-01 · Bay 001',
    'home.hero.gridLabel': 'Inventory',
    'home.hero.slotsAria': 'Inventory slots: P, L, A, Y, E, R, N, A, M, E',
    'home.hero.inv': 'This is my <em>inventory.</em>',

    'home.slot.s1': 'LV 01',
    'home.slot.s2': 'Skill A',
    'home.slot.s3': 'Rare',
    'home.slot.s4': 'Skill B',
    'home.slot.s5': 'Skill C',
    'home.slot.s6': 'Epic',
    'home.slot.s7': 'Skill D',
    'home.slot.s8': 'Skill E',
    'home.slot.s9': 'Git',
    'home.slot.s10': 'Legendary',

    'home.manifesto.label': 'Manifesto',
    'home.manifesto.text': 'In a game, the inventory is the player’s <em>story.</em> In a system, it’s the <em>heartbeat</em> of the data. I write code for both — because both ask <em>the same question:</em> <strong>What do you have, and what will you do with it?</strong>',
    'home.manifesto.sign': '— Player Name',
    'home.manifesto.code': 'Barcode · Inventory',

    'home.slots.label': 'Slots',
    'home.slots.title': 'Four slots. <em>One developer.</em>',
    'home.slots.intro': 'Every slot is a page. Pick a card, open the door.',
    'home.slots.hud': 'Dealing cards',
    'home.card.open': 'Open',
    'home.card.back': 'Scroll — flip the card',
    'home.card.about.flavor': '“A one-line description of you as a developer.”',
    'home.card.about.k': 'Role',
    'home.card.about.v': 'Developer',
    'home.card.games.flavor': '“The games, prototypes and jams you have worked on.”',
    'home.card.games.k': 'Type',
    'home.card.games.v': 'Game Dev',
    'home.card.projects.flavor': '“The software projects you are proud of.”',
    'home.card.projects.k': 'Type',
    'home.card.projects.v': 'Software',
    'home.card.contact.flavor': '“Get in touch about a project, a job or a collaboration.”',
    'home.card.contact.k': 'Status',
    'home.card.contact.v': 'Open',

    'home.status.label': 'Status bar',
    'home.status.nowK': 'Now',
    'home.status.nowV': 'what you are working on',
    'home.status.learnK': 'Education',
    'home.status.learnV': 'Your School — Your Program',
    'home.status.stateK': 'Status',
    'home.status.stateV': 'open to new projects',

    'home.stats.label': 'Counters',
    'home.stats.title': 'Inventory <em>summary.</em>'
  });
})(window.I18N);
