/**
 * Darm-Kompass – Querschnitt aus den Napfgespräche-Folgen:
 * typische Darmprobleme bei Hund und Katze, ihre Anzeichen, mögliche Folgeerkrankungen
 * und die Folgen, in denen Joe und Sabine das Thema besprechen.
 * Keine Diagnose – eine Orientierung, welche Folge weiterhilft und wann Tierarzt/Beratung nötig ist.
 */

export type Species = 'dog' | 'cat' | 'both';

export interface Symptom { id: string; label: string; short: string; species: Species; redFlag?: boolean }
export interface Consequence { id: string; label: string; text: string; episodes: number[] }
export interface Condition {
  id: string; title: string; species: Species; summary: string;
  signs: string[];          // Symptom-IDs
  consequences: string[];   // Consequence-IDs
  episodes: number[];
  tip: string;              // was die Folgen als ersten Schritt empfehlen
}

export const symptoms: Symptom[] = [
  { id: 'durchfall-akut', label: 'Plötzlicher Durchfall (seit 1–2 Tagen)', species: 'both', short: 'plötzlichem Durchfall' },
  { id: 'durchfall-chronisch', label: 'Wiederkehrender oder chronischer Durchfall (über 2 Wochen)', species: 'both', short: 'chronischem Durchfall' },
  { id: 'durchfall-explosiv', label: 'Explosiver, wässriger Durchfall – oft morgens oder nachts', species: 'dog', short: 'explosivem Durchfall' },
  { id: 'schleim-blut', label: 'Schleim oder Blut im Kot', species: 'both', short: 'Schleim oder Blut im Kot', redFlag: true },
  { id: 'kotfarbe', label: 'Auffällige Kotfarbe (gelb, grau, schwarz, grünlich)', species: 'both', short: 'auffälliger Kotfarbe' },
  { id: 'fettkot', label: 'Voluminöser, heller, fettig-glänzender Kot', species: 'dog', short: 'fettigem, hellem Kot' },
  { id: 'blaehungen', label: 'Blähungen, Bauchgrummeln, aufgeblähter Bauch', species: 'both', short: 'Blähungen' },
  { id: 'erbrechen', label: 'Erbrechen', species: 'both', short: 'Erbrechen' },
  { id: 'gras-sodbrennen', label: 'Gras fressen, Schmatzen, Leerschlucken, Aufstoßen', species: 'dog', short: 'Grasfressen und Schmatzen' },
  { id: 'analdruesen', label: 'Schlittenfahren, Lecken am After, fischiger Geruch', species: 'dog', short: 'Schlittenfahren' },
  { id: 'juckreiz', label: 'Juckreiz, Pfotenlecken, Ohrenentzündungen', species: 'both', short: 'Juckreiz' },
  { id: 'fell', label: 'Stumpfes Fell, Schuppen, Haarausfall', species: 'both', short: 'stumpfem Fell' },
  { id: 'gewicht-minus', label: 'Gewichtsverlust trotz normalem oder großem Appetit', species: 'both', short: 'Gewichtsverlust' },
  { id: 'heisshunger', label: 'Heißhunger, Kotfressen', species: 'dog', short: 'Heißhunger' },
  { id: 'uebergewicht', label: 'Übergewicht, nimmt leicht zu', species: 'both', short: 'Übergewicht' },
  { id: 'verhalten', label: 'Unruhe, Ängstlichkeit, zwanghaftes Lecken oder Beißen', species: 'both', short: 'auffälligem Verhalten' },
  { id: 'muedigkeit', label: 'Müdigkeit, Infektanfälligkeit, schlechte Wundheilung', species: 'both', short: 'Müdigkeit und Infektanfälligkeit' },
  { id: 'appetit-minus', label: 'Frisst seit über 24 Stunden nicht', species: 'cat', short: 'Fressverweigerung', redFlag: true },
  { id: 'speicheln', label: 'Speicheln, Mundgeruch, Zahnprobleme', species: 'both', short: 'Speicheln und Mundgeruch' },
  { id: 'welpe', label: 'Welpe, Kitten oder Senior', species: 'both', short: 'jungem oder hohem Alter' },
];

export const consequences: Consequence[] = [
  { id: 'allergie', label: 'Allergien & atopische Dermatitis', text: 'Eine durchlässige Darmschleimhaut lässt unverdaute Eiweiße ins Blut – das Immunsystem reagiert, oft an Haut und Ohren.', episodes: [5, 98, 99, 24, 25, 44] },
  { id: 'mangel', label: 'Nährstoffmängel', text: 'Entzündete Schleimhaut und gestörte Flora nehmen Vitamin B12, Zink und fettlösliche Vitamine schlecht auf – trotz gutem Futter.', episodes: [55, 60, 61, 51] },
  { id: 'immun', label: 'Immunschwäche & Infektanfälligkeit', text: 'Rund 70 % des Immunsystems sitzen im Darm. Dysbiose schwächt die Abwehr, Infekte halten länger an.', episodes: [77, 108, 42] },
  { id: 'verhalten', label: 'Verhaltensauffälligkeiten (Darm-Hirn-Achse)', text: 'Entzündungsbotenstoffe und fehlende Mikrobiom-Metabolite beeinflussen Nerven und Stimmung – Unruhe, Angst, Zwangslecken.', episodes: [70, 10] },
  { id: 'leber', label: 'Leber- & Nierenbelastung', text: 'Giftstoffe aus einem gestörten Darm müssen Leber und Nieren entsorgen; bei Katzen droht bei Fressverweigerung die Leberverfettung.', episodes: [28, 89, 90, 59, 87] },
  { id: 'diabetes', label: 'Diabetes & Stoffwechsel', text: 'Übergewicht, Pankreasentzündung und Dysbiose erhöhen das Diabetesrisiko – besonders bei Katzen.', episodes: [56, 57, 7, 8] },
  { id: 'gelenke', label: 'Chronische Entzündung & Gelenke', text: 'Stille Entzündung aus dem Darm belastet Gelenke und Knorpel zusätzlich zum Verschleiß.', episodes: [106] },
  { id: 'haut', label: 'Haut- & Fellprobleme', text: 'Fehlende Fettsäuren und Proteinmangel durch schlechte Verdauung zeigen sich zuerst im Fell.', episodes: [86, 42, 105] },
  { id: 'zaehne', label: 'Zahn- & Maulgesundheit', text: 'Maulflora und Darmflora hängen zusammen – Mundgeruch ist oft ein Verdauungsthema.', episodes: [79, 109] },
];

export const conditions: Condition[] = [
  {
    id: 'akut', title: 'Akuter Durchfall', species: 'both',
    summary: 'Futterwechsel, Fremdkörper, Infekt oder Stress – meist selbstlimitierend, aber mit klaren Grenzen: Blut, Apathie, Welpe oder länger als 48 Stunden gehören in die Praxis.',
    signs: ['durchfall-akut', 'erbrechen', 'kotfarbe'], consequences: ['mangel'], episodes: [71, 75, 84, 85],
    tip: 'Kurz schonen, viel Wasser, dann leicht verdauliche Schonkost – und den Kot beobachten (Farbe, Konsistenz, Schleim).',
  },
  {
    id: 'dysbiose', title: 'Dysbiose – gestörtes Mikrobiom', species: 'both',
    summary: 'Nach Antibiotika, Entwurmung, Stress oder dauerhaft ungeeignetem Futter kippt das Gleichgewicht der Darmflora. Folge: wechselnder Kot, Blähungen, Fellprobleme.',
    signs: ['durchfall-chronisch', 'blaehungen', 'fell', 'kotfarbe', 'muedigkeit'], consequences: ['immun', 'allergie', 'mangel', 'haut'], episodes: [6, 7, 8, 102, 81, 72],
    tip: 'Nicht blind Probiotika kaufen: Der Dysbiose-Index wird oft falsch verstanden. Erst Ursache und Futter prüfen, dann gezielt Ballaststoffe und Pro-/Präbiotika.',
  },
  {
    id: 'sibo', title: 'SIBO & BAM – Dünndarmfehlbesiedlung und Gallensäuremalabsorption', species: 'dog',
    summary: 'Bakterien wandern in den Dünndarm, Gallensäuren werden nicht rückresorbiert: explosiver Durchfall, Heißhunger bei Gewichtsverlust – „trotz gutem Futter“.',
    signs: ['durchfall-explosiv', 'blaehungen', 'heisshunger', 'gewicht-minus', 'verhalten'], consequences: ['mangel', 'verhalten', 'immun'], episodes: [67, 68, 70],
    tip: 'Darmsanierung allein reicht hier nicht. B12-Status prüfen, Fett in der Ration anpassen, Gallensäurebinder nur mit fachlicher Begleitung.',
  },
  {
    id: 'leakygut', title: 'Leaky Gut – durchlässige Darmschleimhaut', species: 'both',
    summary: 'Die Schleimhaut ist das vergessene Organ: Wird sie durchlässig (Zonulin), gelangen Bakterienbestandteile und Nahrungseiweiße in den Körper – Entzündung, Allergie, Autoimmunreaktionen.',
    signs: ['durchfall-chronisch', 'juckreiz', 'fell', 'muedigkeit', 'verhalten'], consequences: ['allergie', 'immun', 'verhalten', 'gelenke'], episodes: [9, 82, 83, 17],
    tip: 'Schleimhaut braucht Zeit zur Regeneration: Reizstoffe raus, Glutamin-/Ballaststoffquellen, Huminsäure – und Geduld (Folge #66: „Heilung ist kein Notfallknopf“).',
  },
  {
    id: 'allergie', title: 'Futtermittelallergie & -unverträglichkeit', species: 'both',
    summary: 'Juckreiz, Ohren, weicher Kot – und „hypoallergenes“ Futter hilft nicht, weil versteckte Proteine drin stecken. Die saubere Ausschlussdiät ist der einzige Weg zur Antwort.',
    signs: ['juckreiz', 'durchfall-chronisch', 'fell', 'erbrechen'], consequences: ['allergie', 'haut'], episodes: [5, 98, 99, 24, 25, 44],
    tip: 'Monoprotein mit einer neuen Tierart, 8 Wochen konsequent, keine Leckerlis – dann Provokation. Apoquel & Co. lindern, lösen aber nicht die Ursache.',
  },
  {
    id: 'parasiten', title: 'Giardien & Parasiten', species: 'both',
    summary: 'Vor allem bei Welpen und aus dem Auslandstierschutz: wechselnder, schleimiger Durchfall, Blähungen, Wachstumsknick. Kotscreening über drei Tage bringt Klarheit.',
    signs: ['durchfall-chronisch', 'schleim-blut', 'blaehungen', 'welpe', 'gewicht-minus'], consequences: ['mangel', 'immun'], episodes: [15, 17],
    tip: 'Behandlung plus Hygiene (Decken, Näpfe, Fell) – und danach die Darmflora wieder aufbauen, sonst kommt der Durchfall zurück.',
  },
  {
    id: 'pankreas', title: 'Bauchspeicheldrüse: Pankreatitis & EPI', species: 'dog',
    summary: 'Entzündung (Pankreatitis) oder Enzymmangel (EPI): fettiger heller Kot, Heißhunger mit Abmagerung, Erbrechen und Bauchschmerz. Fettgehalt der Ration ist der Schlüssel.',
    signs: ['fettkot', 'heisshunger', 'gewicht-minus', 'erbrechen', 'kotfarbe'], consequences: ['diabetes', 'mangel'], episodes: [55, 58, 57],
    tip: 'Fettarm, hochverdaulich, mehrere kleine Mahlzeiten; bei EPI Enzyme zu jeder Mahlzeit. Keine fetten Leckerlis oder Knochen.',
  },
  {
    id: 'reflux', title: 'Sodbrennen & Reflux', species: 'dog',
    summary: 'Gras fressen, nächtliches Schmatzen, Leerschlucken, Aufstoßen: Magensäure zur falschen Zeit – oft durch lange Fütterungspausen oder zu fettes Futter.',
    signs: ['gras-sodbrennen', 'erbrechen', 'speicheln'], consequences: ['zaehne'], episodes: [23, 58],
    tip: 'Mahlzeiten aufteilen, späte kleine Abendmahlzeit, Fett reduzieren – und abklären, ob Magen oder Bauchspeicheldrüse dahinterstecken.',
  },
  {
    id: 'analdruesen', title: 'Analdrüsenprobleme', species: 'dog',
    summary: 'Die Analdrüse ist ein Kommunikationsorgan – sie entleert sich nur bei fester Kotkonsistenz. Dauerhaft weicher Kot führt zu Verstopfung, Entzündung, Abszess.',
    signs: ['analdruesen', 'durchfall-chronisch', 'juckreiz'], consequences: ['allergie'], episodes: [80, 81, 85],
    tip: 'Kot formen statt Drüse ausdrücken: Ballaststoffe (Flohsamen, Leinsamen) und Ursache des weichen Kots finden – häufig eine Unverträglichkeit.',
  },
  {
    id: 'darm-hirn', title: 'Darm-Hirn-Achse: Wenn der Bauch den Kopf steuert', species: 'both',
    summary: 'Unruhe, Ängstlichkeit, zwanghaftes Lecken – nicht immer Erziehung. Darmentzündung, SIBO und fehlende Metabolite beeinflussen Nervensystem und Verhalten; Epigenetik erklärt, warum früh gefütterte Fehler lange wirken.',
    signs: ['verhalten', 'blaehungen', 'durchfall-chronisch', 'juckreiz'], consequences: ['verhalten', 'immun'], episodes: [70, 10, 68],
    tip: 'Erst Versorgung, dann Gehorsam: Darm sanieren, Entzündung senken – und das Verhalten in 130-Tage-Fenstern beobachten.',
  },
  {
    id: 'adipositas', title: 'Übergewicht & Mikrobiom', species: 'both',
    summary: 'Ein „dickes“ Mikrobiom holt mehr Energie aus demselben Futter. Übergewicht treibt Entzündung, Diabetes und Gelenkverschleiß – ein Kreislauf.',
    signs: ['uebergewicht', 'muedigkeit', 'fell'], consequences: ['diabetes', 'gelenke', 'leber'], episodes: [7, 8, 56, 57, 106],
    tip: 'Ration auf Idealgewicht berechnen (Rechner), Ballaststoffe erhöhen, Bewegung – Pro- und Präbiotika unterstützen die Umstellung.',
  },
  {
    id: 'katze', title: 'Katze: Durchfall, Fütterungsfehler & Leberverfettung', species: 'cat',
    summary: 'Katzen sind reine Fleischfresser mit sensibler Verdauung: Kohlenhydratreiches Futter, zu wenig Flüssigkeit und Fütterungsfehler führen zu Durchfall, Nierenbelastung – und bei Fressverweigerung zur gefährlichen hepatischen Lipidose.',
    signs: ['durchfall-chronisch', 'schleim-blut', 'appetit-minus', 'speicheln', 'erbrechen', 'uebergewicht'], consequences: ['leber', 'diabetes', 'mangel'], episodes: [75, 76, 61, 89, 90, 87, 20],
    tip: 'Frisst die Katze länger als 24 Stunden nicht: sofort zum Tierarzt. Sonst: Feuchtfutter oder bilanzierte „Beuteküche“, wenig Kohlenhydrate, Flüssigkeit.',
  },
];

export const episodes: Record<number, { t: string; l: string }> = {
  5: { t: "Gänsebraten für den Hund? Ausschlussdiäten und wie es richtig geht!", l: "https://napfgespraeche.podigee.io/5-5-gansebraten-fur-den-hund-ausschlussdiaten-und-wie-es-richtig-geht" },
  6: { t: "Das Mikrobiom des Hundes von Schnauze bis Pfote Teil 1 v. 3", l: "https://napfgespraeche.podigee.io/6-6-das-mikrobiom-des-hundes-von-schnauze-bis-pfote-teil-1-v-3" },
  7: { t: "Das Mikrobiom des Hundes von Schnauze bis Pfote Teil 2 v.3", l: "https://napfgespraeche.podigee.io/7-7-das-mikrobiom-des-hundes-von-schnauze-bis-pfote-teil-2-v-3" },
  8: { t: "Das Mikrobiom des Hundes von Schnauze bis Pfote Teil 3 v.3", l: "https://napfgespraeche.podigee.io/8-8-das-mikrobiom-des-hundes-von-schnauze-bis-pfote-teil-3-v-3" },
  9: { t: "Das Leaky Gut Syndrom beim Hund - Wenn der Darm löchrig wird", l: "https://napfgespraeche.podigee.io/9-9-das-leaky-gut-syndrom-beim-hund-wenn-der-darm-lochrig-wird" },
  10: { t: "Zwanghaftes lecken, kratzen und beißen beim Hund. Was steckt dahinter und was du dagegen tun kannst.", l: "https://napfgespraeche.podigee.io/10-10-zwanghaftes-lecken-kratzen-und-beissen-beim-hund-was-steckt-dahinter-und-was-du-dagegen-tun-kannst" },
  15: { t: "Giardien beim Hund: Diagnose, Behandlung und Prävention", l: "https://napfgespraeche.podigee.io/15-15-giardien-beim-hund-diagnose-behandlung-und-pravention" },
  17: { t: "Kotscreening beim Hund und was jetzt zu tun ist - Welche Wirkung hat Huminsäure auf das Zonulin?", l: "https://napfgespraeche.podigee.io/17-17-kotscreening-beim-hund-und-was-jetzt-zu-tun-ist-welche-wirkung-hat-huminsaure-auf-das-zonulin" },
  23: { t: "Sodbrennen beim Hund:  Gras fressen, schmatzen, rülpsen, aufstossen. Was tun fragt die Petcasthörerin Vera Kleinert", l: "https://napfgespraeche.podigee.io/23-23-sodbrennen-beim-hund-gras-fressen-schmatzen-rulpsen-aufstossen-was-tun-fragt-die-petcasthorerin-vera-kleinert" },
  24: { t: "Apoquel und die Nebenwirkungen: Alternativen zur Linderung von Allergien bei Hunden mit Studiogast Jani(ka) Henze - TFA und Marktleitung Futterhaus Falkensee", l: "https://napfgespraeche.podigee.io/24-24-apoquel-und-die-nebenwirkungen-alternativen-zur-linderung-von-allergien-bei-hunden-mit-studiogast-jani-ka-henze-tfa-und-marktleitung-futterhaus-falkensee" },
  25: { t: "Atopica, Apoquel, Cytpopoint und der Einfluss von Ernährung und alternativen Supplementen auf die Hautgesundheit", l: "https://napfgespraeche.podigee.io/25-25-atopica-apoquel-cytpopoint-und-der-einfluss-von-ernahrung-und-alternativen-supplementen-auf-die-hautgesundheit" },
  42: { t: "Darm, Haut und Auge pflegen - Mit Interviewgast Tierärztin Stefanie Krukemeyer von Canina Pharma", l: "https://napfgespraeche.podigee.io/42-42-darm-haut-und-auge-pflegen-mit-interviewgast-tierarztin-stefanie-krukemeyer-von-canina-pharma" },
  44: { t: "Allergietabletten für Hunde", l: "https://napfgespraeche.podigee.io/44-44-allergietabletten-fur-hunde" },
  55: { t: "Die Bauchspeicheldrüse des Hundes verstehen", l: "https://napfgespraeche.podigee.io/55-55-die-bauchspeicheldruse-des-hundes-verstehen" },
  56: { t: "Diabetes mellitus bei Hunden und Katzen", l: "https://napfgespraeche.podigee.io/56-56-diabetes-mellitus-bei-hunden-und-katzen" },
  57: { t: "Diabetes Mellitus - Ernährung von Hunden und Katzen", l: "https://napfgespraeche.podigee.io/57-57-diabetes-mellitus-ernahrung-von-hunden-und-katzen" },
  58: { t: "FAQ der meistgestellten Fragen zu den letzten Sendungen", l: "https://napfgespraeche.podigee.io/58-58-faq-der-meistgestellten-fragen-zu-den-letzten-sendungen" },
  59: { t: "Ernährung des Hundes und der Katze bei Nierenentzündung und Insuffizienz", l: "https://napfgespraeche.podigee.io/59-59-ernahrung-des-hundes-und-der-katze-bei-nierenentzundung-und-insuffizienz" },
  61: { t: "Fütterungsfehler bei der Katze", l: "https://napfgespraeche.podigee.io/61-61-futterungsfehler-bei-der-katze" },
  67: { t: "Wenn Darmsanierung nicht reicht...", l: "https://napfgespraeche.podigee.io/67-67-wenn-darmsanierung-nicht-reicht-sibo" },
  68: { t: "SIBO & BAM - Explosiver Durchfall beim Hund", l: "https://napfgespraeche.podigee.io/68-68-sibo-bam-explosiver-durchfall-beim-hund" },
  70: { t: "Wenn der Bauch den Kopf steuert", l: "https://napfgespraeche.podigee.io/70-70-wenn-der-bauch-den-kopf-steuert" },
  71: { t: "Durchfall beim Hund Folge 1", l: "https://napfgespraeche.podigee.io/71-71-durchfall-beim-hund" },
  72: { t: "Durchfall beim Hund Teil2", l: "https://napfgespraeche.podigee.io/72-72-durchfall-beim-hund-teil2" },
  75: { t: "Durchfall bei Katzen", l: "https://napfgespraeche.podigee.io/75-75-durchfall-bei-katzen" },
  76: { t: "Typische Erkrankungen der Katze und was wir füttern können", l: "https://napfgespraeche.podigee.io/76-76-typische-erkrankungen-der-katze-und-was-wir-futtern-konnen" },
  77: { t: "Hunde und Katzen herbst- und winterfest machen", l: "https://napfgespraeche.podigee.io/77-77-hunde-und-katzen-herbst-und-winterfest-machen" },
  79: { t: "Wenn Zähne schweigen", l: "https://napfgespraeche.podigee.io/79-79-wenn-zahne-schweigen" },
  80: { t: "Wenn´s hinten kneift - Die Wahrheit über die Analdrüse", l: "https://napfgespraeche.podigee.io/80-80-wenn-s-hinten-kneift-die-wahrheit-uber-die-analdruse" },
  81: { t: "Das Ballaststoff Trio für Hunde und Katzen", l: "https://napfgespraeche.podigee.io/81-81-das-ballaststoff-trio-fur-hunde-und-katzen" },
  82: { t: "Die Darmschleimhaut des Hundes: Das vergessene Organ", l: "https://napfgespraeche.podigee.io/82-82-die-darmschleimhaut-des-hundes-das-vergessene-organ" },
  83: { t: "Die Darmschleimhaut des Hundes Teil2", l: "https://napfgespraeche.podigee.io/83-83-die-darmschleimhaut-des-hundes-teil2" },
  84: { t: "Kotfarbe beim Hund - Teil1", l: "https://napfgespraeche.podigee.io/84-84-kotfarbe-beim-hund-teil1" },
  85: { t: "Kotfarben beim Hund – Teil 2: Was tun, wenn’s nicht besser wird?", l: "https://napfgespraeche.podigee.io/85-85-kotfarben-beim-hund-teil-2-was-tun-wenn-s-nicht-besser-wird" },
  86: { t: "Fellwechsel beim Hund: Warum Lachsöl allein nicht reicht", l: "https://napfgespraeche.podigee.io/86-86-fellwechsel-beim-hund-warum-lachsol-allein-nicht-reicht" },
  87: { t: "CNI bei Katzen: Warum Trockenfutter nicht die Lösung ist", l: "https://napfgespraeche.podigee.io/87-87-cni-bei-katzen-warum-trockenfutter-nicht-die-losung-ist" },
  89: { t: "Hepatische Lipidose der Katze", l: "https://napfgespraeche.podigee.io/89-89-hepatische-lipidose-der-katze" },
  90: { t: "Wenn die Katze speichelt", l: "https://napfgespraeche.podigee.io/90-90-wenn-die-katze-speichelt" },
  98: { t: "Die Ausschlussdiät-Falle: Warum „hypoallergenes“ Hundefutter oft versagt", l: "https://napfgespraeche.podigee.io/98-98-die-ausschlussdiat-falle-warum-hypoallergenes-hundefutter-oft-versagt" },
  99: { t: "Ausschlussdiät & BARF: Volle Kontrolle im Napf zurückgewinnen!", l: "https://napfgespraeche.podigee.io/99-99-ausschlussdiat-barf-volle-kontrolle-im-napf-zuruckgewinnen" },
  102: { t: "Darmgesundheit bei Hund & Katze: Mikrobiom, BARF-Mythen & Probiotika", l: "https://napfgespraeche.podigee.io/102-102-darmgesundheit-bei-hund-katze-mikrobiom-barf-mythen-probiotika" },
  106: { t: "Die Gelenke des alternden Hundes", l: "https://napfgespraeche.podigee.io/106-106-die-gelenke-des-alternden-hundes" },
  108: { t: "Immunsystem beim Hund: Was bringen Supplemente im Winter?", l: "https://napfgespraeche.podigee.io/108-immunsystem-beim-hund-was-bringen-supplemente-im-winter-108" },
  109: { t: "Zahnstein und Mundgeruch: Zahnhygiene beim Hund", l: "https://napfgespraeche.podigee.io/109-zahnstein-und-mundgeruch-zahnhygiene-beim-hund-109" },  20: { t: "Katzen richtig BARFen", l: "https://napfgespraeche.podigee.io/20-20-katzen-richtig-barfen" },
  28: { t: "Entgiftung für Hunde: Warum das Ausleiten von Toxinen so wichtig ist", l: "https://napfgespraeche.podigee.io/28-28-entgiftung-fur-hunde-warum-das-ausleiten-von-toxinen-so-wichtig-ist" },
  51: { t: "Vitamine für Hunde", l: "https://napfgespraeche.podigee.io/51-51-vitamine-fur-hunde-folge-4" },
  60: { t: "Fütterungsfehler beim Hund", l: "https://napfgespraeche.podigee.io/60-60-futterungsfehler-beim-hund" },
  66: { t: "Heilung ist kein Notfallknopf – Keine Magie, nur Biologie!", l: "https://napfgespraeche.podigee.io/66-66-heilung-ist-kein-notallknopf" },
  105: { t: "Hanfsamen für Hund und Katze: Was bringen sie fürs Fell?", l: "https://napfgespraeche.podigee.io/105-neue-episode" },
};
