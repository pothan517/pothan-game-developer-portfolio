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
    'home.meta.title': 'Badisa Pothan Kumar — Unity Game Developer',

    'home.hero.label': 'Opening inventory',
    'home.hero.role': 'I build games <em>with Unity.</em>',
    'home.hero.sub': 'I’m a B.Tech CSE student building 3D games with Unity 6 and C#. PC game development is my primary focus; mobile controls are a secondary capability. I’ve completed and gameplay-tested an Advanced 3D Endless Runner.',
    'home.hero.chip1': 'Unity 6',
    'home.hero.chip2': 'Game Development',
    'home.hero.chip3': 'JNTUA · CSE',
    'home.hero.scroll': 'Scroll — scan the inventory',
    'home.hero.hud1': 'Scan active',
    'home.hero.hud2': 'Rack A-01 · Bay 001',
    'home.hero.gridLabel': 'Inventory',
    'home.hero.slotsAria': 'Unity Game Developer inventory: game development tools and completed project skills',
    'home.hero.inv': 'This is my <em>inventory.</em>',

    'home.slot.s1': 'Unity 6',
    'home.slot.s2': 'C#',
    'home.slot.s3': 'Gameplay',
    'home.slot.s4': '3D',
    'home.slot.s5': 'Physics',
    'home.slot.s6': 'UI',
    'home.slot.s7': 'Audio',
    'home.slot.s8': 'Testing',
    'home.slot.s9': 'Git',
    'home.slot.s10': 'Learning',

    'home.manifesto.label': 'Manifesto',
    'home.manifesto.text': 'I build games one system at a time. From player movement to spawning, menus and game flow, every feature is a chance to understand <em>how games work</em> and make the experience better.',
    'home.manifesto.sign': '— Badisa Pothan Kumar',
    'home.manifesto.code': 'Barcode · Inventory',

    'home.slots.label': 'Slots',
    'home.slots.title': 'Four slots. <em>One developer.</em>',
    'home.slots.intro': 'Every slot is a page. Pick a card, open the door.',
    'home.slots.hud': 'Dealing cards',
    'home.card.open': 'Open',
    'home.card.back': 'Scroll — flip the card',
    'home.card.about.flavor': '“A CSE student building skills through hands-on Unity projects.”',
    'home.card.about.k': 'Focus',
    'home.card.about.v': 'Unity Game Developer',
    'home.card.games.flavor': '“A completed 3D endless runner built with Unity 6 and C#.”',
    'home.card.games.k': 'Type',
    'home.card.games.v': 'Unity 6 · C#',
    'home.card.projects.flavor': '“A focused record of implemented gameplay systems and development work.”',
    'home.card.projects.k': 'Type',
    'home.card.projects.v': 'Game Development',
    'home.card.contact.flavor': '“Get in touch about a project, a job or a collaboration.”',
    'home.card.contact.k': 'Status',
    'home.card.contact.v': 'Open',

    'home.status.label': 'Status bar',
    'home.status.nowK': 'Now',
    'home.status.nowV': 'Preparing the first game for release and building a portfolio',
    'home.status.learnK': 'Education',
    'home.status.learnV': 'JNTUA — B.Tech CSE, III B.Tech',
    'home.status.stateK': 'Status',
    'home.status.stateV': 'Building portfolio · Learning continuously',

    'home.stats.label': 'Counters',
    'home.stats.title': 'Inventory <em>summary.</em>'
  });
})(window.I18N);
