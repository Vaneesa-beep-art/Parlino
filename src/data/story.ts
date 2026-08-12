export type StoryLessonType = 'story';

export interface StoryLesson {
  id: string;
  title: string;
  type: StoryLessonType;
  order: number;
  question: string;
  content: string[];
}

export interface StoryChapter {
  id: string;
  title: string;
  desc: string;
  imageColor: string;
  order: number;
  lesson: StoryLesson; 
}

export const storyChaptersData: StoryChapter[] = [
  {
    id: 'story_greetings',
    title: 'Begrüssung',
    desc: 'Ein freundlicher Morgen mit Parlino.',
    imageColor: '#FF6B6B',
    order: 1,
    lesson: {
      id: 'sg_l1',
      title: 'Ein freundlicher Morgen',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Ciao! Io sono Parlino.',
        'Oggi incontro una nuova amica.',
        'Lei dice: "Buongiorno!"',
        'Io rispondo: "Ciao!"',
        'Lei chiede: "Come stai?"',
        'Io dico: "Sto bene, grazie."',
        'Lei sorride e dice: "A presto!"'
      ]
    }
  },
  {
    id: 'story_numbers',
    title: 'Zahlen',
    desc: 'Zählen lernen auf dem Markt.',
    imageColor: '#4ECDC4',
    order: 2,
    lesson: {
      id: 'sn_l1',
      title: 'Der Markt in Rom',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino va al mercato.',
        'Vede una mela.',
        'Poi vede due pere.',
        'Ci sono tre banane.',
        'Compra quattro arance.',
        'Conta fino a dieci.',
        'Parlino è molto felice.'
      ]
    }
  },
  {
    id: 'story_colors',
    title: 'Farben',
    desc: 'Bunte Ballons im Park.',
    imageColor: '#FFD93D',
    order: 3,
    lesson: {
      id: 'sc_l1',
      title: 'Die bunten Ballons',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino è al parco.',
        'Vede un palloncino rosso.',
        'C’è anche un palloncino blu.',
        'Uno è verde.',
        'Uno è giallo.',
        'Il cane guarda i colori.',
        'Parlino dice: "Che bello!"'
      ]
    }
  },
  {
    id: 'story_food',
    title: 'Essen & Trinken',
    desc: 'Besuch im italienischen Restaurant.',
    imageColor: '#FF9F1C',
    order: 4,
    lesson: {
      id: 'sf_l1',
      title: 'Im kleinen Restaurant',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino entra in un ristorante.',
        'Ha fame e ha sete.',
        'Ordina pane e pasta.',
        'Poi chiede un bicchiere d’acqua.',
        'Il cameriere porta anche un caffè.',
        'Alla fine Parlino dice: "Il conto, per favore."',
        'Il pranzo è delizioso.'
      ]
    }
  },
  {
    id: 'story_family',
    title: 'Familie',
    desc: 'Ein schöner Tag mit der Familie.',
    imageColor: '#A29BFE',
    order: 5,
    lesson: {
      id: 'sfam_l1',
      title: 'Ein Besuch bei der Familie',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Oggi Parlino visita la sua famiglia.',
        'Vede la madre e il padre.',
        'Saluta il fratello e la sorella.',
        'La nonna prepara una torta.',
        'Il nonno racconta una story.',
        'Tutti sono felici insieme.'
      ]
    }
  },
  {
    id: 'story_school',
    title: 'Schule',
    desc: 'Lernen macht Spass.',
    imageColor: '#6C5CE7',
    order: 6,
    lesson: {
      id: 'ss_l1',
      title: 'Ein Tag in der Schule',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino va a scuola.',
        'Mette il libro sul banco.',
        'Prende la penna e il quaderno.',
        'L’insegnante entra in classe.',
        'Oggi la lezione è interessante.',
        'Imparare è divertente.'
      ]
    }
  },
  {
    id: 'story_animals',
    title: 'Tiere',
    desc: 'Hunde, Katzen und Fische.',
    imageColor: '#00B894',
    order: 7,
    lesson: {
      id: 'sa_l1',
      title: 'Im kleinen Tierpark',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino visita un piccolo parco.',
        'Vede un cane molto allegro.',
        'Poi vede un gatto sotto un albero.',
        'Nel laghetto nuota un pesce.',
        'Parlino ama gli animali.'
      ]
    }
  },
  {
    id: 'story_body',
    title: 'Körper',
    desc: 'Tanzen und Bewegen.',
    imageColor: '#E17055',
    order: 8,
    lesson: {
      id: 'sb_l1',
      title: 'Parlino beim Tanzen',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino ascolta la musica.',
        'Muove la testa e le mani.',
        'Poi salta con i piedi.',
        'Apre gli occhi e sorride.',
        'Ballare lo rende felice.'
      ]
    }
  },
  {
    id: 'story_home',
    title: 'Zuhause',
    desc: 'Mein Haus, meine Küche.',
    imageColor: '#0984E3',
    order: 9,
    lesson: {
      id: 'sh_l1',
      title: 'Zu Hause bei Parlino',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino torna a casa.',
        'Apre la porta.',
        'Entra nella cucina.',
        'Poi va nella sua camera.',
        'A casa si sente molto bene.'
      ]
    }
  },
  {
    id: 'story_city',
    title: 'Stadt',
    desc: 'Orte in der Stadt entdecken.',
    imageColor: '#636E72',
    order: 10,
    lesson: {
      id: 'sct_l1',
      title: 'Ein Spaziergang durch die Stadt',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino cammina in città.',
        'Passa davanti alla scuola.',
        'Poi vede il supermercato.',
        'La città è piena di cose interessanti.'
      ]
    }
  },
  {
    id: 'story_time',
    title: 'Zeit',
    desc: 'Tage der Woche.',
    imageColor: 'rgb(57, 134, 76)',
    order: 11,
    lesson: {
      id: 'st_l1',
      title: 'Heute und morgen',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Oggi è lunedì.',
        'Parlino va a scuola.',
        'Martedì visita la nonna.',
        'Domani andrà al parco.',
        'La settimana è piena di impegni.'
      ]
    }
  },
  {
    id: 'story_weather',
    title: 'Wetter',
    desc: 'Sonne und Eis essen.',
    imageColor: '#74B9FF',
    order: 12,
    lesson: {
      id: 'swe_l1',
      title: 'Ein sonniger Tag',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Oggi c’è il sole.',
        'Parlino va al parco.',
        'Fa caldo.',
        'Mangia un gelato.',
        'Parlino è contento del bel tempo.'
      ]
    }
  },
  {
    id: 'story_travel',
    title: 'Reise',
    desc: 'Mit dem Zug nach Florenz.',
    imageColor: '#55EFC4',
    order: 13,
    lesson: {
      id: 'str_l1',
      title: 'Mit dem Zug nach Florenz',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino prende il treno.',
        'Ha un biglietto in mano.',
        'La valigia è accanto a lui.',
        'Vuole andare a Firenze.',
        'Il viaggio è tranquillo.'
      ]
    }
  },
  {
    id: 'story_shopping',
    title: 'Einkaufen',
    desc: 'Eine neue Tasche kaufen.',
    imageColor: '#FAB1A0',
    order: 14,
    lesson: {
      id: 'ssh_l1',
      title: 'Im kleinen Laden',
      type: 'story',
      order: 1,
      question: 'Lies die Geschichte.',
      content: [
        'Parlino entra in un negozio.',
        'Vede una bella borsa.',
        'Guarda il prezzo.',
        'Conta i soldi.',
        'Esce dal negozio molto felice.'
      ]
    }
  }
];