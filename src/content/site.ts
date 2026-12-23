/**
 * Zentrale Inhalte der Startseite.
 * Neue Folge? Nur den Block `episode` anpassen – der Rest der Seite bleibt.
 */
export const site = {
  /** Ziel des „Hier klicken“-Buttons im Kontakt-Abschnitt */
  contactUrl: '/kontakt',
  /** Link zur Community-Plattform – bis zum Start zeigt er auf die Vorschauseite */
  communityUrl: '/community',
  /** Calendly-Link (Event oder Profil), z. B. https://calendly.com/napfgespraeche/beratung – leer = Platzhalter auf /termin */
  calendlyUrl: 'https://calendly.com/joerahn/napfgespraeche-termin',

  episode: {
    number: 104,
    title: 'Das Calcium-Phosphor-Verhältnis bei Hund und Katze',
    teaser: 'Die toxische Affäre im Napf: Warum die Knochen deiner Tiere durch eine falsche Fütterung in Gefahr sind.',
    /** Podigee-Episoden-URL, z. B. https://napfgespraeche.podigee.io/104-calcium-phosphor – leer = Platzhalter */
    podigeeUrl: '',
    body: [
      'In dieser Episode der <strong>Napfgespräche</strong> geht es um eine der wichtigsten Mineralstoffbeziehungen in der Ernährung von Hund und Katze: <strong>Calcium und Phosphor</strong>. Entscheidend sind nicht nur die Mengen, sondern ihr Verhältnis zueinander.',
      'Für die Regulation spielen <strong>Vitamin D und Parathormon</strong> eine wichtige Rolle. Ein normaler Calciumwert im Blut bedeutet nicht automatisch, dass das Tier ausreichend versorgt ist.',
      'Besonders bei <strong>Welpen, Kitten sowie trächtigen und laktierenden Tieren</strong> muss die Mineralstoffversorgung exakt berechnet werden – „einfach etwas Calcium dazugeben“ ist keine gute Strategie.',
    ],
  },

  steps: [
    { title: 'Folge hören', text: 'Sabine Thöne-Groß und Joe Rahn erklären ein Thema.' },
    { title: 'Frage stellen', text: 'Stelle deine Frage im Wissensassistenten und prüfe die Antwort anhand der verlinkten Quellen.' },
    { title: 'Tierdaten eintippen', text: 'Tierart, Gewicht, Alter, Aktivität – einfach per Auswahl oder als Zahl.' },
    { title: 'Ergebnis erhalten', text: 'Übersichtliche Ergebniskarte – und bei Bedarf der Weg zur persönlichen Beratung.' },
    { title: 'Individuelle Beratung', text: 'Buche ein individuelles, kostenpflichtiges Beratungsgespräch – direkt online.' },
  ],

  sources: [
    { title: 'NRC 2006', text: 'Internationale Referenz für den Nährstoffbedarf von Hund und Katze.',
      url: 'https://nap.nationalacademies.org/catalog/10668/nutrient-requirements-of-dogs-and-cats',
      org: 'National Research Council (USA)',
      note: 'Das NRC-Gutachten fasst die Forschung bis 2006 zu Energie-, Protein-, Fett-, Mineral- und Vitaminbedarf zusammen. Unsere Rechner nutzen daraus die Energieformeln (KM^0,75 bzw. KM^0,67) und die Nährstoffwerte je 1.000 kcal. Einordnung: Die Werte sind Mindest- und Empfehlungswerte für gesunde Tiere, keine Diätvorgaben.' },
    { title: 'Meyer/Zentek', text: 'Das Standardwerk der Tierernährung im deutschsprachigen Raum.',
      url: 'https://shop.thieme.de/Ernaehrung-des-Hundes/9783132461093',
      org: 'Zentek, J.: Ernährung des Hundes – Grundlagen, Fütterung, Diätetik. Thieme/Enke, 10. Aufl.',
      note: 'Begründet von Helmut Meyer, heute von Jürgen Zentek (FU Berlin) weitergeführt. Hier stammen die praxisnahen Faustzahlen her, mit denen wir im Podcast rechnen – Futtermengen, Rationsaufbau, Diätetik bei Erkrankungen. Einordnung: Lehrbuch für Tierärzte und Berater, nicht frei online, aber in jeder Fachbibliothek.' },
    { title: 'FEDIAF', text: 'Europäische Empfehlungen, Grundlage für Alleinfuttermittel.',
      url: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/',
      org: 'FEDIAF – European Pet Food Industry',
      note: 'Die FEDIAF Nutritional Guidelines übersetzen das NRC für die europäische Futtermittelpraxis und werden jährlich aktualisiert. Jedes „Alleinfuttermittel“ in der EU muss sich daran messen lassen. Einordnung: Industrieverband – fachlich solide, aber die Interessen der Hersteller sitzen mit am Tisch. Deshalb lesen wir die Werte immer zusammen mit NRC.' },
    { title: 'Die Napfgespräche', text: 'Inhalte und Einordnungen aus den Sendungen – mit Folgenbezug.',
      url: 'https://napfgespraeche.podigee.io/',
      org: 'Podcast mit Joe Rahn und Sabine Thöne-Groß',
      note: 'Über 110 Folgen, in denen wir die Quellen oben auf den Alltag am Napf herunterbrechen. Der Wissensassistent antwortet aus diesen Folgen und nennt die Nummer – so kannst du jede Aussage nachhören.' },
  ],

  faqs: [
    { q: 'Woher kennt der Assistent die Inhalte?', a: 'Der Wissensassistent soll auf freigegebenen Sendungsinhalten und Fachartikeln basieren. Die Vollständigkeit und Aktualität seiner Wissensbasis wird noch geprüft.' },
    { q: 'Wie genau sind die Berechnungen?', a: 'Es sind Richtwerte nach anerkannten Formeln (NRC, Meyer/Zentek). Der tatsächliche Bedarf eines Tieres kann um 20–30 % abweichen – Gewicht und Figur sind der beste Kontrollwert.' },
    { q: 'Ersetzt der Chat eine Ernährungsberatung?', a: 'Nein. Er hilft beim Verstehen und Einordnen. Für eine vollständige, bilanzierte Ration oder bei Erkrankungen ist eine persönliche Beratung richtig.' },
    { q: 'Was passiert mit meinen Angaben?', a: 'Der Chat wird erst nach deinem Klick über Elfsight geladen. Bitte gib keine personenbezogenen Daten ein. Angaben zur Verarbeitung durch den Anbieter findest du in dessen Datenschutzhinweisen.' },
    { q: 'Kann ich ein Thema für eine Folge vorschlagen?', a: 'Sehr gern – schreib Joe und Sabine über das Kontaktformular. Viele Folgen entstehen aus Hörerfragen.' },
  ],
};
