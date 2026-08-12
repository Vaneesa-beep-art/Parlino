export type LessonType = 'info' | 'match' | 'answer' | 'write';

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  order: number;
  question: string;
  content?: string;
  options?: string[];
  correctAnswer?: string;
  pairs?: { left: string; right: string }[];
}

export interface Chapter {
  id: string;
  title: string;
  desc: string;
  icon?: string;
  order: number;
  lessons: Lesson[];
}

export const chaptersData: Chapter[] = [
  {
    id: 'greetings',
    title: 'Begrüssung & Höflichkeit',
    desc: 'Lerne wichtige erste Wörter auf Italienisch.',
    icon: 'hand-left-outline',
    order: 1,
    lessons: [
      { id: 'g_i1', title: 'Lernen', type: 'info', order: 1, question: 'Buongiorno', correctAnswer: 'Guten Tag' },
      { id: 'g_i2', title: 'Lernen', type: 'info', order: 2, question: 'Buonasera', correctAnswer: 'Guten Abend' },
      { id: 'g_i3', title: 'Lernen', type: 'info', order: 3, question: 'Ciao', correctAnswer: 'Hallo / Tschüss' },
      { id: 'g_i4', title: 'Lernen', type: 'info', order: 4, question: 'Come stai?', correctAnswer: 'Wie geht es dir?' },
      { id: 'g_i5', title: 'Lernen', type: 'info', order: 5, question: 'Sto bene', correctAnswer: 'Mir geht es gut' },
      { id: 'g_i6', title: 'Lernen', type: 'info', order: 6, question: 'Grazie', correctAnswer: 'Danke' },
      { id: 'g_i7', title: 'Lernen', type: 'info', order: 7, question: 'Prego', correctAnswer: 'Bitte / Gern geschehen' },
      { id: 'g_i8', title: 'Lernen', type: 'info', order: 8, question: 'Scusa', correctAnswer: 'Entschuldigung' },
      { id: 'g_i9', title: 'Lernen', type: 'info', order: 9, question: 'A presto', correctAnswer: 'Bis bald' },
      {
        id: 'g_m1',
        title: 'Zuordnen',
        type: 'match',
        order: 10,
        question: 'Verbinde die Höflichkeitsformen.',
        pairs: [
          { left: 'Ciao', right: 'Hallo' },
          { left: 'Grazie', right: 'Danke' },
          { left: 'Prego', right: 'Bitte' },
          { left: 'Scusa', right: 'Entschuldigung' },
          { left: 'A presto', right: 'Bis bald' }
        ]
      },
      {
        id: 'g_m2',
        title: 'Mehr Begrüssungen',
        type: 'match',
        order: 11,
        question: 'Ordne richtig zu.',
        pairs: [
          { left: 'Buongiorno', right: 'Guten Tag' },
          { left: 'Buonasera', right: 'Guten Abend' },
          { left: 'Arrivederci', right: 'Auf Wiedersehen' },
          { left: 'Buonanotte', right: 'Gute Nacht' },
          { left: 'Come va?', right: 'Wie geht’s?' }
        ]
      },
      { id: 'g_a1', title: 'Wählen', type: 'answer', order: 12, question: 'Was sagt man am Abend?', options: ['Buongiorno', 'Buonasera', 'Ciao'], correctAnswer: 'Buonasera' },
      { id: 'g_a2', title: 'Wählen', type: 'answer', order: 13, question: 'Was bedeutet "Grazie"?', options: ['Bitte', 'Danke', 'Hallo'], correctAnswer: 'Danke' },
      { id: 'g_a3', title: 'Wählen', type: 'answer', order: 14, question: 'Wie sagt man "Gute Nacht"?', options: ['Buonanotte', 'Buonasera', 'Buongiorno'], correctAnswer: 'Buonanotte' },
      { id: 'g_w1', title: 'Schreiben', type: 'write', order: 15, question: "Schreibe 'Danke' auf Italienisch.", correctAnswer: 'Grazie' },
      { id: 'g_w2', title: 'Schreiben', type: 'write', order: 16, question: "Schreibe 'Auf Wiedersehen' auf Italienisch.", correctAnswer: 'Arrivederci' }
    ]
  },
  {
    id: 'numbers',
    title: 'Zahlen 1–20',
    desc: 'Zählen wie ein Profi.',
    icon: 'calculator-outline',
    order: 2,
    lessons: [
      { id: 'n_i1', title: 'Zahlen 1-5', type: 'info', order: 1, question: 'Uno, Due, Tre, Quattro, Cinque', correctAnswer: '1, 2, 3, 4, 5' },
      { id: 'n_i2', title: 'Zahlen 6-10', type: 'info', order: 2, question: 'Sei, Sette, Otto, Nove, Dieci', correctAnswer: '6, 7, 8, 9, 10' },
      { id: 'n_i3', title: 'Zahlen 11-15', type: 'info', order: 3, question: 'Undici, Dodici, Tredici, Quattordici, Quindici', correctAnswer: '11, 12, 13, 14, 15' },
      { id: 'n_i4', title: 'Zahlen 16-20', type: 'info', order: 4, question: 'Sedici, Diciassette, Diciotto, Diciannove, Venti', correctAnswer: '16, 17, 18, 19, 20' },
      {
        id: 'n_m1',
        title: 'Zahlen Match',
        type: 'match',
        order: 5,
        question: 'Ordne die Zahlen zu.',
        pairs: [
          { left: 'Quattro', right: 'Vier' },
          { left: 'Sei', right: 'Sechs' },
          { left: 'Otto', right: 'Acht' },
          { left: 'Nove', right: 'Neun' },
          { left: 'Dieci', right: 'Zehn' }
        ]
      },
      {
        id: 'n_m2',
        title: 'Zahlen 11-20',
        type: 'match',
        order: 6,
        question: 'Welche Zahl passt?',
        pairs: [
          { left: 'Undici', right: '11' },
          { left: 'Dodici', right: '12' },
          { left: 'Quindici', right: '15' },
          { left: 'Diciotto', right: '18' },
          { left: 'Venti', right: '20' }
        ]
      },
      { id: 'n_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was ist 'Sette'?", options: ['6', '7', '8'], correctAnswer: '7' },
      { id: 'n_a2', title: 'Wählen', type: 'answer', order: 8, question: "Was ist 'Dodici'?", options: ['11', '12', '13'], correctAnswer: '12' },
      { id: 'n_w1', title: 'Schreiben', type: 'write', order: 9, question: "Schreibe 'Drei' auf Italienisch.", correctAnswer: 'Tre' },
      { id: 'n_w2', title: 'Schreiben', type: 'write', order: 10, question: "Schreibe 'Zwanzig' auf Italienisch.", correctAnswer: 'Venti' }
    ]
  },
  {
    id: 'colors',
    title: 'Farben',
    desc: 'Lerne die wichtigsten Farben.',
    icon: 'color-palette-outline',
    order: 3,
    lessons: [
      { id: 'c_i1', title: 'Farben', type: 'info', order: 1, question: 'Rosso', correctAnswer: 'Rot' },
      { id: 'c_i2', title: 'Farben', type: 'info', order: 2, question: 'Blu', correctAnswer: 'Blau' },
      { id: 'c_i3', title: 'Farben', type: 'info', order: 3, question: 'Verde', correctAnswer: 'Grün' },
      { id: 'c_i4', title: 'Farben', type: 'info', order: 4, question: 'Giallo', correctAnswer: 'Gelb' },
      { id: 'c_i5', title: 'Farben', type: 'info', order: 5, question: 'Nero', correctAnswer: 'Schwarz' },
      { id: 'c_i6', title: 'Farben', type: 'info', order: 6, question: 'Bianco', correctAnswer: 'Weiss' },
      {
        id: 'c_m1',
        title: 'Farben Match',
        type: 'match',
        order: 7,
        question: 'Ordne die Farben zu.',
        pairs: [
          { left: 'Rosso', right: 'Rot' },
          { left: 'Blu', right: 'Blau' },
          { left: 'Verde', right: 'Grün' },
          { left: 'Giallo', right: 'Gelb' },
          { left: 'Bianco', right: 'Weiss' }
        ]
      },
      { id: 'c_a1', title: 'Wählen', type: 'answer', order: 8, question: "Was bedeutet 'Nero'?", options: ['Schwarz', 'Braun', 'Weiss'], correctAnswer: 'Schwarz' },
      { id: 'c_w1', title: 'Schreiben', type: 'write', order: 9, question: "Schreibe 'Grün' auf Italienisch.", correctAnswer: 'Verde' }
    ]
  },
  {
    id: 'food',
    title: 'Essen & Trinken',
    desc: 'Im Restaurant bestellen.',
    icon: 'restaurant-outline',
    order: 4,
    lessons: [
      { id: 'f_i1', title: 'Vokabeln', type: 'info', order: 1, question: 'Il pane', correctAnswer: 'Das Brot' },
      { id: 'f_i2', title: 'Vokabeln', type: 'info', order: 2, question: "L'acqua", correctAnswer: 'Das Wasser' },
      { id: 'f_i3', title: 'Vokabeln', type: 'info', order: 3, question: 'La pasta', correctAnswer: 'Die Nudeln' },
      { id: 'f_i4', title: 'Vokabeln', type: 'info', order: 4, question: 'Il conto', correctAnswer: 'Die Rechnung' },
      { id: 'f_i5', title: 'Vokabeln', type: 'info', order: 5, question: 'Il vino', correctAnswer: 'Der Wein' },
      { id: 'f_i6', title: 'Vokabeln', type: 'info', order: 6, question: 'Il caffè', correctAnswer: 'Der Kaffee' },
      { id: 'f_i7', title: 'Vokabeln', type: 'info', order: 7, question: 'Il formaggio', correctAnswer: 'Der Käse' },
      {
        id: 'f_m1',
        title: 'Kulinarisches Match',
        type: 'match',
        order: 8,
        question: 'Was gehört zusammen?',
        pairs: [
          { left: 'Pizza', right: 'Pizza' },
          { left: 'Formaggio', right: 'Käse' },
          { left: 'Vino', right: 'Wein' },
          { left: 'Zucchero', right: 'Zucker' },
          { left: 'Caffè', right: 'Kaffee' }
        ]
      },
      {
        id: 'f_m2',
        title: 'Restaurant Match',
        type: 'match',
        order: 9,
        question: 'Verbinde die Wörter.',
        pairs: [
          { left: 'Pane', right: 'Brot' },
          { left: 'Acqua', right: 'Wasser' },
          { left: 'Pasta', right: 'Nudeln' },
          { left: 'Conto', right: 'Rechnung' },
          { left: 'Sale', right: 'Salz' }
        ]
      },
      { id: 'f_a1', title: 'Wählen', type: 'answer', order: 10, question: 'Was bestellt man zum Trinken?', options: ['Pane', 'Acqua', 'Pasta'], correctAnswer: 'Acqua' },
      { id: 'f_a2', title: 'Wählen', type: 'answer', order: 11, question: "Was bedeutet 'Il conto'?", options: ['Der Tisch', 'Die Rechnung', 'Das Messer'], correctAnswer: 'Die Rechnung' },
      { id: 'f_w1', title: 'Schreiben', type: 'write', order: 12, question: "Schreibe 'Brot' auf Italienisch.", correctAnswer: 'Pane' },
      { id: 'f_w2', title: 'Schreiben', type: 'write', order: 13, question: "Schreibe 'Kaffee' auf Italienisch.", correctAnswer: 'Caffè' }
    ]
  },
  {
    id: 'family',
    title: 'Familie',
    desc: 'Über Verwandte sprechen.',
    icon: 'people-outline',
    order: 5,
    lessons: [
      { id: 'fam_i1', title: 'Lernen', type: 'info', order: 1, question: 'La madre', correctAnswer: 'Die Mutter' },
      { id: 'fam_i2', title: 'Lernen', type: 'info', order: 2, question: 'Il padre', correctAnswer: 'Der Vater' },
      { id: 'fam_i3', title: 'Lernen', type: 'info', order: 3, question: 'Il fratello', correctAnswer: 'Der Bruder' },
      { id: 'fam_i4', title: 'Lernen', type: 'info', order: 4, question: 'La sorella', correctAnswer: 'Die Schwester' },
      { id: 'fam_i5', title: 'Lernen', type: 'info', order: 5, question: 'Il figlio', correctAnswer: 'Der Sohn' },
      { id: 'fam_i6', title: 'Lernen', type: 'info', order: 6, question: 'La figlia', correctAnswer: 'Die Tochter' },
      {
        id: 'fam_m1',
        title: 'Familien Match',
        type: 'match',
        order: 7,
        question: 'Wer ist wer?',
        pairs: [
          { left: 'Figlio', right: 'Sohn' },
          { left: 'Nonna', right: 'Oma' },
          { left: 'Nonno', right: 'Opa' },
          { left: 'Zia', right: 'Tante' },
          { left: 'Zio', right: 'Onkel' }
        ]
      },
      {
        id: 'fam_m2',
        title: 'Nahe Familie',
        type: 'match',
        order: 8,
        question: 'Ordne die Familienmitglieder zu.',
        pairs: [
          { left: 'Madre', right: 'Mutter' },
          { left: 'Padre', right: 'Vater' },
          { left: 'Fratello', right: 'Bruder' },
          { left: 'Sorella', right: 'Schwester' },
          { left: 'Figlia', right: 'Tochter' }
        ]
      },
      { id: 'fam_a1', title: 'Wählen', type: 'answer', order: 9, question: "Was bedeutet 'Nonna'?", options: ['Tante', 'Oma', 'Cousine'], correctAnswer: 'Oma' },
      { id: 'fam_w1', title: 'Schreiben', type: 'write', order: 10, question: "Wie heisst 'Bruder'?", correctAnswer: 'Fratello' },
      { id: 'fam_w2', title: 'Schreiben', type: 'write', order: 11, question: "Wie heisst 'Vater'?", correctAnswer: 'Padre' }
    ]
  },
  {
    id: 'school',
    title: 'Schule & Lernen',
    desc: 'Wichtige Wörter für Schule und Unterricht.',
    icon: 'school-outline',
    order: 6,
    lessons: [
      { id: 's_i1', title: 'Lernen', type: 'info', order: 1, question: 'La scuola', correctAnswer: 'Die Schule' },
      { id: 's_i2', title: 'Lernen', type: 'info', order: 2, question: 'Il libro', correctAnswer: 'Das Buch' },
      { id: 's_i3', title: 'Lernen', type: 'info', order: 3, question: 'La penna', correctAnswer: 'Der Stift' },
      { id: 's_i4', title: 'Lernen', type: 'info', order: 4, question: 'Il quaderno', correctAnswer: 'Das Heft' },
      { id: 's_i5', title: 'Lernen', type: 'info', order: 5, question: 'L’insegnante', correctAnswer: 'Die Lehrperson' },
      {
        id: 's_m1',
        title: 'Schulmaterial',
        type: 'match',
        order: 6,
        question: 'Was gehört zusammen?',
        pairs: [
          { left: 'Libro', right: 'Buch' },
          { left: 'Penna', right: 'Stift' },
          { left: 'Quaderno', right: 'Heft' },
          { left: 'Scuola', right: 'Schule' },
          { left: 'Classe', right: 'Klasse' }
        ]
      },
      { id: 's_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was bedeutet 'Il libro'?", options: ['Buch', 'Tisch', 'Fenster'], correctAnswer: 'Buch' },
      { id: 's_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Schule' auf Italienisch.", correctAnswer: 'Scuola' }
    ]
  },
  {
    id: 'animals',
    title: 'Tiere',
    desc: 'Lerne Tiere auf Italienisch.',
    icon: 'paw-outline',
    order: 7,
    lessons: [
      { id: 'an_i1', title: 'Tiere', type: 'info', order: 1, question: 'Il cane', correctAnswer: 'Der Hund' },
      { id: 'an_i2', title: 'Tiere', type: 'info', order: 2, question: 'Il gatto', correctAnswer: 'Die Katze' },
      { id: 'an_i3', title: 'Tiere', type: 'info', order: 3, question: 'L’uccello', correctAnswer: 'Der Vogel' },
      { id: 'an_i4', title: 'Tiere', type: 'info', order: 4, question: 'Il pesce', correctAnswer: 'Der Fisch' },
      { id: 'an_i5', title: 'Tiere', type: 'info', order: 5, question: 'Il cavallo', correctAnswer: 'Das Pferd' },
      {
        id: 'an_m1',
        title: 'Tier-Match',
        type: 'match',
        order: 6,
        question: 'Ordne die Tiere zu.',
        pairs: [
          { left: 'Cane', right: 'Hund' },
          { left: 'Gatto', right: 'Katze' },
          { left: 'Pesce', right: 'Fisch' },
          { left: 'Cavallo', right: 'Pferd' },
          { left: 'Uccello', right: 'Vogel' }
        ]
      },
      { id: 'an_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was ist 'Il gatto'?", options: ['Hund', 'Katze', 'Pferd'], correctAnswer: 'Katze' },
      { id: 'an_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Hund' auf Italienisch.", correctAnswer: 'Cane' }
    ]
  },
  {
    id: 'body',
    title: 'Körper',
    desc: 'Die wichtigsten Körperteile.',
    icon: 'body-outline',
    order: 8,
    lessons: [
      { id: 'b_i1', title: 'Körperteile', type: 'info', order: 1, question: 'La testa', correctAnswer: 'Der Kopf' },
      { id: 'b_i2', title: 'Körperteile', type: 'info', order: 2, question: 'La mano', correctAnswer: 'Die Hand' },
      { id: 'b_i3', title: 'Körperteile', type: 'info', order: 3, question: 'Il piede', correctAnswer: 'Der Fuss' },
      { id: 'b_i4', title: 'Körperteile', type: 'info', order: 4, question: 'Gli occhi', correctAnswer: 'Die Augen' },
      { id: 'b_i5', title: 'Körperteile', type: 'info', order: 5, question: 'La bocca', correctAnswer: 'Der Mund' },
      {
        id: 'b_m1',
        title: 'Körper Match',
        type: 'match',
        order: 6,
        question: 'Was ist was?',
        pairs: [
          { left: 'Testa', right: 'Kopf' },
          { left: 'Mano', right: 'Hand' },
          { left: 'Piede', right: 'Fuss' },
          { left: 'Occhi', right: 'Augen' },
          { left: 'Bocca', right: 'Mund' }
        ]
      },
      { id: 'b_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was bedeutet 'La mano'?", options: ['Hand', 'Nase', 'Ohr'], correctAnswer: 'Hand' },
      { id: 'b_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Kopf' auf Italienisch.", correctAnswer: 'Testa' }
    ]
  },
  {
    id: 'home',
    title: 'Zuhause',
    desc: 'Wörter rund um Haus und Wohnung.',
    icon: 'home-outline',
    order: 9,
    lessons: [
      { id: 'h_i1', title: 'Zuhause', type: 'info', order: 1, question: 'La casa', correctAnswer: 'Das Haus' },
      { id: 'h_i2', title: 'Zuhause', type: 'info', order: 2, question: 'La cucina', correctAnswer: 'Die Küche' },
      { id: 'h_i3', title: 'Zuhause', type: 'info', order: 3, question: 'La camera', correctAnswer: 'Das Zimmer' },
      { id: 'h_i4', title: 'Zuhause', type: 'info', order: 4, question: 'Il letto', correctAnswer: 'Das Bett' },
      { id: 'h_i5', title: 'Zuhause', type: 'info', order: 5, question: 'La porta', correctAnswer: 'Die Tür' },
      {
        id: 'h_m1',
        title: 'Haus Match',
        type: 'match',
        order: 6,
        question: 'Ordne die Wörter zu.',
        pairs: [
          { left: 'Casa', right: 'Haus' },
          { left: 'Cucina', right: 'Küche' },
          { left: 'Camera', right: 'Zimmer' },
          { left: 'Letto', right: 'Bett' },
          { left: 'Porta', right: 'Tür' }
        ]
      },
      { id: 'h_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was bedeutet 'La cucina'?", options: ['Wohnzimmer', 'Küche', 'Garage'], correctAnswer: 'Küche' },
      { id: 'h_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Haus' auf Italienisch.", correctAnswer: 'Casa' }
    ]
  },
  {
    id: 'city',
    title: 'Stadt & Orte',
    desc: 'Unterwegs in der Stadt.',
    icon: 'business-outline',
    order: 10,
    lessons: [
      { id: 'ct_i1', title: 'Orte', type: 'info', order: 1, question: 'La stazione', correctAnswer: 'Der Bahnhof' },
      { id: 'ct_i2', title: 'Orte', type: 'info', order: 2, question: 'La scuola', correctAnswer: 'Die Schule' },
      { id: 'ct_i3', title: 'Orte', type: 'info', order: 3, question: 'Il supermercato', correctAnswer: 'Der Supermarkt' },
      { id: 'ct_i4', title: 'Orte', type: 'info', order: 4, question: 'L’ospedale', correctAnswer: 'Das Krankenhaus' },
      { id: 'ct_i5', title: 'Orte', type: 'info', order: 5, question: 'La farmacia', correctAnswer: 'Die Apotheke' },
      {
        id: 'ct_m1',
        title: 'Stadt Match',
        type: 'match',
        order: 6,
        question: 'Wo ist was?',
        pairs: [
          { left: 'Stazione', right: 'Bahnhof' },
          { left: 'Supermercato', right: 'Supermarkt' },
          { left: 'Farmacia', right: 'Apotheke' },
          { left: 'Ospedale', right: 'Krankenhaus' },
          { left: 'Scuola', right: 'Schule' }
        ]
      },
      { id: 'ct_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was ist 'La farmacia'?", options: ['Apotheke', 'Post', 'Bank'], correctAnswer: 'Apotheke' },
      { id: 'ct_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Bahnhof' auf Italienisch.", correctAnswer: 'Stazione' }
    ]
  },
  {
    id: 'time',
    title: 'Tage & Zeit',
    desc: 'Wochentage und Zeitangaben.',
    icon: 'time-outline',
    order: 11,
    lessons: [
      { id: 't_i1', title: 'Wochentage', type: 'info', order: 1, question: 'Lunedì', correctAnswer: 'Montag' },
      { id: 't_i2', title: 'Wochentage', type: 'info', order: 2, question: 'Martedì', correctAnswer: 'Dienstag' },
      { id: 't_i3', title: 'Wochentage', type: 'info', order: 3, question: 'Mercoledì', correctAnswer: 'Mittwoch' },
      { id: 't_i4', title: 'Zeit', type: 'info', order: 4, question: 'Oggi', correctAnswer: 'Heute' },
      { id: 't_i5', title: 'Zeit', type: 'info', order: 5, question: 'Domani', correctAnswer: 'Morgen' },
      { id: 't_i6', title: 'Zeit', type: 'info', order: 6, question: 'Ieri', correctAnswer: 'Gestern' },
      {
        id: 't_m1',
        title: 'Zeit Match',
        type: 'match',
        order: 7,
        question: 'Ordne richtig zu.',
        pairs: [
          { left: 'Lunedì', right: 'Montag' },
          { left: 'Martedì', right: 'Dienstag' },
          { left: 'Oggi', right: 'Heute' },
          { left: 'Domani', right: 'Morgen' },
          { left: 'Ieri', right: 'Gestern' }
        ]
      },
      { id: 't_a1', title: 'Wählen', type: 'answer', order: 8, question: "Was bedeutet 'Domani'?", options: ['Heute', 'Morgen', 'Gestern'], correctAnswer: 'Morgen' },
      { id: 't_w1', title: 'Schreiben', type: 'write', order: 9, question: "Schreibe 'Heute' auf Italienisch.", correctAnswer: 'Oggi' }
    ]
  },
  {
    id: 'weather',
    title: 'Wetter',
    desc: 'Über Sonne, Regen und Temperatur sprechen.',
    icon: 'partly-sunny-outline',
    order: 12,
    lessons: [
      { id: 'w_i1', title: 'Wetter', type: 'info', order: 1, question: 'Il sole', correctAnswer: 'Die Sonne' },
      { id: 'w_i2', title: 'Wetter', type: 'info', order: 2, question: 'La pioggia', correctAnswer: 'Der Regen' },
      { id: 'w_i3', title: 'Wetter', type: 'info', order: 3, question: 'La neve', correctAnswer: 'Der Schnee' },
      { id: 'w_i4', title: 'Wetter', type: 'info', order: 4, question: 'Fa caldo', correctAnswer: 'Es ist warm' },
      { id: 'w_i5', title: 'Wetter', type: 'info', order: 5, question: 'Fa freddo', correctAnswer: 'Es ist kalt' },
      {
        id: 'w_m1',
        title: 'Wetter Match',
        type: 'match',
        order: 6,
        question: 'Verbinde Wetter und Bedeutung.',
        pairs: [
          { left: 'Sole', right: 'Sonne' },
          { left: 'Pioggia', right: 'Regen' },
          { left: 'Neve', right: 'Schnee' },
          { left: 'Fa caldo', right: 'Es ist warm' },
          { left: 'Fa freddo', right: 'Es ist kalt' }
        ]
      },
      { id: 'w_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was bedeutet 'La neve'?", options: ['Nebel', 'Schnee', 'Wind'], correctAnswer: 'Schnee' },
      { id: 'w_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Regen' auf Italienisch.", correctAnswer: 'Pioggia' }
    ]
  },
  {
    id: 'travel',
    title: 'Reise',
    desc: 'Nützliche Wörter für unterwegs.',
    icon: 'airplane-outline',
    order: 13,
    lessons: [
      { id: 'tr_i1', title: 'Reise', type: 'info', order: 1, question: 'Il treno', correctAnswer: 'Der Zug' },
      { id: 'tr_i2', title: 'Reise', type: 'info', order: 2, question: "L'aereo", correctAnswer: 'Das Flugzeug' },
      { id: 'tr_i3', title: 'Reise', type: 'info', order: 3, question: 'Il biglietto', correctAnswer: 'Das Ticket' },
      { id: 'tr_i4', title: 'Reise', type: 'info', order: 4, question: 'La valigia', correctAnswer: 'Der Koffer' },
      { id: 'tr_i5', title: 'Reise', type: 'info', order: 5, question: 'Il passaporto', correctAnswer: 'Der Pass' },
      {
        id: 'tr_m1',
        title: 'Reise Match',
        type: 'match',
        order: 6,
        question: 'Ordne die Reise-Wörter zu.',
        pairs: [
          { left: 'Treno', right: 'Zug' },
          { left: 'Aereo', right: 'Flugzeug' },
          { left: 'Biglietto', right: 'Ticket' },
          { left: 'Valigia', right: 'Koffer' },
          { left: 'Passaporto', right: 'Pass' }
        ]
      },
      { id: 'tr_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was ist 'La valigia'?", options: ['Tasche', 'Koffer', 'Brille'], correctAnswer: 'Koffer' },
      { id: 'tr_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Zug' auf Italienisch.", correctAnswer: 'Treno' }
    ]
  },
  {
    id: 'shopping',
    title: 'Einkaufen',
    desc: 'Praktische Wörter fürs Einkaufen.',
    icon: 'cart-outline',
    order: 14,
    lessons: [
      { id: 'sh_i1', title: 'Einkaufen', type: 'info', order: 1, question: 'Il negozio', correctAnswer: 'Das Geschäft' },
      { id: 'sh_i2', title: 'Einkaufen', type: 'info', order: 2, question: 'Il prezzo', correctAnswer: 'Der Preis' },
      { id: 'sh_i3', title: 'Einkaufen', type: 'info', order: 3, question: 'I soldi', correctAnswer: 'Das Geld' },
      { id: 'sh_i4', title: 'Einkaufen', type: 'info', order: 4, question: 'La borsa', correctAnswer: 'Die Tasche' },
      { id: 'sh_i5', title: 'Einkaufen', type: 'info', order: 5, question: 'Comprare', correctAnswer: 'Kaufen' },
      {
        id: 'sh_m1',
        title: 'Shopping Match',
        type: 'match',
        order: 6,
        question: 'Ordne die Begriffe zu.',
        pairs: [
          { left: 'Negozio', right: 'Geschäft' },
          { left: 'Prezzo', right: 'Preis' },
          { left: 'Soldi', right: 'Geld' },
          { left: 'Borsa', right: 'Tasche' },
          { left: 'Comprare', right: 'Kaufen' }
        ]
      },
      { id: 'sh_a1', title: 'Wählen', type: 'answer', order: 7, question: "Was bedeutet 'Il prezzo'?", options: ['Rabatt', 'Preis', 'Kasse'], correctAnswer: 'Preis' },
      { id: 'sh_w1', title: 'Schreiben', type: 'write', order: 8, question: "Schreibe 'Geld' auf Italienisch.", correctAnswer: 'Soldi' }
    ]
  }
];