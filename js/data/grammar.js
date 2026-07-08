// French Quest - Grammar Lessons Data
// 7 lessons spanning A1 to B2, aligned to NCLC levels

const GRAMMAR_LESSONS = [
  {
    id: 'g001', nclc: 1, level: 'A1',
    title: 'The Basics: Gender & Articles',
    subtitle: 'Every French noun is masculine or feminine',
    icon: '⚧', order: 1,
    sections: [
      { heading: 'What is grammatical gender?',
        content: 'In French, every noun has a gender: masculine (masculin) or feminine (féminin). Unlike English, there is no neutral — even objects have gender. You must memorize the gender when you learn each new word.',
        examples: [
          { fr: 'le livre', en: 'the book (m)', note: 'le = masculine definite article' },
          { fr: 'la table', en: 'the table (f)', note: 'la = feminine definite article' },
          { fr: "l'arbre", en: 'the tree (m)', note: "l' = before vowel sound (any gender)" },
          { fr: "l'école", en: 'the school (f)', note: "l' = before vowel sound" },
          { fr: 'les livres', en: 'the books (pl)', note: 'les = plural (any gender)' },
        ]
      },
      { heading: 'Indefinite articles',
        content: 'Use un (m) or une (f) for a/an. Use des for some (plural).',
        examples: [
          { fr: 'un homme', en: 'a man' },
          { fr: 'une femme', en: 'a woman' },
          { fr: 'des enfants', en: 'some children' },
        ]
      },
      { heading: 'Gender clues from word endings',
        content: 'These endings are often reliable guides to gender:',
        table: { headers: ['Ending','Usually','Example'],
          rows: [['-tion','Feminine','la nation, la décision'],['-té','Feminine','la liberté, la santé'],['-eur','Masculine','le bonheur, le chanteur'],['-ment','Masculine','le gouvernement, le moment'],['-age','Masculine','le voyage, le fromage'],['-isme','Masculine','le tourisme'],['-ée','Feminine (often)','la journée, la pensée']] }
      }
    ],
    keyPoints: [
      'Always learn a noun WITH its article: not "chien" but "le chien"',
      'Definite articles: le (m), la (f), l\' (vowel), les (pl)',
      'Indefinite articles: un (m), une (f), des (pl)',
      'Feminine words often end in -e, -tion, -té, -sse',
    ],
    quiz: ['ex501','ex502','ex503','ex001','ex002'],
  },
  {
    id: 'g002', nclc: 1, level: 'A1',
    title: 'Present Tense: Regular Verbs',
    subtitle: '-ER, -IR, and -RE verb conjugation',
    icon: '🔄', order: 2,
    sections: [
      { heading: '-ER verbs (most common)',
        content: 'Remove -ER and add these endings:',
        table: { headers: ['Pronoun','Ending','parler (to speak)'],
          rows: [['je','-e','je parle'],['tu','-es','tu parles'],['il/elle/on','-e','il parle'],['nous','-ons','nous parlons'],['vous','-ez','vous parlez'],['ils/elles','-ent','ils parlent']] }
      },
      { heading: '-IR verbs',
        content: 'Remove -IR and add these endings (note -iss- in plural):',
        table: { headers: ['Pronoun','Ending','finir (to finish)'],
          rows: [['je','-is','je finis'],['tu','-is','tu finis'],['il/elle','-it','il finit'],['nous','-issons','nous finissons'],['vous','-issez','vous finissez'],['ils/elles','-issent','ils finissent']] }
      },
      { heading: 'être (to be) — Irregular essential',
        content: 'Memorize être — the most important irregular verb:',
        table: { headers: ['Pronoun','être'],
          rows: [['je','suis'],['tu','es'],['il/elle/on','est'],['nous','sommes'],['vous','êtes'],['ils/elles','sont']] }
      },
      { heading: 'avoir (to have) — Irregular',
        content: 'Avoir is used to form compound past tenses:',
        table: { headers: ['Pronoun','avoir'],
          rows: [['je',"j'ai"],['tu','as'],['il/elle/on','a'],['nous','avons'],['vous','avez'],['ils/elles','ont']] }
      }
    ],
    keyPoints: ['Most French verbs are -ER verbs; learn this pattern first','\u00eatre and avoir are irregular but must be memorized immediately','In spoken French, je/tu/il/ils forms of -ER verbs all sound the same','-ent ending (ils parlent) is SILENT'],
    quiz: ['ex401','ex402','ex201','ex202'],
  },
  {
    id: 'g003', nclc: 4, level: 'A2',
    title: 'Passé Composé: Completed Past Actions',
    subtitle: 'The most used past tense in spoken French',
    icon: '⏮', order: 3,
    sections: [
      { heading: 'Formation',
        content: 'Passé composé = avoir/être (present) + past participle. Most verbs use avoir. Movement verbs use être.',
        examples: [
          { fr: "J'ai mangé une pomme.", en: 'I ate an apple.', note: 'avoir + mangé' },
          { fr: 'Il est allé au Québec.', en: 'He went to Quebec.', note: 'être + allé' },
          { fr: 'Elle est arrivée hier.', en: 'She arrived yesterday.', note: 'être + arrivée (f agreement)' },
        ]
      },
      { heading: 'Past participle formation',
        table: { headers: ['Infinitive type','Remove','Add','Example'],
          rows: [['-ER verb','-ER','-é','parler → parlé'],['-IR verb','-IR','-i','finir → fini'],['-RE verb','-RE','-u','vendre → vendu']] }
      },
      { heading: 'être verbs (DR & MRS VANDERTRAMP)',
        content: 'These verbs take être. Past participle agrees with subject:',
        table: { headers: ['Verb','Past participle'],
          rows: [['aller','allé(e)(s)'],['venir','venu(e)(s)'],['arriver','arrivé(e)(s)'],['partir','parti(e)(s)'],['entrer','entré(e)(s)'],['sortir','sorti(e)(s)'],['naître','né(e)(s)'],['mourir','mort(e)(s)'],['rester','resté(e)(s)'],['tomber','tombé(e)(s)']] }
      }
    ],
    keyPoints: ['PC = helper verb (avoir/être) + past participle','~15 movement verbs use être; all reflexive verbs use être','With être: past participle agrees with subject','Use PC for single completed past events'],
    quiz: ['ex101','ex203','ex403'],
  },
  {
    id: 'g004', nclc: 5, level: 'A2',
    title: 'Imparfait vs Passé Composé',
    subtitle: 'The two past tenses and when to use each',
    icon: '⏳', order: 4,
    sections: [
      { heading: 'The key distinction',
        content: 'PC = specific completed event (what happened). Imparfait = ongoing state, habitual action, or background description.',
        examples: [
          { fr: "Hier, j'ai mangé une pizza.", en: 'Yesterday I ate a pizza. (single, completed)', note: 'PC' },
          { fr: "Quand j'étais jeune, je mangeais des pizzas tous les jours.", en: 'When I was young, I ate pizza every day.', note: 'IMP = habit' },
          { fr: 'Il lisait quand le téléphone a sonné.', en: 'He was reading when the phone rang.', note: 'IMP = background, PC = interruption' },
        ]
      },
      { heading: 'Imparfait formation',
        content: 'Take nous form of present, remove -ons, add endings:',
        table: { headers: ['Pronoun','Ending','parler (nous parlons → parl-)'],
          rows: [['je','-ais','je parlais'],['tu','-ais','tu parlais'],['il/elle','-ait','il parlait'],['nous','-ions','nous parlions'],['vous','-iez','vous parliez'],['ils/elles','-aient','ils parlaient']] }
      },
      { heading: 'Time cue words',
        table: { headers: ['Passé composé','Imparfait'],
          rows: [['hier','autrefois'],['une fois',"d'habitude"],['soudain','toujours (in past)'],['l\'année dernière','chaque jour'],['enfin','souvent (in past)']] }
      }
    ],
    keyPoints: ['PC = what happened','IMP = how things were (state, description, habit)','They often appear together: IMP for background, PC for the event'],
    quiz: ['ex101','ex102'],
  },
  {
    id: 'g005', nclc: 6, level: 'B1',
    title: 'Future Tense',
    subtitle: 'Futur simple and futur proche',
    icon: '🔮', order: 5,
    sections: [
      { heading: 'Futur proche (Near future)',
        content: 'For immediate or planned future: aller (present) + infinitive',
        examples: [
          { fr: 'Je vais partir demain.', en: "I'm going to leave tomorrow." },
          { fr: 'Elle va apprendre le français.', en: "She's going to learn French." },
        ]
      },
      { heading: 'Futur simple',
        content: 'Infinitive + future endings:',
        table: { headers: ['Pronoun','Ending','parler','finir'],
          rows: [['je','-ai','parlerai','finirai'],['tu','-as','parleras','finiras'],['il/elle','-a','parlera','finira'],['nous','-ons','parlerons','finirons'],['vous','-ez','parlerez','finirez'],['ils/elles','-ont','parleront','finiront']] }
      },
      { heading: 'Irregular future stems',
        table: { headers: ['Infinitive','Future stem','Je form'],
          rows: [['être','ser-','je serai'],['avoir','aur-',"j'aurai"],['aller','ir-',"j'irai"],['faire','fer-','je ferai'],['venir','viendr-','je viendrai'],['pouvoir','pourr-','je pourrai'],['vouloir','voudr-','je voudrai'],['savoir','saur-','je saurai']] }
      }
    ],
    keyPoints: ['Futur proche is more common in spoken French','Futur simple for formal writing and firm predictions','After "quand" referring to future, French uses futur simple'],
    quiz: ['ex103','ex204','ex404'],
  },
  {
    id: 'g006', nclc: 7, level: 'B1',
    title: 'Conditional Tense',
    subtitle: 'Hypotheticals, polite requests, si clauses',
    icon: '🤔', order: 6,
    sections: [
      { heading: 'Formation',
        content: 'Conditional = future stems + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient)',
        examples: [
          { fr: 'Je voudrais un café.', en: 'I would like a coffee.', note: 'Polite request' },
          { fr: "Pourriez-vous m'aider?", en: 'Could you help me?', note: 'Formal polite — important for Quebec!' },
          { fr: "Si j'avais le temps, je voyagerais.", en: 'If I had time, I would travel.', note: 'Si clause (hypothetical)' },
        ]
      },
      { heading: 'Si clauses',
        table: { headers: ['Type','Si clause','Main clause','Example'],
          rows: [['Real/possible','Present','Future','Si tu étudies, tu réussiras.'],['Hypothetical','Imparfait','Conditional',"Si j'avais de l'argent, j'achèterais..."],['Contrary to past','Plus-que-parfait','Conditionnel passé',"Si j'avais su, j'aurais..."]] }
      }
    ],
    keyPoints: ['Conditional = future stem + imparfait endings','Used for polite requests — essential for Quebec professional life','Si + imparfait → conditional in main clause','Never use conditional after "si" in condition clause'],
    quiz: ['ex104','ex206','ex301','ex405'],
  },
  {
    id: 'g007', nclc: 8, level: 'B2',
    title: 'Subjonctif (Subjunctive)',
    subtitle: 'Doubt, wish, necessity, and emotion',
    icon: '💭', order: 7,
    sections: [
      { heading: 'What is the subjunctive?',
        content: 'The subjunctive is a mood used after certain triggers expressing subjectivity: wish, doubt, emotion, necessity.',
        examples: [
          { fr: 'Il faut que tu parles français.', en: 'You must speak French.', note: 'necessity trigger' },
          { fr: "Je veux qu'elle vienne.", en: 'I want her to come.', note: 'want/wish trigger' },
          { fr: 'Bien que ce soit difficile, je continue.', en: 'Although this is difficult, I continue.', note: 'concession trigger' },
        ]
      },
      { heading: 'Common subjunctive triggers',
        table: { headers: ['Category','Triggers'],
          rows: [['Necessity','il faut que, il est nécessaire que, il est important que'],['Wish','je veux que, je voudrais que, je souhaite que'],['Doubt','je doute que, je ne crois pas que'],['Emotion','je suis content(e) que, j\'ai peur que'],['Concession','bien que, quoique'],['Purpose','pour que, afin que']] }
      },
      { heading: 'Present subjunctive formation',
        content: 'ils/elles present → remove -ent → add: -e, -es, -e, -ions, -iez, -ent',
        examples: [
          { fr: 'parler → ils parlent → que je parle', en: 'that I speak' },
          { fr: 'faire → ils font → que je fasse', en: 'that I do (irregular)' },
          { fr: 'être → que je sois', en: 'that I be (irregular)' },
          { fr: 'avoir → que j\'aie', en: 'that I have (irregular)' },
        ]
      }
    ],
    keyPoints: ['Subjunctive triggered by specific verbs/conjunctions in a "que" clause','Two subjects required: Je veux que TU viennes','\u00eatre and avoir have completely irregular subjunctive forms','For Quebec PSTQ oral level 7+, subjunctive shows B2 mastery'],
    quiz: ['ex105','ex303','ex304','ex406'],
  },
];

const GRAMMAR_TIPS = {
  gender: [
    'When learning a new noun, always learn it with le or la — never alone.',
    'Words ending in -tion, -sion, -té, -ure, -ée are almost always feminine.',
    'Words ending in -ment, -age, -eau, -isme are almost always masculine.',
    "Exception traps: 'le problème' (m) and 'la main' (f).",
  ],
  pronunciation: [
    'The letter H is always silent in French: l\'homme, l\'heure.',
    'Final consonants are usually silent, EXCEPT: C, R, F, L (CaReFuL).',
    "The letter combination 'oi' sounds like 'wa': moi, toi, voilà.",
    "Nasal vowels: 'an/en', 'in/ain', 'on', 'un' — vowel + n = nasal sound.",
    "The French 'u' sound: round lips and say 'ee'.",
  ],
  quebecois: [
    "'Bonjour, bonsoir!' is a common Quebec greeting used any time of day.",
    "In Quebec, 'tu' is used much more informally than in France.",
    "The Quebec accent features distinct nasal vowels and unique vocabulary.",
    "'Asteure' (\u00e0 cette heure) means 'now' in informal Quebec French.",
    "Quebec uses 'magasiner' (to shop) vs France's 'faire du shopping'.",
  ],
};

if (typeof module !== 'undefined') module.exports = { GRAMMAR_LESSONS, GRAMMAR_TIPS };
