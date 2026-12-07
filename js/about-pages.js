/* Čanković biography / homepage teaser — additive to existing translations.js.
   Preserves Lazar's original full biography under story.body1/body2. */
(() => {
  'use strict';
  const dictionaries = window.CWF_TRANSLATIONS;
  if (!dictionaries?.en?.about || !dictionaries?.sr?.about) return;

  const storyCopy = {
    en: {
      label: 'THE PERSON BEHIND THE FILMS',
      heading: 'THE STORY BEHIND THE CAMERA.',
      introLabel: 'ABOUT LAZAR',
      bioHeading: 'MORE THAN A BEAUTIFUL FRAME.',
      detailLabel: 'THE APPROACH',
      detailHeading: 'REAL PEOPLE. REAL MOMENTS.',
      detailCopy: 'Every wedding has its own rhythm. I work quietly, stay close to the moments that matter, and shape the voices and emotions of the day into a cinematic documentary.',
      discover: 'DISCOVER MY STORY',
      back: 'BACK TO THE FILMS',
      capture: 'BEHIND THE SCENES',
      cta: 'EXPLORE THE FILMS',
      closer: 'Films made to be felt — and returned to.',
      brief1: 'I make wedding films that feel like the people in them — honest, cinematic and deeply personal.',
      brief2: "For around four years, I've brought real moments, voices and emotions together into stories worth returning to."
    },
    sr: {
      label: 'ČOVEK IZA FILMOVA',
      heading: 'PRIČA IZA KAMERE.',
      introLabel: 'O LAZARU',
      bioHeading: 'VIŠE OD LEPOG KADRA.',
      detailLabel: 'PRISTUP',
      detailHeading: 'STVARNI LJUDI. STVARNI TRENUCI.',
      detailCopy: 'Svako venčanje ima svoj ritam. Radim diskretno, pratim trenutke koji su važni i povezujem glasove i emocije tog dana u filmsku dokumentarnu priču.',
      discover: 'SAZNAJ MOJU PRIČU',
      back: 'NAZAD NA FILMOVE',
      capture: 'IZA SCENE',
      cta: 'POGLEDAJ FILMOVE',
      closer: 'Filmovi koji se osećaju — i kojima se vraćamo.',
      brief1: 'Pravim filmove venčanja koji liče na ljude čiju priču pričaju — iskrene, filmske i lične.',
      brief2: 'Već oko četiri godine spajam stvarne trenutke, glasove i emocije u priče kojima ćete se rado vraćati.'
    }
  };

  for (const lang of ['en', 'sr']) {
    const dict = dictionaries[lang];
    dict.nav.home = lang === 'sr' ? 'POČETNA' : 'HOME';
    const original = { ...dict.about };
    dict.story = {
      ...storyCopy[lang],
      opening: original.lede,
      body1: original.body1,
      body2: original.body2
    };
    // These override only the short teaser on the homepage.
    dict.about.lede = storyCopy[lang].brief1;
    dict.about.body1 = storyCopy[lang].brief2;
  }
})();
