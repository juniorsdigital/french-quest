// French Quest - Common Phrases & Quebec-Specific Expressions

const PHRASES = {
  greetings: {
    label: 'Greetings & Farewells', icon: '👋', nclc: 1,
    items: [
      { fr: 'Bonjour!', en: 'Hello! / Good morning!', audio: true, tags: ['essential','formal','informal'] },
      { fr: 'Bonsoir!', en: 'Good evening!', audio: true, tags: ['essential'] },
      { fr: 'Bonjour, bonsoir!', en: 'Hello! (Quebec greeting, any time)', audio: true, tags: ['quebec','essential'] },
      { fr: 'Salut!', en: 'Hi! / Bye! (informal)', audio: true, tags: ['informal'] },
      { fr: 'Au revoir!', en: 'Goodbye!', audio: true, tags: ['essential'] },
      { fr: 'Bonne journée!', en: 'Have a good day!', audio: true, tags: ['essential'] },
      { fr: 'Comment allez-vous?', en: 'How are you? (formal)', audio: true, tags: ['formal'] },
      { fr: 'Ça va?', en: 'How are you? (informal)', audio: true, tags: ['informal','essential'] },
      { fr: 'Je vais bien, merci.', en: "I'm fine, thank you.", audio: true, tags: ['essential'] },
      { fr: 'Pas trop pire!', en: 'Not too bad! (Quebec informal)', audio: true, tags: ['quebec','informal'] },
    ]
  },
  immigration: {
    label: 'Immigration & Administrative', icon: '📋', nclc: 6,
    items: [
      { fr: 'Je voudrais immigrer au Québec.', en: 'I would like to immigrate to Quebec.', audio: true, tags: ['essential','immigration'] },
      { fr: 'Je souhaite obtenir ma résidence permanente.', en: 'I wish to obtain permanent residency.', audio: true, tags: ['immigration'] },
      { fr: "Pourriez-vous m'expliquer la procédure?", en: 'Could you explain the procedure?', audio: true, tags: ['formal','polite'] },
      { fr: "J'ai besoin de remplir ce formulaire.", en: 'I need to fill out this form.', audio: true, tags: ['administrative'] },
      { fr: "Quels documents sont nécessaires?", en: 'What documents are needed?', audio: true, tags: ['administrative'] },
      { fr: "Je parle français au niveau B2.", en: 'I speak French at B2 level.', audio: true, tags: ['essential'] },
      { fr: "J'ai passé le TEF Canada / TCF Canada.", en: 'I took the TEF Canada / TCF Canada.', audio: true, tags: ['immigration'] },
      { fr: "Mon score au NCLC est de niveau 7.", en: 'My NCLC score is level 7.', audio: true, tags: ['immigration'] },
      { fr: "Je cherche un emploi dans mon domaine.", en: 'I am looking for a job in my field.', audio: true, tags: ['work'] },
    ]
  },
  daily: {
    label: 'Daily Life', icon: '🌅', nclc: 3,
    items: [
      { fr: 'Où se trouve la pharmacie?', en: 'Where is the pharmacy?', audio: true, tags: ['directions','essential'] },
      { fr: 'Combien ça coûte?', en: 'How much does it cost?', audio: true, tags: ['shopping','essential'] },
      { fr: "Je voudrais un café, s'il vous plaît.", en: 'I would like a coffee, please.', audio: true, tags: ['restaurant','polite'] },
      { fr: "Je ne comprends pas. Pouvez-vous répéter?", en: "I don't understand. Can you repeat?", audio: true, tags: ['essential','learning'] },
      { fr: "Je parle un peu français.", en: 'I speak a little French.', audio: true, tags: ['essential','learning'] },
      { fr: "Pourriez-vous parler plus lentement?", en: 'Could you speak more slowly?', audio: true, tags: ['polite','learning'] },
      { fr: "Qu'est-ce que ça veut dire?", en: 'What does that mean?', audio: true, tags: ['learning','essential'] },
    ]
  },
  politeness: {
    label: 'Politeness & Formality', icon: '🎩', nclc: 4,
    items: [
      { fr: 'Merci beaucoup.', en: 'Thank you very much.', audio: true, tags: ['essential'] },
      { fr: 'Bienvenue!', en: "You're welcome! (Quebec) / Welcome!", audio: true, tags: ['quebec','essential'] },
      { fr: "S'il vous plaît.", en: 'Please. (formal)', audio: true, tags: ['essential','formal'] },
      { fr: 'Je suis désolé(e).', en: 'I am sorry.', audio: true, tags: ['essential'] },
      { fr: "Pourriez-vous m'aider?", en: 'Could you help me? (very polite)', audio: true, tags: ['polite','formal'] },
      { fr: 'Enchanté(e).', en: 'Pleased to meet you.', audio: true, tags: ['formal'] },
    ]
  },
  quebec_specific: {
    label: 'Québécois Expressions', icon: '🍁', nclc: 5,
    items: [
      { fr: 'Bienvenue!', en: "You're welcome! (Quebec) / Welcome!", audio: true, tags: ['quebec','essential'] },
      { fr: "C'est le boutte!", en: "It's awesome! (Quebec slang)", audio: true, tags: ['quebec','informal'] },
      { fr: 'T\'sais?', en: "You know? (Quebec informal)", audio: true, tags: ['quebec','informal'] },
      { fr: "C'est correct.", en: "That's fine. (Quebec)", audio: true, tags: ['quebec'] },
      { fr: "J'ai le goût de...", en: 'I feel like... (Quebec)', audio: true, tags: ['quebec'] },
      { fr: 'Je vais magasiner.', en: "I'm going shopping. (Quebec)", audio: true, tags: ['quebec'] },
      { fr: 'Pantoute!', en: 'Not at all! (Quebec for "pas du tout")', audio: true, tags: ['quebec','informal'] },
      { fr: 'Asteure', en: 'Now (Quebec for "à cette heure")', audio: true, tags: ['quebec','informal'] },
      { fr: 'Pis toi?', en: 'And you? (Quebec for "et toi?")', audio: true, tags: ['quebec','informal'] },
    ]
  },
  work: {
    label: 'Work & Professional', icon: '💼', nclc: 6,
    items: [
      { fr: 'Je vous envoie mon curriculum vitæ.', en: 'I am sending you my CV.', audio: true, tags: ['work','formal'] },
      { fr: "J'ai rendez-vous avec...", en: 'I have an appointment with...', audio: true, tags: ['work'] },
      { fr: 'Je suis à votre disposition.', en: 'I am at your disposal.', audio: true, tags: ['work','formal'] },
      { fr: "Je maîtrise le logiciel...", en: 'I have mastery of the software...', audio: true, tags: ['work'] },
    ]
  }
};

const ALL_PHRASES = Object.entries(PHRASES).flatMap(([cat, data]) =>
  data.items.map(p => ({ ...p, category: cat, categoryLabel: data.label, nclc: data.nclc }))
);

if (typeof module !== 'undefined') module.exports = { PHRASES, ALL_PHRASES };
