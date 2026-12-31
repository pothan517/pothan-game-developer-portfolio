/* =====================================================================
   INVENTORY — i18n · projects (projects.html)
   Keys: projects.*  ·  The project cards come from assets/data/content.js.
   ===================================================================== */
(function (I) {
  if (!I) return;
  I.en = I.en || {};

  Object.assign(I.en, {
    'projects.meta.title': 'Projects — Badisa Pothan Kumar',
    'projects.meta.desc': 'Unity game development projects by Badisa Pothan Kumar.',

    'projects.hero.label': 'Projects',
    'projects.hero.live': 'Systems online',
    'projects.hero.line1': 'Unity game development',
    'projects.hero.line2': '&amp; <em>gameplay.</em>',
    'projects.hero.lead': 'This section documents my completed Unity project, the gameplay systems I implemented and the tools used to build it. My primary focus is PC game development, with mobile support as a secondary capability.',
    'projects.hero.statProjects': 'Projects',
    'projects.hero.statStack': 'Technologies',
    'projects.hero.statUptime': 'Uptime',

    'projects.flow.label': 'Approach',
    'projects.flow.title': 'The <em>gameplay loop</em> in focus.',
    'projects.flow.s1.t': 'Input',
    'projects.flow.s1.d': 'Player input drives lane switching and jumping.',
    'projects.flow.s2.t': 'Processing',
    'projects.flow.s2.d': 'C# scripts manage movement, spawning, scoring and game flow.',
    'projects.flow.s3.t': 'Output',
    'projects.flow.s3.d': 'The player navigates an endless track, avoids obstacles and collects coins.',
    'projects.flow.s4.t': 'Interface',
    'projects.flow.s4.d': 'Menus, HUD, pause and game-over screens complete the gameplay loop.',

    'projects.list.label': 'What I build',
    'projects.list.title': 'A game <em>I’ve completed.</em>',
    'projects.list.note': 'A public game link will be added after release.',

    'projects.term.1': 'game initialized',
    'projects.term.2': 'road segment spawned',
    'projects.term.3': 'player input received',
    'projects.term.4': 'score updated',
    'projects.term.5': 'HUD refreshed',
    'projects.term.6': 'gameplay test completed'
  });
})(window.I18N);
