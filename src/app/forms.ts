import type { PlanSection } from './types';
import { uid } from './types';

/** Anamnese-Fragebogen – Gruppen und Felder; Antworten landen als Text in case.anamnesis[key] */
export interface Q { key: string; label: string; type?: 'text' | 'long' | 'select' | 'yesno'; options?: string[]; hint?: string; only?: ('dog' | 'cat')[] }
export interface QGroup { title: string; questions: Q[] }

export const anamnesis: QGroup[] = [
  { title: 'Anliegen', questions: [
    { key: 'anliegen', label: 'Warum meldet sich der Halter? (in seinen Worten)', type: 'long' },
    { key: 'seit', label: 'Seit wann besteht das Problem?' },
    { key: 'bisher', label: 'Was wurde bisher versucht? (Futterwechsel, Probiotika, Diäten, Medikamente)', type: 'long' },
    { key: 'tierarzt', label: 'Tierärztliche Diagnosen / Befunde vorhanden?', type: 'long' },
  ]},
  { title: 'Fütterung', questions: [
    { key: 'futterart', label: 'Fütterungsart', type: 'select', options: ['Trockenfutter', 'Nassfutter', 'BARF', 'Selbst gekocht', 'Gemischt'] },
    { key: 'futter', label: 'Produkte / Zusammensetzung der Ration (so genau wie möglich)', type: 'long' },
    { key: 'menge', label: 'Menge pro Tag und Anzahl Mahlzeiten' },
    { key: 'snacks', label: 'Leckerli, Kauartikel, Tischreste – was, wie oft?', type: 'long', hint: 'Dauer-Snacken schaltet den MMC ab (Folge #67)' },
    { key: 'ergaenzung', label: 'Ergänzungen / Supplemente / Öle', type: 'long' },
    { key: 'wechsel', label: 'Letzter Futterwechsel – wann, wie schnell?' },
    { key: 'wasser', label: 'Trinkverhalten' },
  ]},
  { title: 'Verdauung', questions: [
    { key: 'kot', label: 'Kotkonsistenz (hart / geformt / weich / breiig / wässrig) und Wechsel', type: 'long' },
    { key: 'kotzeit', label: 'Wann treten Durchfälle auf? (Stunden nach dem Fressen, nachts?)', hint: 'BAM: 1–4 h nach dem Fressen, oft nachts (Folge #68)' },
    { key: 'kotfarbe', label: 'Farbe, Schleim, Blut, Geruch' },
    { key: 'blaehungen', label: 'Blähungen, Bauchgrummeln, Aufstoßen, Reflux', type: 'long' },
    { key: 'after', label: 'After gerötet, Schlittenfahren, Lecken an der Schwanzwurzel?', type: 'yesno' },
    { key: 'erbrechen', label: 'Erbrechen – wann, wie oft, Aussehen' },
    { key: 'gewicht', label: 'Gewichtsverlauf (trotz Appetit abnehmend?)' },
    { key: 'ballaststoffe', label: 'Verschlechterung, wenn Ballaststoffe gegeben werden?', type: 'yesno', hint: 'Hinweis auf gereizte Schleimhaut (Folge #82)' },
  ]},
  { title: 'Haut & Allergie', questions: [
    { key: 'juckreiz', label: 'Juckreiz, Pfotenlecken, Ohren, Hautstellen', type: 'long' },
    { key: 'saison', label: 'Saisonal oder ganzjährig?', type: 'select', options: ['ganzjährig', 'saisonal', 'unklar'] },
    { key: 'ausschluss', label: 'Ausschlussdiät schon gemacht? Womit, wie lange, Provokation?', type: 'long' },
    { key: 'fell', label: 'Fellqualität (stumpf, Rotstich, Haarausfall)' },
  ]},
  { title: 'Verhalten & Alltag', questions: [
    { key: 'verhalten', label: 'Verhaltensauffälligkeiten (Unruhe, Angst, Reizbarkeit, Rückzug) – seit wann?', type: 'long', hint: 'Darm-Hirn-Achse (Folge #70)' },
    { key: 'stress', label: 'Stressfaktoren im Alltag (Umzug, Familie, Arbeit, andere Tiere)', type: 'long' },
    { key: 'bewegung', label: 'Bewegung / Auslastung pro Tag' },
    { key: 'schlaf', label: 'Schlaf, nächtliche Unruhe, nachts raus?' },
    { key: 'herkunft', label: 'Herkunft (Züchter, Tierschutz, Ausland), Aufzucht, Kaiserschnitt?', type: 'long' },
  ]},
  { title: 'Medizin', questions: [
    { key: 'medikamente', label: 'Aktuelle Medikamente (inkl. Säureblocker, Kortison, Apoquel/Cytopoint)', type: 'long' },
    { key: 'antibiotika', label: 'Antibiotika / Entwurmung / Impfungen in den letzten 12 Monaten', type: 'long' },
    { key: 'op', label: 'Operationen, Kastration (wann)' },
    { key: 'sonstiges', label: 'Sonstiges, was wichtig sein könnte', type: 'long' },
  ]},
];

/** Standard-Befundwerte je Art, damit beim Erfassen nichts vergessen wird */
export const findingTemplates: Record<'kot' | 'blut', { key: string; label: string; unit?: string; ref?: string }[]> = {
  kot: [
    { key: 'dysbiose', label: 'Dysbiose-Index', ref: '< 0 normal' },
    { key: 'zonulin', label: 'Zonulin', unit: 'ng/ml', ref: 'Ziel < 150' },
    { key: 'calprotectin', label: 'Calprotectin', unit: 'µg/g' },
    { key: 'siga', label: 'sekretorisches IgA', unit: 'µg/g' },
    { key: 'gallensaeuren', label: 'Gallensäuren gesamt', unit: 'µmol/g' },
    { key: 'elastase', label: 'Pankreas-Elastase', unit: 'µg/g', ref: '> 10' },
    { key: 'hefen', label: 'Hefen / Pilze' },
    { key: 'pathogene', label: 'Pathogene Keime (Clostridien, E. coli hämolys.)' },
    { key: 'parasiten', label: 'Parasiten / Giardien' },
    { key: 'ph', label: 'pH-Wert' },
  ],
  blut: [
    { key: 'b12', label: 'Cobalamin (B12)', unit: 'ng/l', ref: 'niedrig bei SIBO' },
    { key: 'folat', label: 'Folsäure', unit: 'µg/l', ref: 'erhöht bei SIBO' },
    { key: 'crp', label: 'CRP', unit: 'mg/l' },
    { key: 'cpli', label: 'cPLI / fPLI', unit: 'µg/l' },
    { key: 'tli', label: 'TLI', unit: 'µg/l' },
    { key: 'gallensaeuren_serum', label: 'Gallensäuren Serum (prä/post)', unit: 'µmol/l' },
    { key: 't4', label: 'T4 / fT4' },
    { key: 'tsh', label: 'TSH' },
    { key: 'albumin', label: 'Albumin', unit: 'g/l' },
    { key: 'fettsaeuren', label: 'Fettsäurestatus (Ω3:Ω6)' },
    { key: 'zink', label: 'Zink', unit: 'µmol/l' },
    { key: 'vitd', label: 'Vitamin D (25-OH)', unit: 'ng/ml' },
  ],
};

/** Planvorlagen – Abschnitte sind Startpunkte, kein Automatismus */
const S = (title: string, body: string): PlanSection => ({ id: uid(), title, body });
export const planTemplates: Record<string, { label: string; title: string; sections: () => PlanSection[] }> = {
  darm: { label: 'Darmaufbau (4 Phasen, Folge #82)', title: 'Darmaufbau-Plan', sections: () => [
    S('Ausgangslage', 'Was wir gesehen haben (Anamnese, Befunde) und was das für den Darm bedeutet – in zwei, drei Sätzen für den Halter.'),
    S('Phase 1 – Entlastung (Tag 1–5)', 'Brühe (selbst gekocht) mit Leinsamengel oder fein gemahlenem Leinsamenmehl, dazu Apfelpektin (geriebener Apfel). Kleine Portionen, 4–5× täglich, wenig Fett.\n\nMengen: …'),
    S('Phase 2 – Stabilisierung (Tag 7–14)', 'Leicht verdauliches Protein (Geflügel), milde Kohlenhydrate (Kartoffel/Reis vom Vortag). Akazienfaser ab Messerspitze, über die Tage steigern.\n\nMengen: …'),
    S('Phase 3 – Refeeding (ca. 7 Tage)', 'Gewohnte Ballaststoffe zurück, Start mit 10–20 % der Zielmenge, nur steigern, wenn gut vertragen.'),
    S('Phase 4 – Vollration', 'Zielration (siehe Energiebedarf). Kauartikel erst jetzt, leicht verdauliche zuerst. Omega-3 begleitend, Vitamin E geschützt.'),
    S('Kontrollpunkte', 'Woche 2: Kotkonsistenz, Nachtruhe. Woche 6–8: Kotprofil wiederholen (Zonulin, Dysbiose-Index). Abbruchkriterien: Blut im Kot, Gewichtsverlust, Apathie → Praxis.'),
    S('Was nicht', 'Kein Futterwechsel parallel. Keine Probiotika vor Phase 2. Keine Flohsamenschalen in Phase 1.'),
  ]},
  sibo: { label: 'SIBO / BAM (Folgen #67, #68)', title: 'Dünndarm-Plan (SIBO/BAM)', sections: () => [
    S('Ausgangslage', 'Befundlage: B12 / Folsäure / CRP / Gallensäuren – was spricht für SIBO, was für BAM?'),
    S('Keimkontrolle', 'Nur in Absprache mit der Tierärztin: … (Metronidazol / pflanzlich). Danach pflanzliche Weiterführung: …'),
    S('Fütterung', 'Fettarm, hochverdaulich: Huhn/Pute/Kaninchen/Pferd gekocht. Kartoffel oder Reis gekocht und über Nacht abgekühlt (resistente Stärke). Wenig Rohfaser. 3–4 kleine Mahlzeiten, keine Snacks dazwischen (MMC!).'),
    S('Ergänzungen', 'Vitamin B12 (Dosierung mit Tierärztin), Probiotika erst nach Keimkontrolle (E. faecium, später Bifido), Lachsöl tropfenweise.'),
    S('Bei BAM zusätzlich', 'Gallensäurebinder nur tierärztlich: 30–60 min vor dem Fressen, 1–4 h Abstand zu Medikamenten. Lösliche Fasern, kleine Mahlzeiten, mäßig Fett.'),
    S('Zeitplan & Kontrolle', 'Tag 1–3 Besserung, Tag 4–7 Konsistenz, Woche 4–10 Mikrobiom. Realistisch 3–6 Monate. Kontrolle B12/Folat nach 8 Wochen.'),
  ]},
  allergie: { label: 'Ausschlussdiät (Folge #98)', title: 'Ausschlussdiät-Plan', sections: () => [
    S('Protokoll', 'Alles, was das Tier je gefressen hat (inkl. Kauartikel, Leckerli, Medikamente mit Aroma): …'),
    S('Gewählte Proteinquelle', 'Novel Protein: … – Begründung. Alternativ Hydrolysat: … (Hinweis Fellfarbe bei dunklen Hunden).'),
    S('Ration (8 Wochen)', 'Bedarfsdeckende Monoprotein-Ration: … Mengen siehe Energiebedarf. Calcium: … Öl: … Keine pflanzlichen Proteine (Erbse, Kartoffelprotein, Soja).'),
    S('Regeln', 'Kein Krümel vom Hochstuhl. Kauartikel nur aus derselben Tierart. Medikamente prüfen.'),
    S('Provokation', 'Nach Woche 8: altes Futter 1–2 Wochen zurück. Reaktion = Beweis. Dann schrittweise Testen weiterer Proteine, je 2 Wochen.'),
    S('Parallel', 'Kotprofil – Dysbiose als Boden der Allergie? Falls ja: Darmaufbau kombinieren.'),
  ]},
  barf: { label: 'BARF / Kochration (Sabine)', title: 'Rationsplan', sections: () => [
    S('Zielwerte', 'Energie (siehe Rechner), Protein, Fett, Ca:P 1,2–1,5 : 1, Jod mit deklarierter Quelle.'),
    S('Wochenration', 'Muskelfleisch … g, Innereien … g (Leber max. …), Knochen/RFK … g oder Calciumersatz … g, Gemüse/Obst … g, Öle … ml, Ergänzungen …'),
    S('Tagesaufteilung', '… Mahlzeiten, Portionsgrößen, Einfrier- und Auftauplan.'),
    S('Einkaufsliste', '…'),
    S('Hygiene', 'Im Kühlschrank auftauen, eigenes Brett, Napf heiß spülen, Hände waschen.'),
    S('Kontrolle', 'Gewicht wöchentlich, Kot, Fell. Blutbild inkl. Schilddrüse nach 3 Monaten.'),
  ]},
  lebensphase: { label: 'Lebensphase (Welpe/Senior/Zucht)', title: 'Futterplan nach Lebensphase', sections: () => [
    S('Energie & Wachstum', 'Bedarf nach FEDIAF-Wachstumsformel (siehe Rechner), schlank halten, wöchentlich wiegen.'),
    S('Calcium & Phosphor', 'Menge je 1.000 kcal zuerst, dann Verhältnis (Folge #104): …'),
    S('Umsetzung mit vorhandenem Futter', '…'),
    S('Anpassungspunkte', 'Alle 4 Wochen Menge neu berechnen; Anpassung im Wachstum inklusive.'),
  ]},
  frei: { label: 'Leer (frei schreiben)', title: 'Plan', sections: () => [S('Ausgangslage', ''), S('Empfehlung', ''), S('Kontrolle', '')] },
};
