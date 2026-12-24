/** Inhalte des Bereichs Ernährungsberatung (/ernaehrungsberatung/, /hund/, /katze/) – zentral pflegbar. */

export const credentials = {
  joe: {
    name: 'Joe Rahn', role: 'Tierpsychologe, Diätetiker und Ernährungsberater für Hunde und Katzen',
    focus: 'Darmgesundheit, Mikrobiom, Allergie und Ausschlussdiät, Verhalten und Darm-Hirn-Achse',
    items: ['Ausbildung in Tierpsychologie, Diätetik und Tierernährungsberatung', 'Fortbildungen in Mikrobiomforschung, Entgiftungstherapie und Allergiediagnostik', 'Mitglied im VDT – Verband der Tierheilpraktiker', 'Dozent und Webinar-Autor (BARF vs. vegetarisch, Darmgesundheit, Embryonalentwicklung bei Hund, Katze, Pferd)', 'Fachjournalist und Host mehrerer Tier-Podcasts; Kooperationen mit ZZF, WZF und Herstellern der Heimtierbranche'],
  },
  sabine: {
    name: 'Sabine Thöne-Groß', role: 'Ernährungsberaterin für Hunde und Katzen, BARF-Expertin',
    focus: 'Rohfütterung und selbst gekochte Rationen, Welpen- und Senioren-Fütterung, Umstellung vom Fertigfutter',
    items: ['15 Jahre Praxis in der Rationsgestaltung („Beuteküche“)', 'Beraterin und Trainerin im Zoofachhandel: Fachberatung, Schulungen, Messen', 'Schwerpunkt: Rationen, die im Alltag funktionieren – Einkauf, Portionierung, Vorrat', 'Co-Host der Napfgespräche'],
  },
};

export interface Indication { id: string; title: string; text: string; service: string; species: ('dog' | 'cat')[] }
export const indications: Indication[] = [
  { id: 'darm', title: 'Chronischer Durchfall, Blähungen, SIBO, Dysbiose', text: 'Wenn Kot und Bauch seit Wochen nicht zur Ruhe kommen, obwohl das Futter „gut“ ist: Befunde sichten, Fett, Fasern und Protein neu einstellen, Darmaufbau in der richtigen Reihenfolge.', service: 'darm', species: ['dog', 'cat'] },
  { id: 'allergie', title: 'Juckreiz, Ohren, Pfoten – Allergie und Ausschlussdiät', text: 'Eine saubere Ausschlussdiät über 8–12 Wochen ist der einzige Weg zur Antwort. Wir wählen eine wirklich neue Proteinquelle, prüfen versteckte Proteine und halten die Ration bedarfsdeckend.', service: 'allergie', species: ['dog', 'cat'] },
  { id: 'welpe', title: 'Welpen, Kitten und Wachstum', text: 'Energie nach Wachstumskurve statt Packungsangabe, Calcium und Phosphor exakt bilanziert – besonders bei großen Rassen, wo Fehler am teuersten sind.', service: 'lebensphase', species: ['dog', 'cat'] },
  { id: 'senior', title: 'Senioren und Muskelabbau', text: 'Mehr hochwertiges Protein statt weniger, angepasste Energie, Gelenke und Niere im Blick – und ein Plan, der das Tier nicht hungern lässt.', service: 'lebensphase', species: ['dog', 'cat'] },
  { id: 'gewicht', title: 'Übergewicht und Gewichtsreduktion', text: 'Gerechnet am Idealgewicht, mit Sättigung über Fasern und Protein, ohne Mangel an Mikronährstoffen – und mit realistischem Zeitplan.', service: 'lebensphase', species: ['dog', 'cat'] },
  { id: 'barf', title: 'BARF, Teilbarf und selbst gekocht', text: 'Bedarfsdeckende Rohration oder Kochration nach NRC und FEDIAF: Fleischsorten, Innereien, Knochen oder Ersatz, Öle, Ergänzungen – mit Einkaufsliste und Wochenplan.', service: 'barf', species: ['dog', 'cat'] },
  { id: 'umstellung', title: 'Futterumstellung und Futterwahl', text: 'Welches Fertigfutter passt zu deinem Tier – und wie liest man eine Deklaration? Wir vergleichen gegen den Bedarf, nicht gegen die Werbung.', service: 'rationscheck', species: ['dog', 'cat'] },
  { id: 'verhalten', title: 'Unruhe, Angst, Reizbarkeit – Darm-Hirn-Achse', text: 'Wenn Training allein nichts bringt: Verhaltensanamnese durch den Tierpsychologen plus Prüfung der Ration auf Entzündungstreiber und Tryptophan-Versorgung.', service: 'verhalten', species: ['dog'] },
  { id: 'harn', title: 'Harnwege, Struvit und Oxalat', text: 'Flüssigkeit in den Napf bringen, Mineralstoffe und pH-relevante Bausteine einstellen – abgestimmt auf Befund und Tierarzt.', service: 'darm', species: ['cat'] },
  { id: 'niere', title: 'Niere, Leber, Bauchspeicheldrüse', text: 'Diätetische Begleitung bei chronischer Nierenerkrankung, Lebererkrankung oder Pankreatitis – nach Befund, in Abstimmung mit der tierärztlichen Behandlung.', service: 'darm', species: ['dog', 'cat'] },
];

export const method = [
  { title: 'Anamnese', text: 'Fragebogen zu Tier, Fütterung, Gesundheit und Alltag. Bei Erkrankungen bitte Befunde beilegen – Blutbild, Kotprofil, Dysbiose-Index, Ultraschall. Wir lesen sie, bevor wir reden.' },
  { title: 'Befund und Gespräch', text: 'Telefon oder Video, 30–60 Minuten. Wir trennen Ursache von Symptom, Futter von Verhalten, und legen den Weg fest: BARF, gekocht, Fertigfutter oder Kombination – das, was zu euch passt.' },
  { title: 'Plan mit Rechenweg', text: 'Schriftlicher Futterplan als PDF: Energie, Protein, Fett, Calcium/Phosphor, Spurenelemente, Vitamine gegen NRC 2006 und FEDIAF 2021 – mit Einkaufsliste, Reihenfolge, Kontrollpunkten und Abbruchkriterien. Rückfragen inklusive.' },
];

export const principles = [
  { title: 'Unabhängig', text: 'Keine eigene Futtermarke, keine Provision auf Empfehlungen im Plan. Werbepartner der Website sind gekennzeichnet und haben keinen Einfluss auf Beratungsinhalte.' },
  { title: 'Wissenschaftlich gerechnet', text: 'Bedarfswerte nach NRC 2006 und FEDIAF 2021, Lebensmitteldaten aus dem Bundeslebensmittelschlüssel 4.0. Jeder Plan zeigt den Rechenweg – du kannst ihn prüfen.' },
  { title: 'Mit dem Tierarzt, nicht gegen ihn', text: 'Ernährungsberatung ersetzt keine Diagnose. Wir arbeiten mit Befunden, stimmen uns auf Wunsch mit der Praxis ab und sagen klar, wann ein Tier zuerst untersucht gehört.' },
  { title: 'Alltagstauglich', text: 'Ein Plan, der nicht gefüttert wird, hilft keinem Tier. Deshalb Einkaufsliste, Portionierung, Vorrat, Reisen – und Varianten, wenn das Budget oder die Zeit knapp ist.' },
];

export const faqAll = [
  { q: 'Was kostet eine Ernährungsberatung für Hunde oder Katzen?', a: 'Die Erstberatung (30 Minuten) kostet 49 €, ein schriftlicher Rationscheck 69 €. Vollständige Beratungen mit Plan liegen je nach Thema bei 149 € (BARF, Lebensphase) bis 189 € (Darm, Allergie, Verhalten) – jeweils Festpreis inklusive Rückfragen. Anpassungen eines bestehenden Plans kosten 49 €.' },
  { q: 'Geht Ernährungsberatung online?', a: 'Ja, komplett: Fragebogen per E-Mail, Gespräch per Telefon oder Video, Plan als PDF. Wir beraten Halter in Deutschland, Österreich und der Schweiz. Die Terminbuchung läuft online.' },
  { q: 'Brauche ich Befunde vom Tierarzt?', a: 'Für Welpen, BARF-Pläne und Futterumstellungen nicht. Bei Durchfall, Allergieverdacht, Niere, Leber oder Bauchspeicheldrüse ja – Blutbild, Kotprofil oder Dysbiose-Index machen den Plan erst sicher. Fehlen sie, sagen wir dir, welche Untersuchung sinnvoll ist, bevor Geld in einen Plan fließt.' },
  { q: 'Was unterscheidet Ernährungsberatung vom Tierarztbesuch?', a: 'Der Tierarzt diagnostiziert und behandelt. Wir berechnen und begleiten die Fütterung – oft genau der Teil, für den in der Praxis die Zeit fehlt. Beides gehört zusammen: Wir arbeiten mit Befunden und stimmen uns auf Wunsch mit der Praxis ab.' },
  { q: 'Beratet ihr auch Katzen?', a: 'Ja. Katzen haben eigene Bedarfswerte (Taurin, Arachidonsäure, Vitamin A, höherer Proteinbedarf) und eigene Themen – Harnwege, Nieren, Übergewicht, Trinkmenge. Unsere Pläne werden für Katzen nach den Katzenwerten von NRC und FEDIAF gerechnet, nicht vom Hund abgeleitet.' },
  { q: 'BARF oder Fertigfutter – was empfehlt ihr?', a: 'Weder noch pauschal. Wir rechnen den Weg, der zu Tier, Halter und Alltag passt: Rohfütterung, Kochration, hochwertiges Fertigfutter oder eine Kombination. Entscheidend ist, dass der Bedarf gedeckt ist – nicht das Konzept.' },
  { q: 'Wie schnell bekomme ich den Plan?', a: 'Rationscheck in 5 Werktagen, Futterpläne in 7 Werktagen, Darm- und Verhaltenspläne in 7–10 Werktagen nach dem Gespräch. Erstberatungstermine gibt es meist innerhalb einer Woche.' },
  { q: 'Woher weiß ich, dass die Empfehlung unabhängig ist?', a: 'Wir haben keine eigene Futtermarke und bekommen keine Provision für Produkte im Plan. Der Rechenweg steht in jedem Plan, die Bedarfswerte sind öffentlich (NRC, FEDIAF) – du kannst jede Zahl nachprüfen, auch mit unseren kostenlosen Rechnern.' },
];

export const faqDog = [
  { q: 'Wie viel sollte mein Hund fressen?', a: 'Das hängt von Gewicht, Alter, Aktivität, Rasse-Stoffwechsel und Kastration ab – nicht von der Packungsangabe. Für eine erste Zahl nutze unseren Energierechner (NRC/FEDIAF); für Welpen, Senioren oder bei Übergewicht rechnen wir individuell.' },
  { q: 'Mein Hund hat ständig Durchfall – kann Ernährungsberatung helfen?', a: 'Oft ja, aber erst nach Ausschluss von Parasiten, Infektionen und organischen Ursachen beim Tierarzt. Danach prüfen wir Fett, Fasern, Proteinquelle, Fütterungsrhythmus und Ergänzungen und bauen das Mikrobiom gezielt auf. Das ist Joes Schwerpunkt.' },
  { q: 'Ist BARF für jeden Hund geeignet?', a: 'Nicht für jeden Halter, aber für fast jeden gesunden Hund – wenn die Ration gerechnet ist. Bei Pankreatitis, Niereninsuffizienz oder Immunschwäche braucht es Anpassungen oder eine Kochration. Das klären wir vor dem Plan.' },
  { q: 'Große Rasse, Welpe – worauf muss ich achten?', a: 'Auf Energie und Calcium. Zu viel Energie lässt große Welpen zu schnell wachsen, zu viel oder zu wenig Calcium schadet dem Skelett – der junge Körper kann Calcium nicht wegregulieren. Wir rechnen die Ration auf die Wachstumskurve und das erwartete Endgewicht.' },
];

export const faqCat = [
  { q: 'Warum braucht meine Katze anderes Futter als ein Hund?', a: 'Katzen sind strikte Fleischfresser: Sie brauchen Taurin, Arachidonsäure und fertiges Vitamin A aus tierischen Quellen, deutlich mehr Protein und können Kohlenhydrate nur begrenzt verwerten. Hundefutter oder hundebasierte Rechnungen führen bei Katzen zu Mangel.' },
  { q: 'Meine Katze trinkt zu wenig – was tun?', a: 'Flüssigkeit gehört in den Napf: Nassfutter, Rohration oder Kochration statt Trockenfutter, dazu Wasser über Brühe oder Futter. Das ist der wichtigste Hebel gegen Harnkristalle und für die Nieren – und der erste Punkt in jeder Katzenberatung.' },
  { q: 'Kann man Katzen barfen?', a: 'Ja, mit einer gerechneten Ration inklusive Taurin, Calcium, Jod, Vitamin D und E. Katzen stellen sich oft schwer um – wir planen die Umstellung in kleinen Schritten und mit Alternativen, wenn die Katze streikt.' },
  { q: 'Niereninsuffizienz (CNI) – was darf meine Katze fressen?', a: 'Phosphor begrenzen, Protein hochwertig und bedarfsgerecht (nicht pauschal reduzieren), viel Flüssigkeit, Kalium und B-Vitamine im Blick. Der Plan richtet sich nach IRIS-Stadium und Blutwerten und wird mit der Tierarztpraxis abgestimmt.' },
];
