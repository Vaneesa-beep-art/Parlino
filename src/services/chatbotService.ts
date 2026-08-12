import { chaptersData } from '../data/chapters';

// Hilfsfunktion zur Grossschreibung des ersten Buchstabens
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// 1. Vokabeln extrahieren und deutsches Nomen-Formatting anwenden
const vocabulary = chaptersData.flatMap(c => 
  c.lessons.flatMap(l => {
    const items = [];
    
    const processPair = (it: string, de: string) => {
      // Wir gehen davon aus, dass 'de' das deutsche Wort ist.
      // Wenn es kein Artikel-Wort wie "das", "der", "die" am Anfang hat, 
      // machen wir den ersten Buchstaben gross.
      const formattedDe = de.split(' ').map(word => {
        const lower = word.toLowerCase();
        // Kurze Liste von Wörtern, die klein bleiben (Artikel/Präpositionen)
        if (['der', 'die', 'das', 'ein', 'eine', 'auf', 'in', 'mit'].includes(lower)) {
          return lower;
        }
        return capitalize(lower);
      }).join(' ');

      return { it: it.toLowerCase(), de: formattedDe };
    };

    if (l.pairs) {
      l.pairs.forEach(p => items.push(processPair(p.left, p.right)));
    }

    if (l.question && l.correctAnswer && l.question.split(' ').length <= 3) {
      // Logik: Ist die Frage Italienisch oder Deutsch? 
      // (Meistens ist bei 'info' die Question Italienisch)
      items.push(processPair(l.question, l.correctAnswer));
    }
    return items;
  })
);

export const getBotReply = (
  message: string, 
  state: any
): { reply: string; newState: any } => {
  const cleanText = message.toLowerCase().replace(/[?!.,]/g, "").trim();
  
  // --- A. JA / NOCHMAL / MEHR ---
  const isAffirmative = cleanText.match(/\b(ja|si|sì|gerne|ok|üben|lernen|starten|weiter|noch|eins|wort|hast|machen)\b/);
  const isNegative = cleanText.match(/\b(nein|no|nicht|stop|basta|ende)\b/);

  if (isAffirmative || (state.lastTopic === 'waiting_for_more' && (cleanText.includes("noch") || cleanText.includes("eins")))) {
    const v = vocabulary[Math.floor(Math.random() * vocabulary.length)];
    return {
      reply: `Dino-tastisch! Kennst du schon "${v.it}"? Das bedeutet auf Deutsch "${v.de}".\n\nNoch ein Wort?`,
      newState: { lastTopic: 'waiting_for_more' }
    };
  }

  // --- B. VOKABEL-SUCHE (Mit korrekter Grossschreibung) ---
  const isQuestion = cleanText.match(/(was|bedeutet|heisst|cosa|vuol|dire|significa|wie|traduzione|meint)/) || message.includes('?');
  const words = cleanText.split(/\s+/);
  
  // Suche das Wort in der Liste
  const foundWord = vocabulary.find(v => 
    words.some(w => w === v.it || w === v.de.toLowerCase())
  );

  if (foundWord && isQuestion) {
    return {
      reply: `Das weiss ich!\n"${foundWord.it}" heisst auf Deutsch "${foundWord.de}".\n\nSoll ich dir noch ein Wort beibringen?`,
      newState: { lastTopic: 'waiting_for_more' }
    };
  }

  // --- C. DIALOG & BEGRÜSSUNG (Restliche Logik bleibt gleich) ---
  if (cleanText.includes('come stai') || cleanText.includes('wie geht es dir')) {
    return { reply: "Sto bene, grazie! Und wie geht es dir?", newState: { lastTopic: 'mood' } };
  }

  if (cleanText.match(/\b(ciao|hallo|hi|buongiorno)\b/)) {
    return {
      reply: "Ciao! Ich bin Parlino. Möchtest du Wörter üben oder etwas übersetzen?",
      newState: { lastTopic: 'waiting_for_more' }
    };
  }

  return {
    reply: `Das habe ich noch nicht gelernt. Aber ich kenne viele andere Wörter! Sag einfach "Ja", dann zeige ich dir eins!`,
    newState: { lastTopic: 'none' }
  };
};