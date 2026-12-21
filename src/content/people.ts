/** Personen-Daten für Schema.org (E-E-A-T) – Grundlage für JSON-LD auf Startseite und Über uns */
export const people = {
  joe: {
    '@type': 'Person', '@id': 'https://napfgespraeche.de/ueber-uns/#joe',
    name: 'Joe Rahn', alternateName: 'Joachim Rahn',
    jobTitle: 'Tierpsychologe, Diätetiker und Ernährungsberater für Hunde und Katzen',
    description: 'Ausbildung in Tierpsychologie, Diätetik und Tierernährungsberatung; Fortbildungen in Mikrobiomforschung, Entgiftungstherapie und Allergiediagnostik. Host der Napfgespräche, Dozent und Fachjournalist.',
    image: 'https://napfgespraeche.de/images/joe-rahn.jpg',
    url: 'https://napfgespraeche.de/ueber-uns/',
    knowsAbout: ['Tierernährung', 'Darmgesundheit Hund', 'Mikrobiom', 'Allergie Hund', 'Ausschlussdiät', 'Tierpsychologie', 'Diätetik Hund und Katze'],
    memberOf: [{ '@type': 'Organization', name: 'VDT – Verband der Tierheilpraktiker' }],
    worksFor: { '@id': 'https://napfgespraeche.de/#organization' },
  },
  sabine: {
    '@type': 'Person', '@id': 'https://napfgespraeche.de/ueber-uns/#sabine',
    name: 'Sabine Thöne-Groß',
    jobTitle: 'Ernährungsberaterin für Hunde und Katzen, BARF-Expertin',
    description: 'Co-Host der Napfgespräche, Profi für BARF und selbst zusammengestellte Rationen, Trainerin und Beraterin im Zoofachhandel, Format „Beuteküche“.',
    image: 'https://napfgespraeche.de/images/sabine.jpg',
    url: 'https://napfgespraeche.de/ueber-uns/',
    knowsAbout: ['BARF', 'Rohfütterung', 'Rationsgestaltung', 'Zoofachhandel', 'Tierernährung'],
    worksFor: { '@id': 'https://napfgespraeche.de/#organization' },
  },
};
export const podcastSeries = {
  '@type': 'PodcastSeries', '@id': 'https://napfgespraeche.de/#podcast',
  name: 'Napfgespräche', url: 'https://napfgespraeche.de/',
  webFeed: 'https://napfgespraeche.podigee.io/feed/mp3',
  inLanguage: 'de', genre: ['Tierernährung', 'Haustiere', 'Gesundheit'],
  description: 'Der Podcast über die Ernährung und Gesundheit von Hund und Katze – wissenschaftlich fundiert, verständlich erklärt.',
  author: [{ '@id': 'https://napfgespraeche.de/ueber-uns/#joe' }, { '@id': 'https://napfgespraeche.de/ueber-uns/#sabine' }],
  publisher: { '@id': 'https://napfgespraeche.de/#organization' },
};
export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
