/**
 * Omega-3-Rechner: Fettsäureprofil einer Ration (Omega-3 : Omega-6, EPA+DHA je kg KM) nach Folge #69,
 * Zutaten mit typischen Gehalten (g je 100 g; Fettsäuredaten aus BLS 4.0 / USDA, gerundet).
 */
export interface FatSource { id: string; name: string; group: string; fat: number; la: number; ala: number; epa: number; dha: number; aa: number; gla?: number; note?: string }
// la = Linolsäure (n-6), ala = Alpha-Linolensäure (n-3), epa/dha = marine n-3, aa = Arachidonsäure (n-6)
export const SOURCES: FatSource[] = [
  { id: 'rind', name: 'Rindfleisch (Muskel, mager)', group: 'Fleisch', fat: 6, la: 0.2, ala: 0.03, epa: 0.005, dha: 0.002, aa: 0.03 },
  { id: 'rind_fett', name: 'Rindfleisch (fett, Kraftfuttermast)', group: 'Fleisch', fat: 20, la: 0.7, ala: 0.05, epa: 0, dha: 0, aa: 0.05, note: 'Verhältnis ≈ 1:13' },
  { id: 'huhn', name: 'Hühnerfleisch mit Haut', group: 'Fleisch', fat: 12, la: 2.3, ala: 0.1, epa: 0.01, dha: 0.02, aa: 0.08 },
  { id: 'pute', name: 'Putenfleisch', group: 'Fleisch', fat: 4, la: 0.8, ala: 0.04, epa: 0.005, dha: 0.01, aa: 0.06 },
  { id: 'lamm', name: 'Lammfleisch', group: 'Fleisch', fat: 15, la: 0.8, ala: 0.3, epa: 0.03, dha: 0.01, aa: 0.08 },
  { id: 'pferd', name: 'Pferdefleisch', group: 'Fleisch', fat: 4, la: 0.5, ala: 0.4, epa: 0.01, dha: 0.01, aa: 0.04 },
  { id: 'wild', name: 'Wild (Hirsch/Reh)', group: 'Fleisch', fat: 3, la: 0.3, ala: 0.1, epa: 0.02, dha: 0.01, aa: 0.1 },
  { id: 'pansen', name: 'Grüner Pansen', group: 'Innereien', fat: 8, la: 0.2, ala: 0.1, epa: 0.01, dha: 0, aa: 0.03 },
  { id: 'leber', name: 'Leber (Rind)', group: 'Innereien', fat: 3.5, la: 0.3, ala: 0.02, epa: 0.02, dha: 0.03, aa: 0.2 },
  { id: 'lachs', name: 'Lachs (Zucht)', group: 'Fisch', fat: 13, la: 0.7, ala: 0.1, epa: 0.9, dha: 1.3, aa: 0.1 },
  { id: 'hering', name: 'Hering', group: 'Fisch', fat: 15, la: 0.2, ala: 0.1, epa: 1.0, dha: 1.1, aa: 0.1 },
  { id: 'makrele', name: 'Makrele', group: 'Fisch', fat: 12, la: 0.2, ala: 0.1, epa: 0.9, dha: 1.4, aa: 0.1 },
  { id: 'sprotte', name: 'Sprotten/Sardinen', group: 'Fisch', fat: 10, la: 0.2, ala: 0.1, epa: 0.8, dha: 0.9, aa: 0.1 },
  { id: 'ei', name: 'Hühnerei', group: 'Ei & Milch', fat: 10, la: 1.4, ala: 0.05, epa: 0, dha: 0.04, aa: 0.15 },
  { id: 'lachsoel', name: 'Lachsöl', group: 'Öle', fat: 100, la: 1.5, ala: 1, epa: 8, dha: 11, aa: 0.5, note: 'EPA/DHA schwankt je Charge – Etikett prüfen' },
  { id: 'fischoel', name: 'Fischöl (Sardine/Anchovis)', group: 'Öle', fat: 100, la: 1.5, ala: 1, epa: 18, dha: 12, aa: 1 },
  { id: 'krill', name: 'Krillöl', group: 'Öle', fat: 100, la: 1.5, ala: 1, epa: 12, dha: 7, aa: 0.5 },
  { id: 'algenoel', name: 'Algenöl', group: 'Öle', fat: 100, la: 2, ala: 0.5, epa: 2, dha: 35, aa: 0.5, note: 'einzige EPA/DHA-Quelle ohne Fisch' },
  { id: 'leinoel', name: 'Leinöl', group: 'Öle', fat: 100, la: 14, ala: 53, epa: 0, dha: 0, aa: 0, note: 'ALA – Hund wandelt nur eingeschränkt um, Katze gar nicht' },
  { id: 'hanfoel', name: 'Hanföl', group: 'Öle', fat: 100, la: 55, ala: 18, epa: 0, dha: 0, aa: 0, gla: 3 },
  { id: 'rapsoel', name: 'Rapsöl', group: 'Öle', fat: 100, la: 20, ala: 9, epa: 0, dha: 0, aa: 0 },
  { id: 'borretsch', name: 'Borretschöl', group: 'Öle', fat: 100, la: 37, ala: 0.2, epa: 0, dha: 0, aa: 0, gla: 22 },
  { id: 'nachtkerze', name: 'Nachtkerzenöl', group: 'Öle', fat: 100, la: 72, ala: 0.1, epa: 0, dha: 0, aa: 0, gla: 9 },
  { id: 'sonnenblume', name: 'Sonnenblumenöl', group: 'Öle', fat: 100, la: 63, ala: 0.2, epa: 0, dha: 0, aa: 0, note: 'Omega-6-Bombe' },
  { id: 'kokos', name: 'Kokosöl', group: 'Öle', fat: 100, la: 1.8, ala: 0, epa: 0, dha: 0, aa: 0, note: 'MCT – kein Omega-3, Sonderfall (Folge #69)' },
  { id: 'schmalz', name: 'Gänse-/Schweineschmalz', group: 'Öle', fat: 100, la: 10, ala: 1, epa: 0, dha: 0, aa: 0.2 },
  { id: 'trocken', name: 'Trockenfutter (Etikett)', group: 'Fertigfutter', fat: 15, la: 2.5, ala: 0.2, epa: 0.1, dha: 0.1, aa: 0.05, note: 'Werte vom Etikett eintragen, wenn deklariert' },
  { id: 'nass', name: 'Nassfutter (Etikett)', group: 'Fertigfutter', fat: 6, la: 0.6, ala: 0.1, epa: 0.05, dha: 0.05, aa: 0.03 },
];

export interface Row { src: FatSource; grams: number; override?: Partial<Pick<FatSource, 'epa' | 'dha' | 'la' | 'ala'>> }
export interface OmegaResult {
  fat: number; la: number; ala: number; epa: number; dha: number; aa: number; gla: number; n3: number; n6: number;
  ratio: number | null; epaDhaPerKg: number | null; targetMgPerKg: [number, number]; fatPct: number | null;
  verdict: string; hints: string[]; neededOil: { name: string; grams: number } | null;
}

/** EPA+DHA-Richtwerte je kg KM: Erhaltung ~50–75 mg (NRC-Empfehlung ≈ 30 mg je kg^0,75 ≈ 50 mg/kg bei 20 kg), therapeutisch (Haut, Gelenk, Niere, Verhalten) 100–200 mg */
export function evaluateOmega(rows: Row[], weightKg: number, kcalPerDay?: number, goal: 'erhaltung' | 'therapie' = 'erhaltung', oil: FatSource = SOURCES.find((s) => s.id === 'lachsoel')!): OmegaResult {
  const g = (k: keyof FatSource) => rows.reduce((s, r) => s + ((r.override as any)?.[k] ?? (r.src[k] as number) ?? 0) * r.grams / 100, 0);
  const fat = g('fat'), la = g('la'), ala = g('ala'), epa = g('epa'), dha = g('dha'), aa = g('aa'), gla = g('gla');
  const n3 = ala + epa + dha, n6 = la + aa + gla;
  const ratio = n3 > 0 ? n6 / n3 : null; // "1 : ratio"
  const epaDha = (epa + dha) * 1000; const epaDhaPerKg = weightKg > 0 ? epaDha / weightKg : null;
  const targetMgPerKg: [number, number] = goal === 'therapie' ? [100, 200] : [50, 75];
  const fatPct = kcalPerDay && kcalPerDay > 0 ? fat * 8.5 / kcalPerDay * 100 : null;
  const hints: string[] = [];
  if (ratio != null && ratio > 4) hints.push(`Omega-3 : Omega-6 liegt bei 1 : ${ratio.toFixed(1)} – Ziel 1 : 2 bis 1 : 4. Zu viel Omega-6 (Linolsäure aus Mastfleisch, Geflügelhaut, Sonnenblumen-/Soja-/Maiskeimöl) wirkt entzündungsfördernd.`);
  if (ratio != null && ratio < 1) hints.push('Mehr Omega-3 als Omega-6 – ungewöhnlich; Linolsäure ist essenziell (Haut, Fell). Pflanzenöl mit Linolsäure in kleiner Menge ergänzen oder weniger Fischöl.');
  if (epaDhaPerKg != null && epaDhaPerKg < targetMgPerKg[0]) hints.push(`EPA + DHA: ${Math.round(epaDhaPerKg)} mg je kg Körpergewicht – unter dem Zielbereich ${targetMgPerKg[0]}–${targetMgPerKg[1]} mg/kg. ALA aus Leinöl zählt hier nicht: Der Hund wandelt nur wenige Prozent in EPA/DHA um, die Katze praktisch nichts.`);
  if (epaDhaPerKg != null && epaDhaPerKg > 300) hints.push('Über 300 mg EPA+DHA je kg: sehr hoch – Gerinnung, Magen-Darm, Vitamin-E-Bedarf im Blick behalten; nur therapeutisch und begleitet.');
  if ((epa + dha) > 0.5) hints.push('Fischöl in dieser Menge braucht Schutz: Vitamin E (ca. 1–2 mg je g Fischöl zusätzlich), dunkel und kühl lagern, kleine Gebinde.');
  if (fatPct != null && fatPct > 60) hints.push(`${Math.round(fatPct)} % der Energie aus Fett – sehr fettreich; bei Pankreas-Vorgeschichte, Hyperlipidämie oder BAM anpassen.`);
  if (rows.some((r) => ['sonnenblume'].includes(r.src.id))) hints.push('Sonnenblumenöl liefert fast nur Linolsäure – raus damit, wenn das Verhältnis kippt.');
  // Ölbedarf für Ziel-Untergrenze EPA+DHA
  let neededOil: OmegaResult['neededOil'] = null;
  if (epaDhaPerKg != null && epaDhaPerKg < targetMgPerKg[0] && weightKg > 0) { const missingMg = targetMgPerKg[0] * weightKg - epaDha; const perG = (oil.epa + oil.dha) * 10; if (perG > 0) neededOil = { name: oil.name, grams: Math.round(missingMg / perG * 10) / 10 }; }
  const verdict = ratio == null ? 'Kein Omega-3 in der Ration.' : (ratio >= 1 && ratio <= 4 && (epaDhaPerKg ?? 0) >= targetMgPerKg[0]) ? 'Fettsäureprofil passt: Verhältnis und EPA/DHA im Zielbereich.' : ratio > 4 ? 'Zu viel Omega-6 – Verhältnis korrigieren.' : 'Verhältnis in Ordnung, aber zu wenig EPA/DHA.';
  return { fat, la, ala, epa, dha, aa, gla, n3, n6, ratio, epaDhaPerKg, targetMgPerKg, fatPct, verdict, hints, neededOil };
}
export const fmt = (n: number, d = 1) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: d }).format(n);
