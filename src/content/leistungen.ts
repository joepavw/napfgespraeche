/**
 * Leistungen & Preise – zentral pflegbar.
 * Preise außer der Erstberatung (Calendly) sind Vorschläge – bitte prüfen.
 */
export interface Service {
  id: string; kicker: string; title: string; who: string; price: string; priceNote?: string;
  for: string; includes: string[]; duration: string; cta: { label: string; href: string };
  /** Buchung: Calendly-Event-Slug (unter calendly.com/joerahn/…) – Zahlung wird im Event bei Calendly aktiviert */
  calendlyEvent?: string;
  /** Direktkauf ohne Gespräch: Stripe Payment Link – leer = Anfrage über Kontaktformular */
  payUrl?: string;
  highlight?: boolean;
}

export const services: Service[] = [
  {
    id: 'erstgespraech', kicker: 'Einstieg', title: 'Erstberatung', who: 'Joe oder Sabine',
    price: '49 €', priceNote: '30 Minuten · Telefon oder Video · Festpreis, keine Minutenabrechnung',
    for: 'Du willst wissen, was bei deinem Tier eigentlich los ist – und was davon Futter, Darm oder Verhalten ist. Bevor du Geld in Pläne, Supplemente oder Diagnostik steckst.',
    includes: ['Wir hören uns deine Situation an und ordnen sie fachlich ein', 'Du bekommst eine klare Reihenfolge: Was jetzt, was abwarten, was zum Tierarzt', 'Einschätzung, welches Paket – wenn überhaupt – sinnvoll ist', 'Kurzes Protokoll per E-Mail'],
    duration: '30 Minuten', cta: { label: 'Termin buchen · 49 €', href: '/termin?l=erstgespraech' }, calendlyEvent: 'napfgespraeche-termin', highlight: true,
  },
  {
    id: 'darm', kicker: 'Joes Schwerpunkt', title: 'Darm & Mikrobiom', who: 'Joe Rahn',
    price: '189 €', priceNote: '60 Minuten Gespräch · inkl. Befundsichtung und schriftlichem Plan',
    for: 'Chronischer oder wiederkehrender Durchfall, Blähungen, SIBO/BAM, Leaky Gut, Dysbiose nach Antibiotika oder Entwurmung – wenn „gutes Futter“ allein nicht reicht.',
    includes: ['Sichtung von Kotbefunden, Dysbiose-Index, Blutbild (B12, Folat, Entzündungswerte)', '45-minütiges Gespräch: Ursache vor Symptom – Futter, Fett, Fasern, Ergänzungen, Vorgeschichte', 'Fütterungs- und Darmaufbau-Strategie mit Rechenweg: Was, wie viel, in welcher Reihenfolge, wie lange', 'Kontrollpunkte und Abbruchkriterien – wann in die Praxis', 'Zwei Rückfrage-Runden per E-Mail'],
    duration: 'Plan in 7–10 Werktagen', cta: { label: 'Darm-Beratung buchen · 189 €', href: '/termin?l=darm' }, calendlyEvent: '30-minuten-napfgesprache-erstberatung-klon-k-klon-3',
  },
  {
    id: 'allergie', kicker: 'Haut, Ohren, Juckreiz', title: 'Allergie & Ausschlussdiät', who: 'Joe Rahn',
    price: '189 €', priceNote: '60 Minuten Gespräch · Ausschlussdiät 8–12 Wochen begleitet',
    for: 'Juckreiz, Pfotenlecken, Ohrenentzündungen, weicher Kot – und „hypoallergenes“ Futter hat nicht geholfen. Die Ausschlussdiät ist der einzige Weg zur Antwort – wenn sie sauber gemacht wird.',
    includes: ['Auswahl einer wirklich neuen Proteinquelle – inklusive Prüfung versteckter Proteine in Leckerlis, Kauartikeln, Medikamenten', 'Bedarfsdeckende Monoprotein-Ration, damit die Diät nicht zum Mangel wird', 'Provokationsplan nach der Eliminationsphase – schriftlich, Schritt für Schritt', 'Einordnung von Apoquel, Cytopoint & Co. als Symptomkontrolle, nicht als Lösung', 'Begleitung per E-Mail über die gesamte Diätphase'],
    duration: 'Plan in 7 Werktagen', cta: { label: 'Ausschlussdiät buchen · 189 €', href: '/termin?l=allergie' }, calendlyEvent: '30-minuten-napfgesprache-erstberatung-klon-k-klon-2',
  },
  {
    id: 'verhalten', kicker: 'Tierpsychologie trifft Ernährung', title: 'Verhalten & Darm-Hirn-Achse', who: 'Joe Rahn',
    price: '189 €', priceNote: '60 Minuten Gespräch · Verhaltensanamnese + Ernährung',
    for: 'Unruhe, Ängstlichkeit, zwanghaftes Lecken oder Beißen, Reizbarkeit – und Training allein bringt nichts. Oft sitzt die Ursache im Bauch: Entzündung, SIBO, fehlende Mikrobiom-Metabolite.',
    includes: ['Verhaltensanamnese durch den Tierpsychologen – was ist Erziehung, was ist Physiologie?', 'Prüfung der Ration auf Entzündungstreiber, Tryptophan/Protein-Verhältnis, Fasern, Fettqualität', 'Kombinierter Plan: Darm sanieren, Entzündung senken, Verhalten im 130-Tage-Fenster beobachten', 'Abstimmung mit Trainer oder Tierarzt, wenn gewünscht'],
    duration: 'Plan in 7–10 Werktagen', cta: { label: 'Verhaltensberatung buchen · 189 €', href: '/termin?l=verhalten' }, calendlyEvent: '30-minuten-napfgesprache-erstberatung-klon-k-klon-1',
  },
  {
    id: 'barf', kicker: 'Sabines Schwerpunkt', title: 'BARF & selbst gekocht', who: 'Sabine Thöne-Groß',
    price: '149 €', priceNote: '45 Minuten Gespräch · Beuteküche-Know-how für deinen Napf',
    for: 'Du willst roh oder selbst gekocht füttern – ohne Ideologie, ohne Rechenangst, ohne Nährstofflücken. Oder du barfst schon und bist nicht sicher, ob Calcium, Jod und Co. stimmen.',
    includes: ['Bedarfsdeckende Ration nach NRC/FEDIAF – Fleischsorten, Innereien, Knochen oder Ersatz, Gemüse, Öle, Ergänzungen', 'Praktische Umsetzung aus 15 Jahren Beuteküche: Zerlegen, Portionieren, Einfrieren, Reisen', 'Varianten: Vollbarf, Teilbarf, Brüh- oder Stockbarf, Kochration', 'Einkaufsliste mit Mengen und Wochenplan', 'Eine Rückfrage-Runde per E-Mail'],
    duration: 'Plan in 7 Werktagen', cta: { label: 'BARF-Plan buchen · 149 €', href: '/termin?l=barf' }, calendlyEvent: '30-minuten-napfgesprache-erstberatung-klon-k-klon',
  },
  {
    id: 'lebensphase', kicker: 'Welpe, Senior, Zucht', title: 'Futterplan nach Lebensphase', who: 'Joe & Sabine',
    price: '149 €', priceNote: '45 Minuten Gespräch · Fertigfutter, BARF oder Kombination',
    for: 'Welpen und Kitten im Wachstum (besonders große Rassen), Senioren mit sinkender Muskelmasse, trächtige und säugende Tiere – die Phasen, in denen Fehler am teuersten sind.',
    includes: ['Energiebedarf nach FEDIAF mit Wachstumskurve statt Packungsangabe', 'Calcium-Phosphor-Verhältnis exakt bilanziert – kein „etwas Calcium dazu“', 'Anpassung an Kastration, Aktivität, Rassetyp', 'Umsetzung mit dem Futter, das du hast – oder Empfehlung, falls es nicht passt', 'Eine Anpassung im Wachstum inklusive'],
    duration: 'Plan in 7 Werktagen', cta: { label: 'Lebensphasen-Plan buchen · 149 €', href: '/termin?l=lebensphase' }, calendlyEvent: '30-minuten-napfgesprache-erstberatung-rationsche-klon',
  },
  {
    id: 'rationscheck', kicker: 'Schnell & schriftlich', title: 'Rationscheck', who: 'Joe oder Sabine',
    price: '69 €', priceNote: 'ohne Gespräch, nur Auswertung',
    for: 'Du fütterst bereits und willst eine ehrliche Antwort: Deckt die Ration den Bedarf? Wo ist zu viel, wo zu wenig, was ist Marketing?',
    includes: ['Rechnerische Prüfung: Energie, Protein, Calcium/Phosphor, Zink, Jod, Vitamin A/D/E, Fettsäuren', 'Deklarationscheck bei Fertigfutter – was steht da wirklich drin?', 'Schriftliches Protokoll mit Ampel und drei konkreten Änderungen'],
    duration: 'Auswertung in 5 Werktagen', cta: { label: 'Rationscheck buchen · 69 €', href: '/termin?l=rationscheck' }, calendlyEvent: '30-minuten-napfgesprache-erstberatung-darm-mik-klon', payUrl: '',
  },
  {
    id: 'fachhandel', kicker: 'Zoofachhandel, Hersteller, Verbände', title: 'Schulung, Beuteküche & Fachberatung', who: 'Joe & Sabine',
    price: 'auf Anfrage', priceNote: 'Tagessätze, Webinare, Hotline',
    for: 'Für Fachmärkte, Fachberater, Hersteller und Verbände, die Beratung auf der Fläche ernst nehmen – fundiert, verständlich, ohne Verkaufsdruck.',
    includes: ['Beuteküche live – BARF auf der Fläche, auf Messen, im Video greifbar machen', 'Mitarbeiterschulungen: Deklarationen lesen, Bedarf rechnen, Beratungsgespräche führen', 'Webinare und Seminare: Darmgesundheit, BARF vs. Fertigfutter, Welpenernährung, Embryonalentwicklung', 'Fachhandels-Hotline für knifflige Kundenfälle', 'Podcast-, Erklärvideo- und Content-Produktion in der Haltung der Napfgespräche'],
    duration: 'nach Vereinbarung', cta: { label: 'Angebot anfragen', href: '/kontakt?leistung=fachhandel' },
  },
];

export const steps = [
  { title: 'Anfrage & Fragebogen', text: 'Du schreibst uns, was los ist. Du bekommst einen Fragebogen zu Tier, Fütterung, Gesundheit und Ziel – bei Erkrankungen bitte Befunde beilegen. Je genauer, desto besser der Plan.' },
  { title: 'Gespräch', text: 'Telefon oder Video. Wir klären, was wirklich das Problem ist, was realistisch zu dir passt und welchen Weg wir rechnen: BARF, gekocht, Fertigfutter oder Kombination.' },
  { title: 'Plan & Begleitung', text: 'Schriftlicher Plan mit Rechenweg, Einkaufsliste und Reihenfolge. Rückfragen sind inklusive. Ändert sich etwas – Wachstum, Kastration, neue Diagnose – passen wir für 49 € an.' },
];

export const faqs = [
  { q: 'Ersetzt die Beratung den Tierarzt?', a: 'Nein. Wir diagnostizieren nicht und verschreiben nichts. Bei erkrankten Tieren arbeiten wir mit den Befunden deiner Praxis – und sagen klar, wenn zuerst Diagnostik nötig ist. Joe ist Tierpsychologe und Diätetiker, Sabine Ernährungsberaterin; beide keine Tierärzte.' },
  { q: 'Welche Fütterungsform empfehlt ihr?', a: 'Die, die zu Tier und Halter passt und sich bedarfsdeckend rechnen lässt. Wir verkaufen kein Futter und bekommen keine Provision – genau deshalb können wir das so sagen.' },
  { q: 'Warum so viel Darm?', a: 'Weil fast alles dort beginnt: Haut, Immunsystem, Verhalten, Gewicht. In über 60 Folgen der Napfgespräche geht es um Verdauung – und in der Beratung ist es der häufigste Grund, warum Tierhalter zu uns kommen, nachdem anderes nicht geholfen hat.' },
  { q: 'Kann ich erst Wissensassistent, Rechner oder Darm-Kompass nutzen?', a: 'Unbedingt – dafür sind sie da. Der Wissensassistent beantwortet Fragen zu den Sendungen, der Rechner liefert den Energiebedarf, der Darm-Kompass eine erste Vermutung. Die Beratung beginnt dort, wo es individuell wird.' },
  { q: 'Wie lange dauert es?', a: 'Rationscheck in 5 Werktagen, Pläne 7–10 Werktage nach dem Gespräch. Akute Fälle bitte im Kontaktformular markieren – dann schauen wir, was schneller geht.' },
  { q: 'Wie läuft die Bezahlung?', a: 'Alle Leistungen buchst und bezahlst du direkt online bei der Terminwahl – per Karte, PayPal, Apple Pay oder Google Pay. Du bekommst sofort Bestätigung und Beleg. Schulungen und Fachberatung rechnen wir nach Angebot ab.' },
];

/** Buchungsziel einer Leistung: Calendly-Termin, Direktkauf oder Anfrage */
export const bookingHref = (s: Service) =>
  s.payUrl ? s.payUrl : s.calendlyEvent ? `/termin?l=${s.id}` : `/kontakt?leistung=${s.id}`;
export const bookingLabel = (s: Service) =>
  s.payUrl ? `Jetzt buchen · ${s.price}` : s.cta.label;
