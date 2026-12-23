/**
 * Calcium-Phosphor-Rechner – Bedarfswerte nach FEDIAF 2021 (je 1.000 kcal ME) und NRC 2006 (Recommended Allowance),
 * Nährstoffgehalte typischer Zutaten (Richtwerte, editierbar).
 */
export type Species = 'dog' | 'cat';
export type Stage = 'adult' | 'growth_early' | 'growth_late' | 'repro';

export interface Requirement { caMin: number; caMax: number | null; pMin: number; pMax: number | null; ratioMin: number; ratioMax: number; nrcCa: number; nrcP: number; label: string }
/** g je 1.000 kcal ME */
export const REQ: Record<Species, Record<Stage, Requirement>> = {
  dog: {
    adult: { caMin: 1.25, caMax: 6.25, pMin: 1.0, pMax: 4.0, ratioMin: 1, ratioMax: 2, nrcCa: 1.0, nrcP: 0.75, label: 'Hund, erwachsen' },
    growth_early: { caMin: 2.5, caMax: 4.0, pMin: 2.25, pMax: null, ratioMin: 1, ratioMax: 1.6, nrcCa: 3.0, nrcP: 2.5, label: 'Welpe bis 14 Wochen' },
    growth_late: { caMin: 2.0, caMax: 4.5, pMin: 1.75, pMax: null, ratioMin: 1, ratioMax: 1.8, nrcCa: 3.0, nrcP: 2.5, label: 'Welpe ab 14 Wochen' },
    repro: { caMin: 2.0, caMax: 4.5, pMin: 1.75, pMax: null, ratioMin: 1, ratioMax: 1.8, nrcCa: 1.9, nrcP: 1.2, label: 'Hündin trächtig/säugend' },
  },
  cat: {
    adult: { caMin: 1.0, caMax: null, pMin: 0.65, pMax: null, ratioMin: 1, ratioMax: 2, nrcCa: 0.72, nrcP: 0.64, label: 'Katze, erwachsen' },
    growth_early: { caMin: 2.5, caMax: null, pMin: 2.1, pMax: null, ratioMin: 1, ratioMax: 1.5, nrcCa: 2.0, nrcP: 1.8, label: 'Kitten' },
    growth_late: { caMin: 2.5, caMax: null, pMin: 2.1, pMax: null, ratioMin: 1, ratioMax: 1.5, nrcCa: 2.0, nrcP: 1.8, label: 'Kitten' },
    repro: { caMin: 2.5, caMax: null, pMin: 2.1, pMax: null, ratioMin: 1, ratioMax: 1.5, nrcCa: 2.7, nrcP: 1.9, label: 'Kätzin trächtig/säugend' },
  },
};

export interface Ingredient { id: string; name: string; group: string; ca: number; p: number } // mg je 100 g Frischmasse
export const INGREDIENTS: Ingredient[] = [
  { id: 'rind', name: 'Rindfleisch (Muskel)', group: 'Fleisch', ca: 5, p: 180 },
  { id: 'huhn', name: 'Hühnerfleisch', group: 'Fleisch', ca: 10, p: 190 },
  { id: 'pute', name: 'Putenfleisch', group: 'Fleisch', ca: 8, p: 200 },
  { id: 'lamm', name: 'Lammfleisch', group: 'Fleisch', ca: 8, p: 170 },
  { id: 'pferd', name: 'Pferdefleisch', group: 'Fleisch', ca: 7, p: 200 },
  { id: 'kaninchen', name: 'Kaninchen', group: 'Fleisch', ca: 12, p: 220 },
  { id: 'wild', name: 'Wild (Hirsch/Reh)', group: 'Fleisch', ca: 6, p: 210 },
  { id: 'pansen', name: 'Grüner Pansen', group: 'Innereien', ca: 70, p: 90 },
  { id: 'leber', name: 'Leber (Rind)', group: 'Innereien', ca: 6, p: 330 },
  { id: 'herz', name: 'Herz (Rind)', group: 'Innereien', ca: 5, p: 200 },
  { id: 'niere', name: 'Niere (Rind)', group: 'Innereien', ca: 12, p: 250 },
  { id: 'lunge', name: 'Lunge', group: 'Innereien', ca: 10, p: 200 },
  { id: 'lachs', name: 'Lachs', group: 'Fisch & Ei', ca: 12, p: 260 },
  { id: 'hering', name: 'Hering', group: 'Fisch & Ei', ca: 35, p: 250 },
  { id: 'sprotte', name: 'Sprotten/Sardinen ganz', group: 'Fisch & Ei', ca: 380, p: 350 },
  { id: 'ei', name: 'Hühnerei (ganz, ohne Schale)', group: 'Fisch & Ei', ca: 55, p: 200 },
  { id: 'huettenkaese', name: 'Hüttenkäse', group: 'Milchprodukte', ca: 80, p: 160 },
  { id: 'joghurt', name: 'Naturjoghurt', group: 'Milchprodukte', ca: 120, p: 95 },
  { id: 'quark', name: 'Magerquark', group: 'Milchprodukte', ca: 90, p: 180 },
  { id: 'hals', name: 'Hühnerhälse (RFK)', group: 'Knochen (roh, fleischig)', ca: 2400, p: 1300 },
  { id: 'fluegel', name: 'Hühnerflügel', group: 'Knochen (roh, fleischig)', ca: 1300, p: 800 },
  { id: 'karkasse', name: 'Hühnerkarkasse/-rücken', group: 'Knochen (roh, fleischig)', ca: 2800, p: 1500 },
  { id: 'putenhals', name: 'Putenhälse', group: 'Knochen (roh, fleischig)', ca: 2000, p: 1100 },
  { id: 'kalbsbrust', name: 'Kalbsbrustbein', group: 'Knochen (roh, fleischig)', ca: 3500, p: 1800 },
  { id: 'lammrippe', name: 'Lammrippen', group: 'Knochen (roh, fleischig)', ca: 3000, p: 1600 },
  { id: 'gemuese', name: 'Gemüse gemischt (püriert)', group: 'Pflanzlich', ca: 35, p: 35 },
  { id: 'obst', name: 'Obst', group: 'Pflanzlich', ca: 10, p: 15 },
  { id: 'kartoffel', name: 'Kartoffel gekocht', group: 'Pflanzlich', ca: 6, p: 45 },
  { id: 'reis', name: 'Reis gekocht', group: 'Pflanzlich', ca: 5, p: 40 },
  { id: 'hafer', name: 'Haferflocken', group: 'Pflanzlich', ca: 50, p: 400 },
  { id: 'suesskartoffel', name: 'Süßkartoffel gekocht', group: 'Pflanzlich', ca: 30, p: 45 },
  { id: 'trocken', name: 'Trockenfutter (Etikett prüfen)', group: 'Fertigfutter', ca: 1200, p: 900 },
  { id: 'nass', name: 'Nassfutter (Etikett prüfen)', group: 'Fertigfutter', ca: 300, p: 220 },
];

export interface Supplement { id: string; name: string; ca: number; p: number } // mg je Gramm
export const SUPPLEMENTS: Supplement[] = [
  { id: 'eierschale', name: 'Eierschalenpulver', ca: 380, p: 0 },
  { id: 'caco3', name: 'Calciumcarbonat', ca: 400, p: 0 },
  { id: 'cacitrat', name: 'Calciumcitrat', ca: 210, p: 0 },
  { id: 'algenkalk', name: 'Algenkalk (Lithothamnium)', ca: 320, p: 0 },
  { id: 'knochenmehl', name: 'Knochenmehl', ca: 300, p: 140 },
  { id: 'dcp', name: 'Dicalciumphosphat', ca: 230, p: 180 },
];

export interface Row { ca: number; p: number; grams: number } // ca/p in mg je 100 g
export interface CalcInput { species: Species; stage: Stage; kcalPerDay: number; rows: Row[]; supplement?: { ca: number; p: number; grams: number } }
export interface CalcResult {
  caMg: number; pMg: number; ratio: number | null; caPer1000: number; pPer1000: number; req: Requirement;
  caStatus: 'low' | 'ok' | 'high'; pStatus: 'low' | 'ok' | 'high'; ratioStatus: 'low' | 'ok' | 'high' | 'na';
  verdict: string; hints: string[];
}

export function evaluate(i: CalcInput): CalcResult {
  const req = REQ[i.species][i.stage];
  let caMg = i.rows.reduce((s, r) => s + r.ca * r.grams / 100, 0), pMg = i.rows.reduce((s, r) => s + r.p * r.grams / 100, 0);
  if (i.supplement) { caMg += i.supplement.ca * i.supplement.grams; pMg += i.supplement.p * i.supplement.grams; }
  const k = i.kcalPerDay > 0 ? 1000 / i.kcalPerDay : 0;
  const caPer1000 = caMg / 1000 * k, pPer1000 = pMg / 1000 * k;
  const ratio = pMg > 0 ? caMg / pMg : null;
  const st = (v: number, min: number, max: number | null) => v < min ? 'low' : max != null && v > max ? 'high' : 'ok';
  const caStatus = st(caPer1000, req.caMin, req.caMax), pStatus = st(pPer1000, req.pMin, req.pMax);
  const ratioStatus = ratio == null ? 'na' : ratio < req.ratioMin ? 'low' : ratio > req.ratioMax ? 'high' : 'ok';
  const hints: string[] = [];
  if (caStatus === 'low') hints.push(`Calcium liegt unter dem FEDIAF-Minimum von ${fmt(req.caMin)} g je 1.000 kcal – Calciumquelle ergänzen (Rechner unten zeigt die Menge).`);
  if (caStatus === 'high') hints.push(`Calcium liegt über dem FEDIAF-Maximum von ${fmt(req.caMax!)} g je 1.000 kcal – ${i.species === 'dog' && i.stage !== 'adult' ? 'im Wachstum riskant (Skelettentwicklung), Knochen-/Calciumanteil senken.' : 'Knochen- oder Calciumanteil senken.'}`);
  if (pStatus === 'low') hints.push(`Phosphor liegt unter dem Minimum von ${fmt(req.pMin)} g je 1.000 kcal.`);
  if (pStatus === 'high') hints.push(`Phosphor liegt über dem Maximum von ${fmt(req.pMax!)} g je 1.000 kcal – bei Nierenpatienten besonders kritisch.`);
  if (ratioStatus === 'low') hints.push(`Ca:P-Verhältnis unter ${req.ratioMin}:1 – zu viel Phosphor im Verhältnis (typisch für Fleisch pur). Erst die Calciummenge prüfen, dann das Verhältnis korrigieren.`);
  if (ratioStatus === 'high') hints.push(`Ca:P-Verhältnis über ${fmt(req.ratioMax)}:1 – Calciumüberhang. Bei passender Calciummenge ist Phosphor zu knapp, sonst Calcium senken.`);
  const allOk = caStatus === 'ok' && pStatus === 'ok' && ratioStatus === 'ok';
  const verdict = allOk ? 'Calcium, Phosphor und Verhältnis liegen im FEDIAF-Rahmen.' : caStatus !== 'ok' ? 'Zuerst die Calciummenge korrigieren – das Verhältnis folgt.' : pStatus !== 'ok' ? 'Phosphormenge anpassen.' : 'Verhältnis anpassen.';
  return { caMg, pMg, ratio, caPer1000, pPer1000, req, caStatus, pStatus, ratioStatus, verdict, hints };
}

/** Gramm Ergänzung, damit das Ziel-Verhältnis erreicht wird (und mindestens caMin je 1.000 kcal). */
export function supplementNeeded(i: Omit<CalcInput, 'supplement'>, sup: Supplement, targetRatio: number): { grams: number; reason: string } {
  const base = evaluate({ ...i, supplement: undefined });
  const req = base.req; const k = i.kcalPerDay > 0 ? i.kcalPerDay / 1000 : 0;
  // Ziel 1: Verhältnis. Ca + g*supCa = r * (P + g*supP)  →  g = (r*P − Ca) / (supCa − r*supP)
  const denom = sup.ca - targetRatio * sup.p;
  let gRatio = denom > 0 ? (targetRatio * base.pMg - base.caMg) / denom : 0;
  // Ziel 2: Mindestmenge Calcium je 1.000 kcal
  const needCaMg = req.caMin * 1000 * k; const gMin = sup.ca > 0 ? (needCaMg - base.caMg) / sup.ca : 0;
  const grams = Math.max(0, gRatio, gMin);
  const reason = grams === 0 ? 'Keine Ergänzung nötig – Calcium reicht bereits.' : gMin > gRatio ? `Menge bestimmt durch das FEDIAF-Minimum von ${fmt(req.caMin)} g Ca je 1.000 kcal.` : `Menge bestimmt durch das Zielverhältnis ${fmt(targetRatio)}:1.`;
  return { grams: Math.round(grams * 10) / 10, reason };
}

export const fmt = (n: number, d = 2) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: d }).format(n);
