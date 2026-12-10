/**
 * Zentrale Inhalte der Startseite.
 * Neue Folge? Nur den Block `episode` anpassen – der Rest der Seite bleibt.
 */
export const site = {
  /** Ziel des „Hier klicken“-Buttons im Kontakt-Abschnitt */
  contactUrl: '/kontakt',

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
    { title: 'Frage stellen', text: 'Der Assistent kennt die Inhalte der Folgen und antwortet mit Bezug zur Sendung.' },
    { title: 'Tierdaten eintippen', text: 'Tierart, Gewicht, Alter, Aktivität – einfach per Auswahl oder als Zahl.' },
    { title: 'Ergebnis erhalten', text: 'Übersichtliche Ergebniskarte – und bei Bedarf der Weg zur persönlichen Beratung.' },
    { title: 'Individuelle Beratung', text: 'Buche ein individuelles, kostenpflichtiges Beratungsgespräch.' },
  ],

  phases: [
    { title: 'Welpe & Kitten', text: 'Energie und Calcium im Wachstum – abhängig von Alter und erwartetem Endgewicht.', cta: 'Wachstum berechnen', href: '#' },
    { title: 'Erwachsen – Adult', text: 'Erhaltungsbedarf im Alltag – ob Fertigfutter, selbst gekocht oder BARF.', cta: 'Futtermenge berechnen', href: '#' },
    { title: 'Gewicht managen', text: 'Realistisch abnehmen, ohne dass Nährstoffe auf der Strecke bleiben.', cta: 'Reduktion planen', href: '#' },
    { title: 'Senior', text: 'Weniger Energie, gleicher Nährstoffbedarf – die Ration behutsam anpassen.', cta: 'Seniorbedarf berechnen', href: '#' },
    { title: 'Krankheit & Diät', text: 'Einordnen, was die Diagnose für den Napf bedeutet – mit Blick aufs ganze Tier.', cta: 'Frage stellen', href: '#' },
  ],

  sources: [
    { title: 'NRC 2006', text: 'Internationale Referenz für den Nährstoffbedarf von Hund und Katze.' },
    { title: 'Meyer/Zentek', text: 'Das Standardwerk der Tierernährung im deutschsprachigen Raum.' },
    { title: 'FEDIAF', text: 'Europäische Empfehlungen, Grundlage für Alleinfuttermittel.' },
    { title: 'Die Napfgespräche', text: 'Inhalte und Einordnungen aus den Sendungen – mit Folgenbezug.' },
  ],

  faqs: [
    { q: 'Woher kennt der Assistent die Inhalte?', a: 'Aus den Sendungen und Shownotes der Napfgespräche. Mit jeder neuen Folge wächst sein Wissen – er nennt dir, auf welche Folge er sich bezieht.' },
    { q: 'Wie genau sind die Berechnungen?', a: 'Es sind Richtwerte nach anerkannten Formeln (NRC, Meyer/Zentek). Der tatsächliche Bedarf eines Tieres kann um 20–30 % abweichen – Gewicht und Figur sind der beste Kontrollwert.' },
    { q: 'Ersetzt der Chat eine Ernährungsberatung?', a: 'Nein. Er hilft beim Verstehen und Einordnen. Für eine vollständige, bilanzierte Ration oder bei Erkrankungen ist eine persönliche Beratung richtig.' },
    { q: 'Was passiert mit meinen Angaben?', a: 'Du brauchst kein Konto. Dein Gesprächsverlauf wird nur in deinem Browser gespeichert und lässt sich mit „Neu“ jederzeit löschen.' },
    { q: 'Kann ich ein Thema für eine Folge vorschlagen?', a: 'Sehr gern – schreib Joe und Sabine über das Kontaktformular. Viele Folgen entstehen aus Hörerfragen.' },
  ],
};
