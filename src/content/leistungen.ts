/**
 * Leistungen & Preise – zentral pflegbar.
 * Preise sind Vorschläge auf Basis marktüblicher Sätze (Napfcheck, Futtermedicus u. a.) – bitte prüfen und anpassen.
 */
export interface Service {
  id: string; kicker: string; title: string; price: string; priceNote?: string;
  for: string; includes: string[]; duration: string; cta: { label: string; href: string };
  highlight?: boolean;
}

export const services: Service[] = [
  {
    id: 'erstgespraech', kicker: 'Einstieg', title: 'Erstberatung – 30 Minuten',
    price: '59 €', priceNote: 'per Telefon oder Video',
    for: 'Du hast eine konkrete Frage zu Fütterung, Verdauung oder Verhalten und willst eine fachliche Einordnung – ohne gleich einen kompletten Futterplan.',
    includes: ['Einordnung deiner Situation und der aktuellen Fütterung', 'Klare Empfehlung: Was jetzt, was später, was gar nicht', 'Einschätzung, ob Diagnostik oder ein Futterplan nötig ist', 'Kurzes Protokoll per E-Mail'],
    duration: '30 Minuten', cta: { label: 'Termin buchen', href: '/termin' }, highlight: true,
  },
  {
    id: 'rationscheck', kicker: 'Überprüfung', title: 'Rationscheck',
    price: '69 €', priceNote: 'schriftliche Auswertung',
    for: 'Du fütterst bereits – Fertigfutter, BARF, selbst gekocht oder gemischt – und willst wissen, ob die Nährstoffe wirklich stimmen.',
    includes: ['Rechnerische Prüfung deiner aktuellen Ration (Energie, Protein, Calcium/Phosphor, Spurenelemente, Vitamine)', 'Bewertung der Komponenten und Ergänzungen', 'Schriftliches Protokoll mit Über- und Unterversorgungen', 'Konkrete Hinweise, was du ändern solltest'],
    duration: 'Auswertung innerhalb von 5 Werktagen', cta: { label: 'Rationscheck anfragen', href: '/kontakt' },
  },
  {
    id: 'futterplan', kicker: 'Gesundes Tier', title: 'Individueller Futterplan',
    price: 'ab 149 €', priceNote: 'inkl. 30-minütigem Gespräch',
    for: 'Für erwachsene Hunde und Katzen, Welpen und Kitten im Wachstum, Senioren sowie trächtige und säugende Tiere.',
    includes: ['Ausführlicher Fragebogen und Auswertung der bisherigen Fütterung', 'Persönliches Beratungsgespräch (30 Minuten)', 'Bedarfsdeckender Plan nach NRC/FEDIAF – BARF, gekocht, Fertigfutter oder Kombination', 'Einkaufsliste, Ergänzungen, Umsetzungsanleitung', 'Eine Rückfrage-Runde per E-Mail inklusive'],
    duration: 'Plan innerhalb von 7–10 Werktagen', cta: { label: 'Futterplan anfragen', href: '/kontakt' },
  },
  {
    id: 'diaetplan', kicker: 'Erkranktes Tier', title: 'Diätplan bei Erkrankung',
    price: 'ab 189 €', priceNote: 'inkl. Sichtung von Befunden',
    for: 'Bei Darmerkrankungen, Allergien und Ausschlussdiät, Pankreatitis/EPI, Niere, Leber, Diabetes, Übergewicht – in Abstimmung mit deiner Tierarztpraxis.',
    includes: ['Sichtung von Diagnosen, Blutbildern und Kotbefunden', 'Beratungsgespräch (45 Minuten)', 'Diätetisch angepasster Plan mit Rechenweg und Begründung', 'Fütterungsstrategie: Umstellung, Mahlzeiten, Kontrollpunkte', 'Zwei Rückfrage-Runden per E-Mail inklusive'],
    duration: 'Plan innerhalb von 7–10 Werktagen', cta: { label: 'Diätplan anfragen', href: '/kontakt' },
  },
  {
    id: 'anpassung', kicker: 'Nachbetreuung', title: 'Plananpassung & Folgegespräch',
    price: '49 €', priceNote: 'für Bestandskunden',
    for: 'Dein Tier wächst, nimmt ab, wird kastriert oder die Diagnose ändert sich – der Plan muss mit.',
    includes: ['Anpassung eines bestehenden Plans an neue Daten', 'Folgegespräch bis 20 Minuten', 'Aktualisierter Plan per E-Mail'],
    duration: 'innerhalb von 3 Werktagen', cta: { label: 'Anpassung anfragen', href: '/kontakt' },
  },
  {
    id: 'fachhandel', kicker: 'Zoofachhandel & Unternehmen', title: 'Schulung, Beuteküche & Beratung',
    price: 'auf Anfrage', priceNote: 'Tagessätze, Webinare, Hotline',
    for: 'Für Fachmärkte, Fachberater, Hersteller und Verbände: fundiertes Wissen für die Fläche – ohne Verkaufsdruck.',
    includes: ['Beuteküche live: BARF greifbar machen – auf der Fläche, auf Messen, im Video', 'Mitarbeiterschulungen: Deklarationen lesen, Bedarf berechnen, Beratungsgespräche führen', 'Webinare und Seminare zu Darmgesundheit, BARF vs. Fertigfutter, Welpenernährung', 'Fachhandels-Hotline und Content-Produktion (Podcast, Erklärvideos)'],
    duration: 'nach Vereinbarung', cta: { label: 'Angebot anfragen', href: '/kontakt' },
  },
];

export const steps = [
  { title: 'Anfrage & Fragebogen', text: 'Du schickst uns über das Kontaktformular dein Anliegen. Du bekommst unseren Fragebogen: Tier, aktuelle Fütterung, Gesundheit, Ziele – bei Erkrankungen bitte Befunde dazu.' },
  { title: 'Gespräch', text: 'Per Telefon oder Video klären wir offene Punkte und besprechen, was realistisch zu dir und deinem Tier passt. Keine Ideologie: BARF, gekocht oder Fertigfutter – wir rechnen, was funktioniert.' },
  { title: 'Plan & Begleitung', text: 'Du erhältst den Plan schriftlich mit Rechenweg, Einkaufsliste und Umsetzungsschritten. Rückfragen sind inklusive, Anpassungen bei Bedarf günstig dazu.' },
];

export const faqs = [
  { q: 'Ersetzt die Beratung den Tierarzt?', a: 'Nein. Wir stellen keine Diagnosen und verschreiben keine Medikamente. Bei erkrankten Tieren arbeiten wir mit den Befunden deiner Tierarztpraxis – und sagen dir klar, wenn zuerst Diagnostik nötig ist.' },
  { q: 'Wie lange dauert es bis zum Plan?', a: 'Rationscheck in der Regel 5 Werktage, Futter- und Diätpläne 7–10 Werktage nach dem Gespräch. Eilige Fälle (z. B. akute Erkrankung) bitte im Kontaktformular angeben.' },
  { q: 'Welche Fütterungsform empfehlt ihr?', a: 'Die, die zu Tier und Halter passt und sich bedarfsdeckend rechnen lässt. Wir beraten unabhängig – ohne eigene Futtermarke und ohne Provisionen.' },
  { q: 'Kann ich erst den Wissenschat oder den Rechner nutzen?', a: 'Unbedingt. Der Wissenschat beantwortet Fragen zu den Sendungen, der Rechner liefert den Energiebedarf, der Darm-Kompass eine erste Einordnung. Die Beratung beginnt dort, wo es individuell wird.' },
  { q: 'Wie läuft die Bezahlung?', a: 'Die Erstberatung bezahlst du bei der Terminbuchung. Alle anderen Leistungen per Rechnung nach dem Gespräch, vor Übergabe des Plans.' },
];
