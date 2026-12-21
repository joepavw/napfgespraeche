/**
 * Rassen mit typischem Erwachsenengewicht (kg, Rüde/Hündin bzw. Kater/Kätzin zusammengefasst)
 * und Stoffwechseltyp für den Energiebedarf:
 *   1    = normal
 *   0.85 = sparsamer Stoffwechsel / Neigung zu Übergewicht (NRC 2006: z. B. Neufundländer; FEDIAF)
 *   1.15 = hoher Stoffwechsel (NRC 2006: z. B. Deutsche Dogge; Windhunde, viele Terrier und Hütehunde)
 * Die Einordnung ist eine Orientierung – das Gewicht bleibt der beste Kontrollwert.
 */
export interface Breed { name: string; min: number; max: number; factor: 1 | 0.85 | 1.15 }
export interface BreedGroup { label: string; breeds: Breed[] }

const b = (name: string, min: number, max: number, factor: 1 | 0.85 | 1.15 = 1): Breed => ({ name, min, max, factor });

export const dogGroups: BreedGroup[] = [
  { label: 'Kleine Rassen (bis 10 kg)', breeds: [
    b('Chihuahua', 1.5, 3), b('Yorkshire Terrier', 2, 3.5), b('Zwergspitz / Pomeranian', 1.8, 3.5), b('Malteser', 3, 4.5), b('Bolonka Zwetna', 3, 5),
    b('Havaneser', 4, 7), b('Bichon Frisé', 4, 7), b('Papillon', 3, 5), b('Prager Rattler', 1.5, 3.5), b('Zwergpinscher', 4, 6, 1.15),
    b('Shih Tzu', 4, 8, 0.85), b('Lhasa Apso', 5, 8), b('Pekingese', 3.5, 6, 0.85), b('Mops', 6, 9, 0.85), b('Französische Bulldogge', 8, 14, 0.85),
    b('Boston Terrier', 6, 11), b('Cavalier King Charles Spaniel', 5.5, 8, 0.85), b('Jack Russell Terrier', 5, 8, 1.15), b('Parson Russell Terrier', 6, 8, 1.15),
    b('West Highland White Terrier', 7, 10, 1.15), b('Cairn Terrier', 6, 8, 1.15), b('Norfolk / Norwich Terrier', 5, 6, 1.15), b('Border Terrier', 5, 7, 1.15),
    b('Zwergschnauzer', 5, 8), b('Zwergpudel', 4, 7), b('Toy-Pudel', 2.5, 4), b('Dackel / Teckel (Standard)', 7, 9, 0.85), b('Zwergdackel', 4, 6, 0.85),
    b('Kaninchendackel', 3, 4, 0.85), b('Shetland Sheepdog', 6, 12), b('Italienisches Windspiel', 3.5, 5, 1.15), b('Coton de Tuléar', 4, 6), b('Chinesischer Schopfhund', 3, 6),
    b('Dandie Dinmont Terrier', 8, 11), b('Scottish Terrier', 8, 10, 1.15), b('Welsh Corgi Pembroke', 10, 14, 0.85), b('Welsh Corgi Cardigan', 11, 17, 0.85),
    b('Tibet Spaniel', 4, 7), b('Tibet Terrier', 8, 14), b('Japan Chin', 2, 5), b('Kleinspitz', 4, 8),
  ]},
  { label: 'Mittlere Rassen (10–25 kg)', breeds: [
    b('Beagle', 9, 14, 0.85), b('Cocker Spaniel (Englisch)', 12, 15, 0.85), b('American Cocker Spaniel', 10, 14, 0.85), b('Springer Spaniel', 18, 25),
    b('Border Collie', 14, 20, 1.15), b('Australian Shepherd', 18, 30, 1.15), b('Mini Australian Shepherd', 9, 18, 1.15), b('Australian Cattle Dog', 15, 22, 1.15),
    b('Australian Kelpie', 14, 20, 1.15), b('Whippet', 10, 18, 1.15), b('Basset Hound', 20, 29, 0.85), b('Bulldogge (Englisch)', 20, 25, 0.85),
    b('Staffordshire Bullterrier', 11, 17), b('American Staffordshire Terrier', 18, 32), b('Bullterrier', 20, 30), b('Mittelschnauzer', 14, 20),
    b('Mittelpudel', 7, 12), b('Shiba Inu', 8, 11), b('Basenji', 9, 11, 1.15), b('Spitz (Mittel / Groß)', 8, 20), b('Eurasier', 18, 32),
    b('Elo', 12, 25), b('Kromfohrländer', 9, 16), b('Pinscher (Deutscher)', 14, 20, 1.15), b('Foxterrier', 7, 9, 1.15), b('Irish Terrier', 11, 13, 1.15),
    b('Lakeland / Welsh Terrier', 7, 10, 1.15), b('Airedale Terrier', 18, 29, 1.15), b('Kerry Blue Terrier', 15, 18, 1.15), b('Deutscher Wachtelhund', 18, 25),
    b('Kleiner Münsterländer', 17, 26), b('Bretone (Epagneul Breton)', 14, 18, 1.15), b('Pudelpointer', 20, 30), b('Portugiesischer Wasserhund', 16, 27),
    b('Lagotto Romagnolo', 11, 16), b('Samojede', 16, 30), b('Finnischer Lapphund', 15, 24), b('Islandhund', 9, 14), b('Schapendoes', 12, 20),
    b('Bearded Collie', 18, 27), b('Collie (Kurz-/Langhaar)', 18, 29), b('Sheltie-Mix / Hütehund-Mix', 12, 25), b('Dalmatiner', 24, 32, 1.15),
    b('Siberian Husky', 16, 27), b('Podenco', 8, 25, 1.15), b('Galgo Español', 20, 30, 1.15), b('Magyar Vizsla', 20, 30, 1.15), b('Chow-Chow', 20, 32, 0.85),
    b('Shar Pei', 18, 25, 0.85), b('Wolfsspitz / Keeshond', 15, 25), b('Entlebucher Sennenhund', 20, 30), b('Appenzeller Sennenhund', 22, 32),
  ]},
  { label: 'Große Rassen (25–45 kg)', breeds: [
    b('Labrador Retriever', 25, 36, 0.85), b('Golden Retriever', 25, 34, 0.85), b('Flat Coated Retriever', 25, 36), b('Nova Scotia Duck Tolling Retriever', 17, 23),
    b('Chesapeake Bay Retriever', 25, 36), b('Deutscher Schäferhund', 22, 40), b('Belgischer Schäferhund (Malinois)', 20, 30, 1.15), b('Tervueren / Groenendael', 20, 30, 1.15),
    b('Weißer Schweizer Schäferhund', 25, 40), b('Holländischer Schäferhund', 23, 32, 1.15), b('Boxer', 25, 32, 1.15), b('Dobermann', 32, 45, 1.15),
    b('Weimaraner', 25, 40, 1.15), b('Deutsch Kurzhaar', 25, 32, 1.15), b('Deutsch Drahthaar', 27, 32, 1.15), b('Großer Münsterländer', 23, 32),
    b('English Setter', 25, 36, 1.15), b('Irish Setter', 27, 32, 1.15), b('Gordon Setter', 25, 36, 1.15), b('Pointer (Englisch)', 20, 34, 1.15),
    b('Rhodesian Ridgeback', 29, 41), b('Rottweiler', 38, 55, 0.85), b('Riesenschnauzer', 30, 45), b('Königspudel', 20, 30), b('Airedale-/Hütehund-Mix groß', 25, 40),
    b('Hovawart', 25, 40), b('Berner Sennenhund', 36, 50, 0.85), b('Großer Schweizer Sennenhund', 40, 60, 0.85), b('Alaskan Malamute', 32, 43),
    b('Akita Inu', 25, 40), b('American Akita', 32, 55), b('Afghanischer Windhund', 23, 27, 1.15), b('Saluki', 18, 27, 1.15), b('Greyhound', 27, 34, 1.15),
    b('Barsoi', 30, 45, 1.15), b('Deerhound', 35, 50, 1.15), b('Bluthund', 36, 50, 0.85), b('Bracke (Deutsche / Tiroler)', 16, 30), b('Beauceron', 30, 45),
    b('Briard', 25, 40), b('Bobtail (Old English Sheepdog)', 27, 45), b('Cane Corso', 40, 50), b('Dogo Argentino', 36, 45), b('Bullmastiff', 41, 59, 0.85),
    b('Kuvasz', 32, 52), b('Kangal / Anatolischer Hirtenhund', 40, 65), b('Landseer', 50, 70, 0.85), b('Schwarzer Russischer Terrier', 40, 60),
    b('Rottweiler-Mix / Molosser-Mix', 30, 50), b('Labrador-Mix / Retriever-Mix', 22, 35, 0.85), b('Schäferhund-Mix', 22, 38),
  ]},
  { label: 'Riesenrassen (über 45 kg)', breeds: [
    b('Deutsche Dogge', 50, 80, 1.15), b('Irish Wolfhound', 48, 70, 1.15), b('Neufundländer', 50, 70, 0.85), b('Bernhardiner', 55, 90, 0.85),
    b('Leonberger', 45, 75, 0.85), b('Mastiff (Englisch)', 55, 100, 0.85), b('Mastino Napoletano', 50, 70, 0.85), b('Dogue de Bordeaux', 45, 65, 0.85),
    b('Tibet-Dogge (Do Khyi)', 45, 75, 0.85), b('Pyrenäenberghund', 40, 60, 0.85), b('Kaukasischer Owtscharka', 45, 90, 0.85), b('Tosa Inu', 40, 90, 0.85),
  ]},
  { label: 'Mischlinge & Sonstige', breeds: [
    b('Mischling klein (bis 10 kg)', 3, 10), b('Mischling mittel (10–25 kg)', 10, 25), b('Mischling groß (25–45 kg)', 25, 45), b('Mischling sehr groß (über 45 kg)', 45, 70),
    b('Rasse nicht aufgeführt', 0, 0),
  ]},
];

export const catGroups: BreedGroup[] = [
  { label: 'Hauskatzen', breeds: [
    b('Hauskatze / Europäisch Kurzhaar', 3.5, 5.5), b('Hauskatze Langhaar', 3.5, 6),
  ]},
  { label: 'Rassekatzen', breeds: [
    b('Abessinier', 3, 5), b('Bengal', 4, 7), b('Birma (Heilige Birma)', 3.5, 6), b('Britisch Kurzhaar', 4, 8), b('Britisch Langhaar', 4, 8), b('Burma', 3, 5.5),
    b('Burmilla', 3, 5), b('Chartreux (Kartäuser)', 4, 7), b('Cornish Rex', 2.5, 4.5), b('Devon Rex', 2.5, 4.5), b('Exotic Shorthair', 3.5, 6.5), b('Havana', 3, 4.5),
    b('Korat', 3, 4.5), b('Maine Coon', 5, 10), b('Manx', 3.5, 5.5), b('Neva Masquarade', 4, 8), b('Norwegische Waldkatze', 4, 9), b('Ocicat', 3.5, 6.5),
    b('Orientalisch Kurzhaar', 3, 5), b('Perser', 3.5, 6.5), b('Ragdoll', 4, 9), b('Russisch Blau', 3, 5.5), b('Savannah', 5, 11), b('Scottish Fold', 3, 6),
    b('Selkirk Rex', 3.5, 6.5), b('Siam', 3, 5), b('Sibirische Katze', 4, 8), b('Singapura', 2, 3.5), b('Snowshoe', 3, 5.5), b('Somali', 3, 5), b('Sphynx', 3, 5),
    b('Thai', 3, 5), b('Tonkanese', 3, 5.5), b('Türkisch Angora', 3, 5), b('Türkisch Van', 4, 8),
  ]},
  { label: 'Sonstige', breeds: [ b('Rasse nicht aufgeführt', 0, 0) ]},
];
