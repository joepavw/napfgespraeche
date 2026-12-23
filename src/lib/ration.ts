/**
 * Rations-Engine: summiert die Nährstoffe einer Ration (BLS 4.0 + Ergänzungen),
 * rechnet auf 1.000 kcal ME um und vergleicht mit FEDIAF 2021 / NRC 2006.
 * Grundlage für den freien BARF-/Kochrechner und den Pro-Rechner.
 */
import REQ from '../data/requirements.json' with { type: 'json' };

export type Species = 'dog' | 'cat';
export type Stage = 'adult' | 'adult_low' | 'growth_early' | 'growth_late';

/** Lebensmittel je 100 g Frischmasse; Einheiten wie BLS (siehe foods-curated.json → units). */
export interface Food { id: string; name: string; group: string; src?: string; tau?: number; v: Record<string, number> }
export interface Row { food: Food; grams: number }

export interface NutrientDef { key: string; label: string; unit: string; group: 'makro' | 'mineral' | 'spuren' | 'vitamin' | 'fett' | 'amino'; core?: boolean }

/** Reihenfolge und Anzeige der bewerteten Nährstoffe (Einheiten = Bedarfseinheiten je 1.000 kcal). */
export const NUTRIENTS: NutrientDef[] = [
  { key: 'protein', label: 'Rohprotein', unit: 'g', group: 'makro', core: true },
  { key: 'fat', label: 'Rohfett', unit: 'g', group: 'makro', core: true },
  { key: 'ca', label: 'Calcium', unit: 'g', group: 'mineral', core: true },
  { key: 'p', label: 'Phosphor', unit: 'g', group: 'mineral', core: true },
  { key: 'k', label: 'Kalium', unit: 'g', group: 'mineral' },
  { key: 'na', label: 'Natrium', unit: 'g', group: 'mineral' },
  { key: 'cl', label: 'Chlorid', unit: 'g', group: 'mineral' },
  { key: 'mg', label: 'Magnesium', unit: 'g', group: 'mineral' },
  { key: 'fe', label: 'Eisen', unit: 'mg', group: 'spuren' },
  { key: 'zn', label: 'Zink', unit: 'mg', group: 'spuren', core: true },
  { key: 'cu', label: 'Kupfer', unit: 'mg', group: 'spuren', core: true },
  { key: 'mn', label: 'Mangan', unit: 'mg', group: 'spuren' },
  { key: 'iod', label: 'Jod', unit: 'mg', group: 'spuren', core: true },
  { key: 'se', label: 'Selen', unit: 'µg', group: 'spuren' },
  { key: 'vitA', label: 'Vitamin A', unit: 'IE', group: 'vitamin', core: true },
  { key: 'vitD', label: 'Vitamin D', unit: 'IE', group: 'vitamin', core: true },
  { key: 'vitE', label: 'Vitamin E', unit: 'IE', group: 'vitamin', core: true },
  { key: 'b1', label: 'Vitamin B1', unit: 'mg', group: 'vitamin' },
  { key: 'b2', label: 'Vitamin B2', unit: 'mg', group: 'vitamin' },
  { key: 'b5', label: 'Pantothensäure', unit: 'mg', group: 'vitamin' },
  { key: 'b6', label: 'Vitamin B6', unit: 'mg', group: 'vitamin' },
  { key: 'b12', label: 'Vitamin B12', unit: 'µg', group: 'vitamin' },
  { key: 'niacin', label: 'Niacin', unit: 'mg', group: 'vitamin' },
  { key: 'folate', label: 'Folsäure', unit: 'µg', group: 'vitamin' },
  { key: 'biotin', label: 'Biotin', unit: 'µg', group: 'vitamin' },
  { key: 'choline', label: 'Cholin', unit: 'mg', group: 'vitamin' },
  { key: 'la', label: 'Linolsäure (ω-6)', unit: 'g', group: 'fett', core: true },
  { key: 'aa', label: 'Arachidonsäure', unit: 'mg', group: 'fett' },
  { key: 'ala', label: 'α-Linolensäure (ω-3)', unit: 'g', group: 'fett' },
  { key: 'epadha', label: 'EPA + DHA', unit: 'g', group: 'fett', core: true },
  { key: 'taurine', label: 'Taurin', unit: 'g', group: 'amino', core: true },
  { key: 'arg', label: 'Arginin', unit: 'g', group: 'amino' },
  { key: 'his', label: 'Histidin', unit: 'g', group: 'amino' },
  { key: 'ile', label: 'Isoleucin', unit: 'g', group: 'amino' },
  { key: 'leu', label: 'Leucin', unit: 'g', group: 'amino' },
  { key: 'lys', label: 'Lysin', unit: 'g', group: 'amino' },
  { key: 'met', label: 'Methionin', unit: 'g', group: 'amino' },
  { key: 'metcys', label: 'Methionin + Cystin', unit: 'g', group: 'amino' },
  { key: 'phe', label: 'Phenylalanin', unit: 'g', group: 'amino' },
  { key: 'phetyr', label: 'Phenylalanin + Tyrosin', unit: 'g', group: 'amino' },
  { key: 'thr', label: 'Threonin', unit: 'g', group: 'amino' },
  { key: 'trp', label: 'Tryptophan', unit: 'g', group: 'amino' },
  { key: 'val', label: 'Valin', unit: 'g', group: 'amino' },
];

/** Umrechnung BLS-Einheit (je 100 g) → Bedarfseinheit. Faktor wird auf die Tagessumme angewandt. */
const CONV: Record<string, number> = {
  protein: 1, fat: 1,
  ca: 1 / 1000, p: 1 / 1000, k: 1 / 1000, na: 1 / 1000, cl: 1 / 1000, mg: 1 / 1000, // mg → g
  fe: 1, zn: 1, cu: 1 / 1000, mn: 1 / 1000, iod: 1 / 1000, // µg → mg
  vitD: 40, vitE: 1.49, // µg → IE; mg α-TE → IE
  b1: 1, b2: 1, b5: 1, b6: 1 / 1000 /* µg → mg */, niacin: 1, b12: 1, folate: 1, biotin: 1,
  la: 1, ala: 1, aa: 1000, // g → mg
  arg: 1, his: 1, ile: 1, leu: 1, lys: 1, met: 1, phe: 1, thr: 1, trp: 1, val: 1,
};

export type Status = 'ok' | 'low' | 'deficit' | 'high' | 'nodata';
export interface Eval { key: string; label: string; unit: string; group: NutrientDef['group']; core: boolean; perDay: number | null; per1000: number | null; min: number | null; max: number | null; maxKind?: 'N' | 'L'; pct: number | null; status: Status; note?: string }

export interface RationResult {
  kcal: number;                 // ME (modifizierte Atwater-Faktoren) je Tag
  kcalBls: number;              // BLS-Energiewert (Lebensmittel-Atwater) zum Vergleich
  grams: number; dmGrams: number;
  protein: number; fat: number; nfe: number; fiber: number; ash: number; water: number;
  energyShare: { protein: number; fat: number; nfe: number };
  caP: number | null;
  evals: Eval[];
  flags: string[];              // kurze Hinweise für die Anzeige
  coverage: { ok: number; total: number }; // Kernnährstoffe erfüllt
}

/** Modifizierte Atwater-Faktoren (FEDIAF 2021 für Rohprotein/-fett/NfE) – kcal je 100 g. */
export function meKcal(p: number, f: number, nfe: number) { return 3.5 * p + 8.5 * f + 3.5 * Math.max(0, nfe); }

export function stageFromEnergyStage(s: string): Stage {
  if (s === 'growth') return 'growth_late';
  if (s === 'gestation' || s === 'lactation') return 'growth_early';
  return 'adult';
}

export function requirements(species: Species, stage: Stage) {
  const sp = (REQ as any)[species];
  let st = sp[stage];
  if (st?.alias) st = sp[st.alias];
  return { fediaf: st.fediaf as Record<string, number>, maxNutr: (st.max_nutr ?? {}) as Record<string, number>, legal: sp.legal_per_kg_dm as Record<string, number>, label: st.label as string };
}

export function evaluateRation(rows: Row[], species: Species, stage: Stage, opts: { wet?: boolean } = {}): RationResult {
  const sum: Record<string, number> = {}; const has: Record<string, boolean> = {};
  let grams = 0, water = 0, tauMg = 0; let kcalBls = 0;
  for (const r of rows) {
    if (!(r.grams > 0)) continue;
    const f = r.grams / 100; grams += r.grams;
    for (const [k, v] of Object.entries(r.food.v)) { if (typeof v !== 'number') continue; sum[k] = (sum[k] ?? 0) + v * f; has[k] = true; }
    water += (r.food.v.water ?? 0) * f; kcalBls += (r.food.v.kcal ?? 0) * f;
    if (typeof r.food.tau === 'number') tauMg += r.food.tau * f;
  }
  const protein = sum.protein ?? 0, fat = sum.fat ?? 0, fiber = sum.fiber ?? 0, ash = sum.ash ?? 0;
  const nfe = Math.max(0, grams - water - protein - fat - fiber - ash);
  const kcal = meKcal(protein, fat, nfe);
  const dmGrams = Math.max(0, grams - water);
  const { fediaf, maxNutr, legal } = requirements(species, stage);
  const per1000 = (x: number) => (kcal > 0 ? (x / kcal) * 1000 : 0);

  // Vitamin A: Hunde verwerten β-Carotin teilweise (BLS-Wert = Retinoläquivalent), Katzen nur Retinol.
  const vitAµg = species === 'cat' ? (sum.retinol ?? 0) : (sum.vitA ?? 0);
  const derived: Record<string, number | null> = {
    vitA: has.vitA || has.retinol ? vitAµg * 3.33 : null,
    epadha: has.epa || has.dha ? (sum.epa ?? 0) + (sum.dha ?? 0) : null,
    metcys: has.met ? (sum.met ?? 0) + (sum.cys ?? 0) : null,
    phetyr: has.phe ? (sum.phe ?? 0) + (sum.tyr ?? 0) : null,
    taurine: tauMg > 0 || rows.length ? tauMg / 1000 : null,
    se: null, choline: null,
  };

  const evals: Eval[] = []; const flags: string[] = [];
  for (const d of NUTRIENTS) {
    let perDay: number | null;
    if (d.key in derived) perDay = derived[d.key];
    else perDay = has[d.key] ? (sum[d.key] ?? 0) * (CONV[d.key] ?? 1) : null;
    const minRaw = fediaf[d.key] ?? (d.key === 'taurine' && opts.wet && fediaf.taurine_wet ? fediaf.taurine_wet : undefined);
    const min = typeof minRaw === 'number' ? minRaw : null;
    let max: number | null = typeof maxNutr[d.key] === 'number' ? maxNutr[d.key] : null; let maxKind: 'N' | 'L' | undefined = max != null ? 'N' : undefined;
    const p1000 = perDay == null ? null : per1000(perDay);
    let status: Status = 'nodata'; let pct: number | null = null; let note: string | undefined;
    if (perDay == null) { note = d.key === 'se' || d.key === 'choline' ? 'im BLS nicht erfasst' : 'keine Daten'; }
    else if (min != null && min > 0) {
      pct = (p1000! / min) * 100;
      status = pct >= 100 ? 'ok' : pct >= 70 ? 'low' : 'deficit';
      if (max != null && p1000! > max) status = 'high';
    } else { status = 'ok'; }
    // gesetzliche Höchstgehalte je kg Trockenmasse (Cu, Zn, Jod, Se, Vit D)
    if (perDay != null && dmGrams > 0) {
      const perKgDm = perDay / (dmGrams / 1000);
      const lk = d.key === 'vitD' ? 'vitD_IU' : d.key;
      if (typeof legal[lk] === 'number' && perKgDm > legal[lk]) { status = 'high'; maxKind = 'L'; max = legal[lk]; note = `über EU-Höchstgehalt (${fmt(legal[lk])} ${d.unit}/kg TS)`; }
    }
    if (d.key === 'taurine' && species === 'dog') { status = perDay != null && perDay > 0 ? 'ok' : 'nodata'; note = 'für Hunde kein Mindestwert; bei Kochrationen und bestimmten Rassen sinnvoll'; pct = null; }
    evals.push({ key: d.key, label: d.label, unit: d.unit, group: d.group, core: !!d.core, perDay, per1000: p1000, min, max, maxKind, pct, status, note });
  }

  const caG = (sum.ca ?? 0) / 1000, pG = (sum.p ?? 0) / 1000;
  const caP = pG > 0 ? caG / pG : null;
  const ratioMin = fediaf.capRatioMin ?? 1, ratioMax = fediaf.capRatioMax ?? 2;
  if (caP != null) {
    if (caP < ratioMin) flags.push(`Ca:P liegt bei ${fmt(caP, 2)}:1 – zu wenig Calcium gegenüber Phosphor (Ziel ${ratioMin}:1 bis ${ratioMax}:1).`);
    else if (caP > ratioMax) flags.push(`Ca:P liegt bei ${fmt(caP, 2)}:1 – mehr Calcium als empfohlen (Ziel bis ${ratioMax}:1).`);
  }
  const share = kcal > 0 ? { protein: (3.5 * protein) / kcal * 100, fat: (8.5 * fat) / kcal * 100, nfe: (3.5 * nfe) / kcal * 100 } : { protein: 0, fat: 0, nfe: 0 };
  if (species === 'cat' && share.nfe > 25) flags.push('Über ein Viertel der Energie stammt aus Kohlenhydraten – für Katzen eher viel.');
  if (fat > 0 && kcal > 0 && share.fat > 60) flags.push('Mehr als 60 % der Energie aus Fett – für empfindliche Tiere und bei Pankreatitis-Neigung ungünstig.');
  const core = evals.filter((e) => e.core && !(e.key === 'taurine' && species === 'dog'));
  const coverage = { ok: core.filter((e) => e.status === 'ok').length, total: core.length };

  return { kcal, kcalBls, grams, dmGrams, protein, fat, nfe, fiber, ash, water, energyShare: share, caP, evals, flags, coverage };
}

/** Gramm eines Ergänzungsmittels (Nährstoff je g in Bedarfseinheit), um ein Defizit zu schließen. */
export function gramsToClose(e: Eval, kcalPerDay: number, perGram: number): number {
  if (e.min == null || e.per1000 == null || perGram <= 0) return 0;
  const needPerDay = ((e.min - e.per1000) / 1000) * kcalPerDay;
  return needPerDay > 0 ? needPerDay / perGram : 0;
}

export const fmt = (n: number, d = 1) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: d }).format(n);
export const STAGE_LABEL: Record<Stage, string> = { adult: 'erwachsen', adult_low: 'erwachsen, wenig aktiv', growth_early: 'Wachstum bis 14 Wochen / Trächtigkeit & Laktation', growth_late: 'Wachstum ab 14 Wochen' };
