/** Anbieterdaten für Impressum und Datenschutz. Anbieterin: Sabine Thöne-Groß; Website-Erstellung: Pet & VoiceWorker UG (Joe Rahn). */
export const provider = {
  name: 'Sabine Thöne-Groß',
  zusatz: 'Ernährungsberaterin für Hunde und Katzen (BARF) · Beuteküche',
  strasse: 'Tinsdaler Heideweg 67',
  plz: '22559',
  ort: 'Hamburg',
  email: 'podcast@napfgespraeche.de',
  telefon: null as null | { anzeige: string; link: string }, // Sabines Nummer nachtragen, sobald sie vorliegt
  ustId: null as null | string, // falls vorhanden eintragen, sonst bleibt der Abschnitt weg
  verantwortlich: ['Sabine Thöne-Groß', 'Joachim Rahn (Joe Rahn)'],
};
export const creator = {
  firma: 'Pet & VoiceWorker UG (haftungsbeschränkt)',
  person: 'Joachim Rahn (Joe Rahn)',
  strasse: 'Firreler Straße 35',
  plz: '26835',
  ort: 'Hesel',
  telefon: { anzeige: '04946 899 855 5', link: '+4949468998555' },
  registergericht: 'Amtsgericht Leer',
  registernummer: 'HRB 207890',
  ustId: 'DE459300628',
  web: 'https://joerahn.com',
};
